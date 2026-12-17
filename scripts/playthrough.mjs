// Plays every activity book from cover to cover in headless Chrome: with real touches on a phone, a real mouse on a laptop,
// and once more with nothing but the keyboard.
//
//   npm run playthrough                            every book with touch, a mouse and the keyboard
//   npm run playthrough -- --only=math-halves      books whose id starts with one of these
//   npm run playthrough -- --device=phone          phone, laptop or keyboard
//
// Each page is opened from the book, solved by dragging and tapping what is on the screen, and must then say why it works.
// Maths books must also open their final challenge after four pages and end on the results screen.
// Exits 1 if a page cannot be solved this way, or if anything logs an error.
import { evaluate, launchChrome, open, openTab, serve, sleep } from './browser.mjs';
import { stories } from '../lumino-app/lessons/index.mjs';
import { NEEDED, bookOf } from '../lumino-app/book/book.mjs';
import { LEVELS, PUZZLE_BOOKS, puzzleBook } from '../lumino-app/play/generate.mjs';
import { initial, isGame, isSlider, solution } from '../lumino-app/play/rules.mjs';
import { GAMES } from '../lumino-app/play/games/registry.mjs';
import { shownClues } from '../lumino-app/play/games/suspects.mjs';
import { faceLabel, fits } from '../lumino-app/play/kit.mjs';

const args = Object.fromEntries(process.argv.slice(2).map(arg => { const [key, value = 'true'] = arg.replace(/^--/, '').split('='); return [key, value]; }));
const DEVICES = [
  { key: 'phone', width: 390, height: 844, touch: true, mobile: true, orient: 'portrait' },
  { key: 'laptop', width: 1366, height: 768, touch: false, mobile: false, orient: 'landscape' },
  // No pointer at all: everything is focused and pressed, and the focus may not get lost on the way.
  { key: 'keyboard', width: 1366, height: 768, touch: false, mobile: false, orient: 'landscape', keys: true },
].filter(device => !args.device || device.key === args.device);
// Every lesson's book, then `--puzzles` endless books (1) at each level of each puzzle stop.
const books = [...stories.map(lesson => ({ lesson, start: `__lumino.book('${lesson.id}')` })),
  ...Object.keys(PUZZLE_BOOKS).flatMap(id => LEVELS.flatMap((_, level) => Array.from({ length: Number(args.puzzles ?? 1) }, (_, i) => ({
    lesson: { ...puzzleBook(id, level, i + 1), id: `${id}-${level}-${i + 1}` }, endless: true, start: `__lumino.puzzles('${id}', { level: ${level}, number: ${i + 1} })` }))))]
  .filter(({ lesson }) => !args.only || args.only.split(',').some(prefix => lesson.id.startsWith(prefix)));

/** Fingers (or a mouse) on one tab. Positions are looked up fresh each time, and must really be reachable. */
function hands(tab, { touch }) {
  const point = async (selector, fx = .5, fy = .5, scroll = true) => {
    const found = await evaluate(tab, `(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return { error: 'missing' };
      if (${scroll}) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const r = el.getBoundingClientRect(), x = r.left + r.width * ${fx}, y = r.top + r.height * ${fy};
      const hit = document.elementsFromPoint(x, y).some(e => e === el || el.contains(e));
      return { x, y, hit, disabled: el.disabled };
    })()`);
    if (found.error) throw new Error(`${selector} is not on the screen`);
    if (found.disabled) throw new Error(`${selector} is switched off`);
    return found;
  };
  const send = (type, { x, y }) => touch
    ? tab.send('Input.dispatchTouchEvent', { type: { down: 'touchStart', move: 'touchMove', up: 'touchEnd' }[type], touchPoints: type === 'up' ? [] : [{ x, y }] })
    : tab.send('Input.dispatchMouseEvent', { type: { down: 'mousePressed', move: 'mouseMoved', up: 'mouseReleased' }[type], x, y, button: type === 'move' ? 'left' : 'left', buttons: type === 'up' ? 0 : 1, clickCount: 1 });
  const glide = async (from, to, steps = 6) => {
    for (let i = 1; i <= steps; i++) await send('move', { x: from.x + (to.x - from.x) * i / steps, y: from.y + (to.y - from.y) * i / steps });
  };
  return {
    async tap(selector, fx, fy) {
      const at = await point(selector, fx, fy);
      if (!at.hit) throw new Error(`${selector} is covered by something`);
      await send('down', at);
      await send('up', at);
      await sleep(30);
    },
    async drag(from, to, hold = [.5, .5], drop = [.5, .5]) {
      const a = await point(from, ...hold), b = await point(to, ...drop, false);
      if (!b.hit) {
        // The piece and its place are not on the screen together: pick it up and put it down with taps.
        await this.tap(from, ...hold);
        await this.tap(to, ...drop);
        return 'tapped';
      }
      await send('down', a);
      // Trays scroll sideways under a finger, so lift the piece straight up first.
      const up = { x: a.x, y: a.y - 26 };
      await glide(a, up, 4);
      await glide(up, b);
      // Rest before letting go: Chrome takes a flick for a scroll and ignores taps for half a second after it.
      await sleep(120);
      await send('move', { x: b.x + 1, y: b.y });
      await send('up', b);
      await sleep(30);
    },
    async slide(selectors) {
      let at = await point(selectors[0]);
      await send('down', at);
      for (const selector of selectors.slice(1)) { const next = await point(selector, .5, .5, false); await glide(at, next, 4); at = next; }
      await send('up', at);
      await sleep(30);
    },
    send, point,
  };
}

const KEY_CODES = { Enter: 13, ArrowLeft: 37, ArrowRight: 39 };
/** The same moves with the keyboard only: pick a piece up with Enter, put it down with Enter. */
function keyboard(tab) {
  const press = async key => {
    const event = { key, code: key, windowsVirtualKeyCode: KEY_CODES[key], ...(key === 'Enter' ? { text: '\r' } : {}) };
    await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', ...event });
    await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', ...event, text: undefined });
    await sleep(15);
  };
  const focus = async selector => {
    const problem = await evaluate(tab, `(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return 'is not on the screen';
      if (el.disabled) return 'is switched off';
      el.focus();
      return el.tabIndex < 0 || document.activeElement !== el ? 'cannot be reached with the keyboard' : '';
    })()`);
    if (problem) throw new Error(`${selector} ${problem}`);
  };
  return {
    keys: true, press, focus,
    async tap(selector) {
      await focus(selector);
      await press('Enter');
      if (await evaluate(tab, `document.activeElement === document.body && Boolean(document.querySelector('.story-page [data-play] button:not(:disabled):not(.pl-reset), .story-page [data-block]'))`)) throw new Error(`the keyboard focus is lost after ${selector}`);
    },
    async drag(from, to) { await this.tap(from); await this.tap(to); },
    async slide(selectors) { for (const selector of selectors.slice(1)) await this.tap(selector); },
  };
}

/** Solve what is on the table the way a learner would. */
async function solve(spec, hand, tab) {
  const token = id => `.story-page [data-token="${id}"]`, zone = id => `.story-page [data-zone="${id}"]`;
  const dragAll = async zones => { for (const [id, tokens] of Object.entries(zones)) if (id !== 'tray') for (const t of tokens) await hand.drag(token(t), zone(id)); };
  if (spec.kind === 'workshop') {
    for (const key of ['heavier-right', 'undo', 'pair', 'pair', 'pair']) {
      const ready = await evaluate(tab, `Boolean(document.querySelector('[data-balance="${key}"]')?.offsetParent)`);
      if (ready) await hand.tap(`[data-balance="${key}"]`);
    }
    return;
  }
  if (spec.kind === 'balance') {
    const { left, tray } = spec.challenge, want = left.reduce((a, b) => a + b, 0);
    const pick = (from, rest) => rest === 0 ? [] : from.reduce((found, n, i) => found ?? (n <= rest ? (more => more && [n, ...more])(pick(from.slice(i + 1), rest - n)) : null), null);
    for (const n of pick(tray, want)) {
      const id = await evaluate(tab, `[...document.querySelectorAll('[data-tray] [data-block]')].find(b => b.textContent.trim() === '${n}').dataset.block`);
      await hand.drag(`[data-block="${id}"]`, '.pg [data-zone="right"]');
    }
    return;
  }
  if (isSlider(spec)) {
    const lo = spec.from ?? 0, hi = spec.to ?? spec.length;
    if (hand.keys) {
      const rider = '[data-line] [data-rider]', value = () => evaluate(tab, `Number(document.querySelector('${rider}').getAttribute('aria-valuenow'))`);
      await hand.focus(rider);
      for (let i = 0, at = await value(); i < 300 && at !== spec.target; i++) { await hand.press(at < spec.target ? 'ArrowRight' : 'ArrowLeft'); const now = await value(); if (now === at) break; at = now; }
      await hand.press('Enter');
      return;
    }
    const from = await hand.point('[data-line] [data-rider]'), to = await hand.point('[data-line]', (6 + (spec.target - lo) / (hi - lo) * 88) / 100, .5);
    await hand.send('down', from);
    for (let i = 1; i <= 8; i++) await hand.send('move', { x: from.x + (to.x - from.x) * i / 8, y: from.y });
    await hand.send('up', { x: to.x, y: from.y });
    return;
  }
  const goal = solution(spec);
  if (!isGame(spec)) {
    const placed = new Set(Object.entries(initial(spec).zones).flatMap(([id, ids]) => id === 'tray' ? [] : ids));
    await dragAll(Object.fromEntries(Object.entries(goal.zones).map(([id, ids]) => [id, ids.filter(t => !placed.has(t))])));
    if (spec.confirm) await hand.tap('[data-play=done]');
    return;
  }
  const { rules } = GAMES[spec.kind];
  switch (spec.kind) {
    case 'trail': return hand.slide(goal.path.map(i => `[data-cell="${i}"]`));
    case 'dots': for (let i = 0; i < goal.n; i++) await hand.tap(`[data-dot="${i}"]`); return;
    case 'paint': {
      for (const brush of new Set(Object.values(goal.cells))) {
        await hand.tap(`[data-brush="${brush}"]`);
        for (const [cell, b] of Object.entries(goal.cells)) if (b === brush) await hand.tap(`.story-page [data-cell="${cell}"]`);
      }
      return;
    }
    case 'match':
      if (spec.mode === 'flip') {
        // Look at each card once, then turn over the sets.
        const cards = await evaluate(tab, `document.querySelectorAll('[data-flip]').length`), seen = [];
        const nameOf = i => evaluate(tab, `document.querySelector('[data-flip="${i}"]').getAttribute('aria-label')`);
        const done = i => evaluate(tab, `document.querySelector('[data-flip="${i}"]')?.disabled ?? true`);
        for (let i = 0; i < cards; i++) { if (await done(i)) continue; await hand.tap(`[data-flip="${i}"]`); seen[i] = await nameOf(i); }
        await sleep(1500);
        for (let round = 0; round < 3; round++) for (const pair of spec.pairs) {
          const used = new Set(), ids = pair.map(value => { const i = seen.findIndex((name, at) => name === faceLabel(value) && !used.has(at)); used.add(i); return i; });
          if (ids.includes(-1) || await done(ids[0])) continue;
          // A card left face up from another set turns back once a wrong one joins it.
          const up = await evaluate(tab, `[...document.querySelectorAll('.mt-flip.up:not(.done)')].map(c => Number(c.dataset.flip))`);
          if (up.some(i => !ids.includes(i))) { await hand.tap(`[data-flip="${ids[0]}"]`); await sleep(1400); up.length = 0; }
          for (const i of ids) if (!up.includes(i)) await hand.tap(`[data-flip="${i}"]`);
          await sleep(await done(ids[0]) ? 60 : 1400);
        }
        return;
      }
      for (const [i, pair] of spec.pairs.entries()) {
        const partner = await evaluate(tab, `[...document.querySelectorAll('[data-card^="r"]:not(:disabled)')].find(c => c.getAttribute('aria-label').startsWith(${JSON.stringify(faceLabel(pair[1]))})).dataset.card`);
        await hand.drag(`[data-card="l${i}"]`, `[data-card="${partner}"]`);
      }
      return;
    case 'machine': await dragAll(goal.zones); await hand.tap('[data-go]'); await sleep(Object.keys(goal.zones).length * 560 + 900); return;
    case 'suspects': {
      const down = [];
      while (down.length < goal.down.length) {
        const known = spec.clues.slice(0, shownClues(spec, down));
        const next = goal.down.find(i => !down.includes(i) && !known.every(clue => fits(clue, spec.suspects[i])));
        await hand.tap(`[data-suspect="${next}"]`);
        down.push(next);
      }
      return;
    }
    case 'cut':
      for (const { cuts } of rules.solutions(spec, spec.ways ?? 1)) { for (const edge of cuts) await hand.tap(`[data-edge="${edge}"]`); if (spec.ways) await sleep(1300); }
      return;
    case 'pack':
      // Blocks are held by their top left square.
      for (const [b, [x, y]] of Object.entries(goal.placed)) await hand.drag(token(b), zone(`${x},${y}`), [.5 / spec.blocks[b].w, .5 / spec.blocks[b].h]);
      return;
    case 'forge': {
      const can = selector => evaluate(tab, `(b => Boolean(b) && !b.disabled)(document.querySelector('${selector}'))`);
      if (!spec.take) { for (let i = 0; i < 12; i++) for (const size of [2, 1]) if (await can(`[data-fuse="${size}"]`)) await hand.tap(`[data-fuse="${size}"]`); return; }
      const have = [...spec.have];
      for (const [size, worth] of [[0, 100], [1, 10], [2, 1]]) {
        for (let need = Math.floor(spec.take / worth) % 10; need; need--) {
          if (!have[size]) { await hand.tap(`[data-split="${size - 1}"]`); have[size - 1]--; have[size] += 10; }
          await hand.drag(`.fg-bench [data-k="in-${size}-${have[size] - 1}"]`, zone('out'));
          have[size]--;
        }
      }
      return;
    }
    case 'weigh':
      await hand.drag(token(0), zone('left'));
      for (const [i, n] of goal.said.entries()) for (let k = 0; k < n; k++) await hand.tap(`[data-more="${i}"]`);
      await hand.tap('[data-say]');
      return;
    case 'spot': for (const i of goal.found) await hand.tap(`[data-item="${i}"]`); return;
    // One press lays a domino, so there is no second place to press.
    case 'chain': for (const i of goal.row.slice(1)) await (hand.keys ? hand.tap(token(i)) : hand.drag(token(i), zone('row'))); return;
    case 'dials': {
      const start = rules.initial(spec).values;
      for (const [i, v] of goal.values.entries()) for (let k = start[i]; k !== v; k += Math.sign(v - start[i])) await hand.tap(`[data-turn="${i},${Math.sign(v - start[i])}"]`);
      await hand.tap('[data-open]');
      return;
    }
    default: return dragAll(goal.zones);
  }
}

const within = (ms, work) => Promise.race([work, sleep(ms).then(() => { throw new Error(`still not solved after ${ms / 1000} s`); })]);
const server = await serve(), base = `http://127.0.0.1:${server.address().port}`, browsers = [];
let pages = 0;
const problems = [];
try {
  const queue = DEVICES.flatMap(device => books.map(book => ({ device, ...book })));
  await Promise.all(Array.from({ length: Math.min(Number(args.concurrency ?? 4), queue.length) }, async () => {
    // Chrome holds back touches in tabs that are not in front, so every worker gets its own browser.
    const browser = await launchChrome();
    browsers.push(browser);
    const tab = await openTab(browser);
    const text = selector => evaluate(tab, `document.querySelector(${JSON.stringify(selector)})?.textContent.trim() ?? ''`);
    const ready = async () => { for (let i = 0; i < 60; i++) { if (await evaluate(tab, `Boolean(document.querySelector('.story-nav .ready'))`)) return true; await sleep(50); } return false; };
    while (queue.length) {
      const { device, lesson, start, endless } = queue.shift(), hand = device.keys ? keyboard(tab) : hands(tab, device);
      const book = bookOf(lesson);
      await open(tab, `${base}/lumino-app/?swarm`, device);
      await evaluate(tab, start);
      const play = async (item, where, needsWhy = true) => {
        try {
          await within(30000, solve(item.play, hand, tab));
          if (!await ready()) throw new Error(`not solved: “${await text('.story-page .pl-status')}”`);
          if (needsWhy && !await text('.story-feedback')) throw new Error('does not say why it works');
          pages++;
          if (args.verbose) console.log(device.key, where, item.play.kind);
          return true;
        } catch (error) { problems.push(`${device.key} · ${lesson.id} · ${where} (${item.play.kind}): ${error.message.split('\n')[0]}`); return false; }
      };
      for (const [i, page] of book.pages.entries()) {
        if (!await evaluate(tab, `(b => { if (b?.textContent.includes('Book')) b.click(); return Boolean(b); })(document.querySelector('[data-action=exit]'))`)) {
          problems.push(`${device.key} · ${lesson.id} · before ${page.id}: the book is gone; the screen says “${(await text('#stage, main, body')).replace(/\s+/g, ' ').slice(0, 90)}” ${tab.errors[0] ?? ''}`);
          break;
        }
        if (book.final) {
          const open = await evaluate(tab, `document.querySelector('.bk-final').classList.contains('open')`), due = i >= NEEDED;
          if (open !== due && !problems.some(p => p.includes(lesson.id))) problems.push(`${device.key} · ${lesson.id}: final challenge ${open ? 'open' : 'shut'} after ${i} pages`);
        }
        try { await hand.tap(`[data-open="${page.id}"]`); } catch (error) { problems.push(`${device.key} · ${lesson.id} · ${page.id}: ${error.message}`); continue; }
        await play(page, page.id);
      }
      if (book.final && await evaluate(tab, `Boolean(document.querySelector('[data-action=exit]'))`)) {
        await evaluate(tab, `document.querySelector('[data-action=exit]').click()`);
        try { await hand.tap('.bk-final'); } catch (error) { problems.push(`${device.key} · ${lesson.id} · final: ${error.message}`); continue; }
        for (const [i, step] of book.final.steps.entries()) {
          const last = i === book.final.steps.length - 1;
          if (!await play(step, `final step ${i + 1}`, last)) break;
          if (!last) await hand.tap('[data-action=step]');
        }
      }
      if (endless) {
        const first = () => evaluate(tab, `document.querySelector('[data-open]')?.dataset.open ?? ''`);
        try { await hand.tap('[data-action=fresh]'); await sleep(200); } catch { /* reported below */ }
        if (!(await first()).startsWith(lesson.id.replace(/\d+$/, n => Number(n) + 1))) problems.push(`${device.key} · ${lesson.id}: no fresh pages after the last one`);
      } else if (await evaluate(tab, `Boolean(document.querySelector('[data-action=finish]'))`)) {
        await hand.tap('[data-action=finish]');
        await sleep(400);
        const said = await evaluate(tab, `document.body.textContent`), all = book.pages.length + (book.final ? 1 : 0);
        if (!said.includes(`${all} of ${all} puzzles`)) problems.push(`${device.key} · ${lesson.id}: the results screen does not say ${all} of ${all} puzzles`);
      } else problems.push(`${device.key} · ${lesson.id}: the book never finished`);
      if (tab.errors.length) problems.push(`${device.key} · ${lesson.id}: logged ${tab.errors[0]}`);
    }
  }));
} finally { await Promise.all(browsers.map(browser => browser.close())); server.close(); }
console.log(`${pages} pages solved in ${books.length} books on ${DEVICES.map(device => device.key).join(' and ')}.`);
if (problems.length) { console.log(`\n${problems.length} problems:\n` + problems.map(p => '  ' + p).join('\n')); process.exitCode = 1; }
