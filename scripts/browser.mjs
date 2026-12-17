// A tiny headless-Chrome driver shared by the swarm and the play-through: a static server, the DevTools Protocol
// and Node's built-in WebSocket. No dependencies.
import { createServer } from 'node:http';
import { readFile, rm, mkdtemp } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';

export const ROOT = resolve(import.meta.dirname, '..');

// ---------- static server ----------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
export function serve() {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = resolve(ROOT, '.' + path);
    if (!file.startsWith(ROOT + sep) && file !== ROOT) { res.writeHead(403).end(); return; }
    if (path.endsWith('/')) file = join(file, 'index.html');
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
    } catch { res.writeHead(404).end(); }
  });
  return new Promise(done => server.listen(0, '127.0.0.1', () => done(server)));
}

// ---------- Chrome over the DevTools Protocol ----------
export async function launchChrome() {
  const profile = await mkdtemp(join(tmpdir(), 'lumino-swarm-'));
  const binary = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'].find(name =>
    process.env.PATH.split(':').some(dir => existsSync(join(dir, name))));
  if (!binary) throw new Error('Chrome or Chromium is needed for the swarm test.');
  const chrome = spawn(binary, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run',
    '--no-default-browser-check', '--mute-audio', '--hide-scrollbars', '--disable-background-networking', '--disable-extensions',
    '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
  const portFile = join(profile, 'DevToolsActivePort');
  for (let i = 0; i < 200 && !existsSync(portFile); i++) await new Promise(r => setTimeout(r, 50));
  const [port, path] = readFileSync(portFile, 'utf8').trim().split('\n');
  const socket = new WebSocket(`ws://127.0.0.1:${port}${path}`);
  await new Promise((done, fail) => { socket.onopen = done; socket.onerror = fail; });
  let next = 0;
  const waiting = new Map();
  const listeners = new Set();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.id && waiting.has(message.id)) {
      const { resolve: ok, reject: fail } = waiting.get(message.id);
      waiting.delete(message.id);
      if (message.error) fail(new Error(message.error.message)); else ok(message.result);
    } else for (const listen of listeners) listen(message);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, fail) => {
    const id = ++next;
    waiting.set(id, { resolve: ok, reject: fail });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });
  return {
    send, listeners,
    async close() { socket.close(); chrome.kill(); await rm(profile, { recursive: true, force: true }).catch(() => {}); },
  };
}

export async function openTab(browser) {
  const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await browser.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => browser.send(method, params, sessionId);
  const tab = { send, errors: [], loaded: null };
  browser.listeners.add(message => {
    if (message.sessionId !== sessionId) return;
    if (message.method === 'Runtime.exceptionThrown') tab.errors.push(message.params.exceptionDetails.exception?.description?.split('\n')[0] ?? message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') tab.errors.push(message.params.args.map(a => a.value ?? a.description).join(' '));
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error' && message.params.entry.source !== 'intervention' && !/sw\.js|fonts\.g/.test(message.params.entry.url ?? '')) tab.errors.push(message.params.entry.text + ' ' + (message.params.entry.url ?? ''));
    if (message.method === 'Page.loadEventFired') tab.loaded?.();
  });
  await Promise.all([send('Page.enable'), send('Runtime.enable'), send('Log.enable'), send('Network.enable')]);
  // No service worker: every load reads the files on disk.
  await send('Network.setBlockedURLs', { urls: ['*/sw.js'] });
  return tab;
}

export const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function evaluate(tab, expression) {
  const { result, exceptionDetails } = await tab.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
}

/** Load the app at `url` in the given viewport and wait until it has mounted. */
export async function open(tab, url, viewport) {
  if (tab.viewport !== viewport.key) {
    await tab.send('Emulation.setDeviceMetricsOverride', {
      width: viewport.width, height: viewport.height, deviceScaleFactor: 1, mobile: viewport.mobile,
      screenOrientation: { type: viewport.orient === 'portrait' ? 'portraitPrimary' : 'landscapePrimary', angle: viewport.orient === 'portrait' ? 0 : 90 },
    });
    await tab.send('Emulation.setTouchEmulationEnabled', viewport.touch ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
    await tab.send('Emulation.setEmulatedMedia', { features: [{ name: 'pointer', value: viewport.touch ? 'coarse' : 'fine' }, { name: 'hover', value: viewport.touch ? 'none' : 'hover' }] });
    tab.viewport = viewport.key;
  }
  tab.errors = [];
  // A late signal from the page before must not count as this one being ready.
  await evaluate(tab, 'window.__stale = true');
  const loaded = new Promise(done => { tab.loaded = done; });
  await tab.send('Page.navigate', { url });
  await Promise.race([loaded, sleep(8000)]);
  const began = Date.now();
  while (!(await evaluate(tab, 'Boolean(window.__luminoMounted && !window.__stale)'))) {
    if (Date.now() - began > 15000) {
      const seen = await evaluate(tab, `JSON.stringify({ at: location.href, ready: document.readyState, text: document.body?.innerText.slice(0, 120),
        unfinished: performance.getEntriesByType('resource').filter(r => !r.responseEnd || r.responseStatus >= 400).map(r => r.name).slice(0, 5) })`);
      throw new Error(`The app did not start within 15 seconds: ${seen}`);
    }
    await sleep(50);
  }
  await Promise.race([evaluate(tab, 'document.fonts.ready.then(() => true)').catch(() => {}), sleep(5000)]);
}
