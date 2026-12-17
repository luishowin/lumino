// Swarm layout test: every screen on many devices, in portrait and landscape, in headless Chrome.
// No dependencies: a tiny static server, Chrome's DevTools Protocol and Node's built-in WebSocket.
//
//   npm run swarm                                   everything (24 viewports × every screen)
//   npm run swarm -- --only=book,page,learn         screens whose id starts with one of these
//   npm run swarm -- --device=ipad --orient=landscape
//   npm run swarm -- --only=puzzle                  every kind of generated page at the hardest level
//   npm run swarm -- --full                         every page of every book, and every card of the sampled classes
//   npm run swarm -- --concurrency=4 --no-shots
//
// Writes test-results/swarm/index.html (a contact sheet), report.json and screenshots.
// Exits 1 when any screen has an error: a tap target that cannot be reached, clipped or overflowing
// content, controls or text drawn over each other, or a console error. Small touch targets are warnings.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ROOT, evaluate, launchChrome, open, openTab, serve, sleep } from './browser.mjs';
import { stories } from '../lumino-app/lessons/index.mjs';
import { storySession } from '../lumino-app/story-lesson.mjs';
import { bookOf } from '../lumino-app/book/book.mjs';
import { PUZZLE_BOOKS, puzzleBook } from '../lumino-app/play/generate.mjs';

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

/** Learn's activity books (the spread in each state, one page of every kind of puzzle, help and answers),
 *  then one card of each kind from a few classes in Practise. */
function lessonScreens() {
  const screens = [];
  const full = 'math-place-value-hundreds', pages = bookOf(stories.find(item => item.id === full)).pages;
  const saved = (n, final = false) => JSON.stringify({ pages: Object.fromEntries(pages.slice(0, n).map((page, i) => [page.id, i === 1 ? 'shown' : 'solved'])), step: 0, final });
  screens.push({ id: 'book-new', run: `__lumino.book('${full}')` });
  screens.push({ id: 'book-open', run: `__lumino.book('${full}', { saved: ${saved(4)} })`, wait: 1000 });
  screens.push({ id: 'book-done', run: `__lumino.book('${full}', { saved: ${saved(6, true)} })`, wait: 1000 });
  screens.push({ id: 'book-small', run: `__lumino.book('chemistry-physical-and-chemical-change-intro')` });

  // Endless puzzle books. Their pages use the same games, so each kind of generated page is drawn only when asked for.
  const endless = Object.keys(PUZZLE_BOOKS), done = JSON.stringify(Object.fromEntries(puzzleBook(endless[0], 1, 1).book.pages.map(page => [page.id, 'solved'])));
  screens.push({ id: 'puzzles-new', run: `__lumino.puzzles('${endless[1]}')` });
  screens.push({ id: 'puzzles-done', run: `__lumino.puzzles('${endless[0]}', { level: 1, solved: ${done} })`, wait: 1000 });
  if (args.full || args.only?.includes('puzzle')) for (const id of endless) {
    const drawn = new Set(), all = Object.keys(PUZZLE_BOOKS[id].makers).length;
    for (let number = 1; number < 60 && drawn.size < all; number++) for (const page of puzzleBook(id, 2, number).book.pages) {
      if (drawn.has(page.title)) continue;
      drawn.add(page.title);
      screens.push({ id: `puzzle-${id}-${page.title.toLowerCase().replace(/[^a-z]+/g, '-')}`, run: `__lumino.puzzles('${id}', { level: 2, number: ${number}, view: '${page.id}' })` });
    }
  }

  const seen = new Set();
  for (const lesson of stories) {
    const book = bookOf(lesson);
    const puzzles = [...book.pages.map(page => ({ play: page.play, view: page.id })), ...(book.final?.steps ?? []).map((step, i) => ({ play: step.play, view: 'final', step: i }))];
    for (const { play, view, step } of puzzles) {
      const key = [play.kind, play.look ?? play.mode ?? (play.round ? 'round' : play.take ? 'take' : play.confirm ? 'done' : play.inputs ? 'back' : ''), play.unknowns?.length > 1 ? 'two' : ''].filter(Boolean).join('-');
      if (!args.full && seen.has(key)) continue;
      seen.add(key);
      screens.push({ id: `page-${key}${args.full ? `-${lesson.id}-${view}${step ?? ''}` : ''}`, run: `__lumino.book('${lesson.id}', { view: '${view}'${step === undefined ? '' : `, step: ${step}`} })` });
    }
  }
  // Three hints open, then the tutor shows the answer and why it works.
  const press = (times, then = '') => `; setTimeout(() => { for (let i = 0; i < ${times}; i++) document.querySelector('[data-action=hint]')?.click(); ${then} }, 250)`;
  screens.push({ id: 'page-hinted', run: `__lumino.book('${full}', { view: 'math-pv1-forge' })` + press(3), wait: 900 });
  for (const [id, lesson, view] of [['basket', full, 'math-pv1-basket'], ['cross', full, 'math-pv1-cross'], ['sort', 'chemistry-physical-and-chemical-change-intro', 'chemistry-physical-and-chemical-change-intro-play']]) {
    screens.push({ id: `page-shown-${id}`, run: `__lumino.book('${lesson}', { view: '${view}' })` + press(3, `document.querySelector('[data-action=show]').click();`), wait: 1100 });
  }

  const samples = ['math-place-value-hundreds', 'math-place-value-compare', 'chemistry-physical-and-chemical-change-intro',
    'biology-photosynthesis-intro', 'physics-speed-on-the-bridge'];
  const seenCards = new Set();
  for (const id of samples) {
    const lesson = stories.find(item => item.id === id);
    if (!lesson) continue;
    storySession(lesson, { mode: 'class' }).cards.forEach((card, at) => {
      const type = card.item.type ?? 'page';
      const key = `${card.section}-${type}`;
      if (!args.full && seenCards.has(key)) return;
      seenCards.add(key);
      const slug = `class-${id.split('-')[0]}-${key}${args.full ? '-' + at : ''}`;
      screens.push({ id: slug, run: classRun(id, at) });
      // What help and marking look like: a struck-out wrong choice with the tutor's question, a hint, typed digits.
      if (type === 'mcq') screens.push({ id: slug + '-retry', run: classRun(id, at) + `; setTimeout(() => {
        const options = [...document.querySelectorAll('[data-option]')];
        options.find(o => Number(o.dataset.option) !== ${card.item.answer})?.click(); }, 250)`, wait: 1200 });
      if (type === 'mcq') screens.push({ id: slug + '-hinted', run: classRun(id, at) + press(3), wait: 900 });
      if (type === 'number') screens.push({ id: slug + '-typed', run: classRun(id, at) + `; setTimeout(() => {
        for (const k of ['4', '2']) document.querySelector('[data-key="' + k + '"]').click(); }, 250)`, wait: 900 });
    });
  }
  // Process scenes on the three kinds of card that carry them.
  const sceneCard = test => storySession(stories.find(item => item.id === 'chemistry-starter'), { mode: 'class' }).cards.findIndex(test);
  screens.push({ id: 'scene-idea', run: classRun('chemistry-starter', sceneCard(c => c.section === 'concept' && c.item.scene)) });
  screens.push({ id: 'scene-example', run: classRun('chemistry-starter', sceneCard(c => c.section === 'examples' && c.item.scene))
    + `; setTimeout(() => document.querySelector('.scene + ol > li:nth-child(2)')?.click(), 250)`, wait: 900 });
  screens.push({ id: 'scene-still', run: classRun('chemistry-starter', sceneCard(c => c.item.visual?.kind === 'scene')) });
  screens.push({ id: 'class-intro', run: `__lumino.classIntro({ id: 'math', name: 'Mathematics' }, __lumino.byId.get('math-halves'))` });
  return screens;
}
function classRun(id, at) {
  return `__lumino.lesson(__lumino.byId.get('${id}').subject, { content: __lumino.byId.get('${id}'), at: ${at}, mode: 'class' })`;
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
    // A shaped control (a slice of a pie) does not reach the corners of its box; only its own area counts.
    const inside = (x, y) => document.elementsFromPoint(x, y).some(e => e === el || el.contains(e));
    const blockers = points.map(([x, y], i) => i && !inside(x, y) ? null : hitOk(el, x, y));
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

async function capture(tab, base, viewport, screen) {
  await open(tab, `${base}/lumino-app/?swarm${screen.fresh ? '=fresh' : ''}`, viewport);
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
