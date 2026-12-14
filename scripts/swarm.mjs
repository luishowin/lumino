// Swarm layout test: every screen on many devices, in portrait and landscape, in headless Chrome.
// No dependencies: a tiny static server, Chrome's DevTools Protocol and Node's built-in WebSocket.
//
//   npm run swarm                                   everything (24 viewports × every screen)
//   npm run swarm -- --only=lesson,learn            screens whose id starts with one of these
//   npm run swarm -- --device=ipad --orient=landscape
//   npm run swarm -- --full                         every card of every sampled lesson
//   npm run swarm -- --concurrency=4 --no-shots
//
// Writes test-results/swarm/index.html (a contact sheet), report.json and screenshots.
// Exits 1 when any screen has an error: a tap target that cannot be reached, clipped or overflowing
// content, controls or text drawn over each other, or a console error. Small touch targets are warnings.
import { createServer } from 'node:http';
import { readFile, mkdir, rm, writeFile, mkdtemp } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { join, extname, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { stories } from '../lumino-app/lessons/index.mjs';
import { storySession } from '../lumino-app/story-lesson.mjs';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'test-results', 'swarm');
const args = Object.fromEntries(process.argv.slice(2).map(arg => {
  const [key, value = 'true'] = arg.replace(/^--/, '').split('=');
  return [key, value];
}));

// ---------- devices ----------
const DEVICES = [
  { id: 'phone-320', name: 'iPhone SE (1st gen)', w: 320, h: 568, touch: true, mobile: true },
  { id: 'phone-375', name: 'iPhone 8', w: 375, h: 667, touch: true, mobile: true },
  { id: 'fold-344', name: 'Galaxy Z Fold cover', w: 344, h: 882, touch: true, mobile: true },
  { id: 'phone-393', name: 'iPhone 15', w: 393, h: 852, touch: true, mobile: true },
  { id: 'phone-412', name: 'Pixel 7', w: 412, h: 915, touch: true, mobile: true },
  { id: 'ipad-mini', name: 'iPad mini', w: 744, h: 1133, touch: true, mobile: true },
  { id: 'ipad-air', name: 'iPad Air', w: 820, h: 1180, touch: true, mobile: true },
  { id: 'ipad-pro', name: 'iPad Pro 12.9', w: 1024, h: 1366, touch: true, mobile: true },
  { id: 'laptop-1280', name: 'Touch laptop', w: 800, h: 1280, touch: true, mobile: false },
  { id: 'laptop-1366', name: 'Touch laptop', w: 768, h: 1366, touch: true, mobile: false },
  { id: 'desktop-1440', name: 'Desktop', w: 900, h: 1440, touch: false, mobile: false },
  { id: 'desktop-1920', name: 'Desktop', w: 1080, h: 1920, touch: false, mobile: false },
];
const ORIENTS = ['portrait', 'landscape'];
const viewports = DEVICES.flatMap(device => ORIENTS.map(orient => {
  const [short, long] = [Math.min(device.w, device.h), Math.max(device.w, device.h)];
  const width = orient === 'portrait' ? short : long, height = orient === 'portrait' ? long : short;
  return { ...device, orient, width, height, key: `${device.id}-${orient}` };
})).filter(v => (!args.device || args.device.split(',').some(part => v.id.includes(part)))
  && (!args.orient || v.orient === args.orient));

// ---------- screens ----------
// `run` is evaluated in the page once app.js has mounted; window.__lumino comes from the ?swarm hook in app.js.
const results = `{correct:3,gain:12,firstEver:false,claimed:true,questionCount:4,returnTab:'learn',season:'spring',title:'Halves'}`;
const SCREENS = [
  { id: 'welcome', fresh: true, wait: 1200 },
  { id: 'welcome-flow', fresh: true, wait: 900, run: `document.querySelector('[data-skip], .story-skip')?.click()` },
  { id: 'learn', run: `__lumino.home('learn')` },
  { id: 'learn-end', run: `__lumino.home('learn'); const b = document.querySelector('.body'); b.scrollTop = b.scrollHeight` },
  { id: 'learn-physics', run: `__lumino.subject('physics'); __lumino.home('learn')` },
  { id: 'learn-picker', run: `__lumino.home('learn'); document.querySelector('.subject-picker').open = true` },
  { id: 'practise', run: `__lumino.played(['math-place-value-hundreds', 'math-place-value-compare']); __lumino.home('practise')` },
  { id: 'practise-end', run: `__lumino.home('practise'); const b = document.querySelector('.body'); b.scrollTop = b.scrollHeight` },
  { id: 'practise-physics', run: `__lumino.subject('physics'); __lumino.home('practise')` },
  { id: 'practise-chat', run: `__lumino.chat('math', 'Quiz me on place value')`, wait: 3600 },
  // A first wrong pick is struck out with a nudge, and two hints are open.
  { id: 'practise-chat-retry', run: `__lumino.chat('math', 'Quiz me on place value');
      const go = () => { const q = document.querySelector('.pr-question'); if (!q) return setTimeout(go, 150);
        q.querySelector('.choice').click(); q.querySelector('.hint-btn').click(); q.querySelector('.hint-btn').click(); };
      go()`, wait: 5200 },
  { id: 'practise-chat-explain', run: `__lumino.chat('chemistry', 'Explain physical and chemical change simply')`, wait: 3600 },
  { id: 'ranks', run: `__lumino.home('ranks')` },
  { id: 'you', run: `__lumino.home('you')` },
  { id: 'topics', run: `__lumino.topics('chemistry')` },
  { id: 'goal', run: `__lumino.chooseGoal(true)` },
  { id: 'results', run: `__lumino.results(${results})`, wait: 1400 },
  { id: 'results-streak', run: `__lumino.results(${results}); setTimeout(() => document.querySelector('[data-next]').click(), 300)`, wait: 1400 },
  { id: 'cart-workshop', run: `__lumino.launchWorkshop()` },
  { id: 'playground', run: `__lumino.openPlayground('number-balance')` },
  ...lessonScreens(),
].filter(screen => !args.only || args.only.split(',').some(prefix => screen.id.startsWith(prefix)));

/** Lesson cards: every play opener kind, then one card of each kind of page from a few sample lessons,
 *  as Learn plays them and as their class in Practise teaches them. */
function lessonScreens() {
  const screens = [];
  const seenOpeners = new Set();
  for (const lesson of stories) {
    const kind = lesson.intro.activityId === 'balance-workshop' ? 'workshop' : lesson.play?.kind;
    if (!kind || seenOpeners.has(kind)) continue;
    seenOpeners.add(kind);
    screens.push({ id: `lesson-open-${kind}`, run: lessonRun(lesson.id, 0) });
  }
  screens.push({ id: 'lesson-open-hinted', run: lessonRun('chemistry-physical-and-chemical-change-intro', 0) + `; setTimeout(() => {
    document.querySelector('[data-action=hint]').click(); document.querySelector('[data-action=hint]').click(); }, 250)`, wait: 900 });
  const samples = ['math-place-value-hundreds', 'math-place-value-compare', 'chemistry-physical-and-chemical-change-intro',
    'biology-photosynthesis-intro', 'physics-speed-on-the-bridge'];
  const seenCards = new Set();
  for (const mode of ['play', 'class']) for (const id of samples) {
    const lesson = stories.find(item => item.id === id);
    if (!lesson) continue;
    storySession(lesson, { mode }).cards.forEach((card, at) => {
      const type = card.item.type ?? (card.item.opener || card.item.balanceMode ? 'opener' : 'page');
      const key = `${mode}-${card.section}-${type}`;
      if (type === 'opener' || (!args.full && seenCards.has(key))) return;
      seenCards.add(key);
      const slug = `${mode === 'play' ? 'lesson' : 'class'}-${id.split('-')[0]}-${card.section}-${type}${args.full ? '-' + at : ''}`;
      screens.push({ id: slug, run: lessonRun(id, at, mode) });
      // What help and marking look like: a struck-out wrong choice with the tutor's question, a hint, typed digits.
      if (type === 'mcq') screens.push({ id: slug + '-retry', run: lessonRun(id, at, mode) + `; setTimeout(() => {
        const options = [...document.querySelectorAll('[data-option]')];
        options.find(o => Number(o.dataset.option) !== ${card.item.answer})?.click(); }, 250)`, wait: 1200 });
      if (type === 'mcq' && mode === 'class') screens.push({ id: slug + '-hinted', run: lessonRun(id, at, mode) + `; setTimeout(() => {
        for (let i = 0; i < 3; i++) document.querySelector('[data-action=hint]')?.click(); }, 250)`, wait: 900 });
      if (type === 'number') screens.push({ id: slug + '-typed', run: lessonRun(id, at, mode) + `; setTimeout(() => {
        for (const k of ['4', '2']) document.querySelector('[data-key="' + k + '"]').click(); }, 250)`, wait: 900 });
    });
  }
  // Process scenes on the three kinds of card that carry them.
  const sceneCard = (id, mode, test) => storySession(stories.find(item => item.id === id), { mode }).cards.findIndex(test);
  screens.push({ id: 'scene-idea', run: lessonRun('chemistry-starter', sceneCard('chemistry-starter', 'play', c => c.section === 'idea')) });
  screens.push({ id: 'scene-example', run: lessonRun('chemistry-starter', sceneCard('chemistry-starter', 'class', c => c.section === 'examples' && c.item.scene), 'class')
    + `; setTimeout(() => document.querySelector('.scene + ol > li:nth-child(2)')?.click(), 250)`, wait: 900 });
  screens.push({ id: 'scene-still', run: lessonRun('chemistry-starter', sceneCard('chemistry-starter', 'class', c => c.item.visual?.kind === 'scene'), 'class') });
  screens.push({ id: 'class-intro', run: `__lumino.classIntro({ id: 'math', name: 'Mathematics' }, __lumino.byId.get('math-halves'))` });
  return screens;
}
function lessonRun(id, at, mode = 'play') {
  return `__lumino.lesson(__lumino.byId.get('${id}').subject, { content: __lumino.byId.get('${id}'), at: ${at}, mode: '${mode}' })`;
}

// ---------- the audit, run inside the page ----------
function audit({ touch }) {
  const vw = innerWidth, vh = innerHeight;
  const issues = [];
  const describe = el => {
    if (!el || el.nodeType !== 1) return String(el);
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const classes = [...el.classList].filter(c => !/^(enter|fresh|picked)$/.test(c)).slice(0, 3);
    if (classes.length) s += '.' + classes.join('.');
    const text = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 36);
    return text ? `${s} “${text}”` : s;
  };
  const add = (level, type, el, detail = '', other) => issues.push({ level, type, el: describe(el), other: other ? describe(other) : undefined, detail });
  const style = el => getComputedStyle(el);
  const shown = el => {
    if (el.closest('[hidden], .sr, [inert], details:not([open]) > :not(summary)')) return false;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    for (let a = el; a && a.nodeType === 1; a = a.parentElement) {
      const s = style(a);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < .05) return false;
    }
    return true;
  };
  const scrolls = (el, axis) => {
    const s = style(el);
    const overflow = axis === 'x' ? s.overflowX : s.overflowY;
    return /(auto|scroll)/.test(overflow) && (axis === 'x' ? el.scrollWidth > el.clientWidth + 1 : el.scrollHeight > el.clientHeight + 1);
  };

  // Every element that holds its own text, and every control.
  const interactive = [...document.querySelectorAll(
    'button, a[href], input:not([type=hidden]), select, textarea, summary, [role=slider], [role=button], [data-token]')].filter(shown);
  const texty = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const parent = walker.currentNode.parentElement;
    if (!walker.currentNode.textContent.trim() || !parent || parent.closest('script, style, noscript, svg')) continue;
    if (!parent.closest('button, a, summary, [role=button]')) texty.add(parent);
  }
  const text = [...texty].filter(shown);

  // 1. Anything that scrolls sideways, or content wider than the screen.
  for (const el of document.querySelectorAll('body *')) {
    if (scrolls(el, 'x') && shown(el) && !el.closest('[data-scroll-x]')) add('error', 'sideways-scroll', el, `${el.scrollWidth}px of content in ${el.clientWidth}px`);
  }

  // 2. Clipped: content cut off by a box that hides overflow and does not scroll, or by the screen edge.
  const clipBox = el => {
    let box = { left: 0, top: 0, right: vw, bottom: vh };
    let scrollX = false, scrollY = false;
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const s = style(a);
      const sx = /(auto|scroll)/.test(s.overflowX), sy = /(auto|scroll)/.test(s.overflowY);
      const r = a.getBoundingClientRect();
      if (!scrollX && s.overflowX !== 'visible') { if (sx) scrollX = true; else { box.left = Math.max(box.left, r.left); box.right = Math.min(box.right, r.right); } }
      if (!scrollY && s.overflowY !== 'visible') { if (sy) scrollY = true; else { box.top = Math.max(box.top, r.top); box.bottom = Math.min(box.bottom, r.bottom); } }
      if (s.position === 'fixed') break;
    }
    if (scrollX) { box.left = -Infinity; box.right = Infinity; }
    if (scrollY) { box.top = -Infinity; box.bottom = Infinity; }
    return box;
  };
  for (const el of [...interactive, ...text]) {
    if (el.closest('[aria-hidden=true], .confetti')) continue;
    const r = el.getBoundingClientRect();
    const box = clipBox(el);
    const cut = Math.max(box.left - r.left, r.right - box.right, box.top - r.top, r.bottom - box.bottom);
    if (cut > 3) add('error', 'clipped', el, `${Math.round(cut)}px cut off`);
  }

  // 3. Reach: scroll each control and text into view; it must then be on screen and on top where you would tap.
  const scrollers = [...document.querySelectorAll('*')].filter(el => scrolls(el, 'x') || scrolls(el, 'y'));
  const saved = scrollers.map(el => [el, el.scrollLeft, el.scrollTop]);
  const popover = '.subject-options, .boost-info, .install-sheet, dialog, .confetti, .map-toast, .update-toast';
  const hitOk = (el, x, y) => {
    const hit = document.elementFromPoint(x, y);
    if (!hit || hit === el || el.contains(hit) || hit.contains(el) || hit.closest(popover)) return null;
    // A custom radio or checkbox laid over its own label is meant to catch the tap.
    if (hit.matches('input') && hit.closest('label') && hit.closest('label') === el.closest('label')) return null;
    return hit;
  };
  for (const el of [...interactive, ...text]) {
    if (el.closest('[aria-hidden=true], .confetti')) continue;
    el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
    const r = el.getBoundingClientRect();
    const visible = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
    if (visible < r.width * r.height * .5) { add('error', 'off-screen', el, `only ${Math.round(visible / (r.width * r.height) * 100)}% can be brought on screen`); continue; }
    const cx = Math.min(Math.max((r.left + r.right) / 2, 1), vw - 1), cy = Math.min(Math.max((r.top + r.bottom) / 2, 1), vh - 1);
    const points = interactive.includes(el)
      ? [[cx, cy], [r.left + r.width * .2, r.top + r.height * .25], [r.right - r.width * .2, r.top + r.height * .25], [r.left + r.width * .2, r.bottom - r.height * .25], [r.right - r.width * .2, r.bottom - r.height * .25]]
      : [[cx, cy]];
    const blockers = points.map(([x, y]) => hitOk(el, x, y));
    if (blockers[0]) add('error', interactive.includes(el) ? 'covered-control' : 'covered-text', el, 'covered in the middle', blockers[0]);
    else if (blockers.filter(Boolean).length >= 2) add('error', 'overlap', el, 'corners covered', blockers.find(Boolean));
  }
  for (const [el, left, top] of saved) { el.scrollLeft = left; el.scrollTop = top; }

  // 4. Small touch targets (warnings): inline text links are exempt.
  if (touch) {
    for (const el of interactive) {
      if (el.matches('a') && el.closest('p, li')) continue;
      const r = el.getBoundingClientRect();
      if (Math.min(r.width, r.height) < 40) add('warn', 'small-target', el, `${Math.round(r.width)}×${Math.round(r.height)}`);
    }
  }

  // De-duplicate repeated pieces (twelve identical tokens are one finding).
  const seen = new Map();
  for (const issue of issues) {
    const key = issue.type + issue.el.replace(/“.*”/, '') + (issue.other ?? '').replace(/“.*”/, '');
    if (seen.has(key)) seen.get(key).count++;
    else seen.set(key, { ...issue, count: 1 });
  }
  return [...seen.values()];
}

// ---------- static server ----------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
function serve() {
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
async function launchChrome() {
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

async function openTab(browser) {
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

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function evaluate(tab, expression) {
  const { result, exceptionDetails } = await tab.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
  return result.value;
}

async function capture(tab, base, viewport, screen) {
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
  const loaded = new Promise(done => { tab.loaded = done; });
  await tab.send('Page.navigate', { url: `${base}/lumino-app/?swarm${screen.fresh ? '=fresh' : ''}` });
  await Promise.race([loaded, sleep(8000)]);
  for (let i = 0; i < 100 && !(await evaluate(tab, 'Boolean(window.__luminoMounted)')); i++) await sleep(50);
  await evaluate(tab, 'document.fonts.ready.then(() => true)').catch(() => {});
  if (screen.run) await evaluate(tab, `(() => { ${screen.run}; return true; })()`);
  await sleep(screen.wait ?? 700);
  let shot = null;
  if (args['no-shots'] !== 'true') {
    const { data } = await tab.send('Page.captureScreenshot', { format: 'jpeg', quality: 62 });
    shot = `shots/${screen.id}--${viewport.key}.jpg`;
    await writeFile(join(OUT, shot), Buffer.from(data, 'base64'));
  }
  const issues = await evaluate(tab, `(${audit})(${JSON.stringify({ touch: viewport.touch })})`);
  for (const error of tab.errors) issues.push({ level: 'error', type: 'console', el: 'page', detail: error, count: 1 });
  return { screen: screen.id, viewport: viewport.key, device: viewport.name, size: `${viewport.width}×${viewport.height}`, shot, issues };
}

// ---------- report ----------
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function contactSheet(rows) {
  const byScreen = Map.groupBy(rows, row => row.screen);
  const errors = rows.reduce((n, row) => n + row.issues.filter(i => i.level === 'error').length, 0);
  const warns = rows.reduce((n, row) => n + row.issues.filter(i => i.level === 'warn').length, 0);
  return `<!doctype html><meta charset="utf-8"><title>Lumino swarm</title><style>
    body{margin:0;padding:1rem;background:#0A141C;color:#EAF4EE;font:14px/1.4 system-ui,sans-serif}
    h1{margin:.2rem 0 1rem;font-size:1.4rem} h2{margin:1.6rem 0 .5rem;font-size:1.1rem;border-bottom:1px solid #2A4152;padding-bottom:.3rem}
    .grid{display:flex;flex-wrap:wrap;gap:.8rem;align-items:flex-start}
    figure{margin:0;padding:.4rem;background:#14232E;border:2px solid #2A4152;border-radius:.4rem;max-width:21rem}
    figure.bad{border-color:#FF7A5C} figure.warn{border-color:#C9AC00}
    img{display:block;max-width:20rem;max-height:16rem;height:auto;border-radius:.2rem}
    figcaption{margin-top:.3rem;font-weight:600} ul{margin:.3rem 0 0;padding-left:1.1rem;font-size:12px} li.error{color:#FF9C85} li.warn{color:#E8D46A}
    details summary{cursor:pointer;color:#9DB3BD;font-size:12px}</style>
    <h1>Lumino swarm · ${rows.length} captures · ${errors} errors · ${warns} warnings</h1>
    ${[...byScreen].map(([screen, list]) => `<h2>${esc(screen)}</h2><div class="grid">${list.map(row => {
      const bad = row.issues.filter(i => i.level === 'error'), warn = row.issues.filter(i => i.level === 'warn');
      const item = i => `<li class="${i.level}"><b>${esc(i.type)}</b> ${esc(i.el)}${i.other ? ' ← ' + esc(i.other) : ''} ${esc(i.detail)}${i.count > 1 ? ` ×${i.count}` : ''}</li>`;
      return `<figure class="${bad.length ? 'bad' : warn.length ? 'warn' : ''}">${row.shot ? `<a href="${esc(row.shot)}"><img loading="lazy" src="${esc(row.shot)}" alt=""></a>` : ''}
        <figcaption>${esc(row.device)} · ${esc(row.size)}</figcaption>
        ${bad.length ? `<ul>${bad.map(item).join('')}</ul>` : ''}
        ${warn.length ? `<details><summary>${warn.length} warnings</summary><ul>${warn.map(item).join('')}</ul></details>` : ''}</figure>`;
    }).join('')}</div>`).join('')}`;
}

// ---------- run ----------
await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'shots'), { recursive: true });
const server = await serve();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await launchChrome();
const jobs = viewports.flatMap(viewport => SCREENS.map(screen => ({ viewport, screen })));
const rows = [];
const started = Date.now();
const concurrency = Math.max(1, Math.min(Number(args.concurrency) || 6, jobs.length));
let done = 0;
try {
  await Promise.all(Array.from({ length: concurrency }, async () => {
    const tab = await openTab(browser);
    while (jobs.length) {
      const { viewport, screen } = jobs.shift();
      try { rows.push(await capture(tab, base, viewport, screen)); }
      catch (error) { rows.push({ screen: screen.id, viewport: viewport.key, device: viewport.name, size: `${viewport.width}×${viewport.height}`, shot: null, issues: [{ level: 'error', type: 'crash', el: 'swarm', detail: error.message, count: 1 }] }); }
      if (++done % 25 === 0) process.stdout.write(`  ${done} captures…\n`);
    }
  }));
} finally {
  await browser.close();
  server.close();
}
rows.sort((a, b) => SCREENS.findIndex(s => s.id === a.screen) - SCREENS.findIndex(s => s.id === b.screen)
  || viewports.findIndex(v => v.key === a.viewport) - viewports.findIndex(v => v.key === b.viewport));
await writeFile(join(OUT, 'report.json'), JSON.stringify(rows, null, 2));
await writeFile(join(OUT, 'index.html'), contactSheet(rows));

// A compact summary: each distinct problem once, with the screens and viewports it shows up on.
const problems = new Map();
for (const row of rows) for (const issue of row.issues) {
  if (issue.level !== 'error' && args.warnings !== 'true') continue;
  const key = `${issue.level} ${issue.type} ${issue.el.replace(/“.*”/, '')}${issue.other ? ' ← ' + issue.other.replace(/“.*”/, '') : ''}`;
  const entry = problems.get(key) ?? { where: new Set(), sizes: new Set(), example: issue };
  entry.where.add(row.screen);
  entry.sizes.add(row.viewport);
  problems.set(key, entry);
}
const errorCount = rows.reduce((n, row) => n + row.issues.filter(i => i.level === 'error').length, 0);
const warnCount = rows.reduce((n, row) => n + row.issues.filter(i => i.level === 'warn').length, 0);
for (const [key, { where, sizes, example }] of [...problems].sort((a, b) => b[1].sizes.size - a[1].sizes.size)) {
  console.log(`${key}\n    ${example.el}${example.other ? ' ← ' + example.other : ''} ${example.detail}\n    screens: ${[...where].join(', ')}\n    viewports (${sizes.size}): ${[...sizes].slice(0, 8).join(', ')}${sizes.size > 8 ? '…' : ''}`);
}
console.log(`\nSwarm: ${rows.length} captures (${SCREENS.length} screens × ${viewports.length} viewports) in ${Math.round((Date.now() - started) / 1000)}s · ${errorCount} errors · ${warnCount} warnings`);
console.log(`Report: ${join(OUT, 'index.html')}`);
process.exit(errorCount ? 1 : 0);
