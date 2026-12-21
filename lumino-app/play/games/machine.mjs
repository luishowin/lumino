// Number machines. Put the parts in line and press Go.
//   build    { from: 24, to: 54, cards: ['+10', …], slots: 3 }
//   frog     the same with look: 'frog', range: [0, 100] and avoid: [44]: the cards are jumps on a number line
//   rule     { pairs: [[1, 5], [2, 7]], cards: […], slots: 2 }   one rule must work for every pair
//   input    { ops: ['+10', '×2'], to: 60, inputs: [10, 20, 30] }   what went in?
import { dragArea } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=107';
import { sfx } from '../../sound.mjs?v=89';
import { apply, esc, piece, put, range } from '../kit.mjs?v=107';

const pairsOf = spec => spec.pairs ?? [[spec.from, spec.to]];
const pool = spec => spec.inputs ?? spec.cards;
const slotIds = spec => spec.inputs ? ['in'] : range(spec.slots, i => 's' + i);
const opsOf = (spec, zones) => spec.inputs ? spec.ops : slotIds(spec).map(id => spec.cards[zones[id]?.[0]]);
const bounds = spec => spec.range ?? [0, 10000];

/** What comes out after each part, for one starting number. */
export const stages = (start, ops) => ops.reduce((list, op) => [...list, apply(op, list.at(-1))], [start]);
const fine = (spec, list) => list.every(n => Number.isInteger(n) && n >= bounds(spec)[0] && n <= bounds(spec)[1] && !(spec.avoid ?? []).includes(n));
function works(spec, zones) {
  if (slotIds(spec).some(id => !zones[id]?.length)) return false;
  const ops = opsOf(spec, zones);
  if (spec.inputs) { const list = stages(spec.inputs[zones.in[0]], ops); return fine(spec, list) && list.at(-1) === spec.to; }
  return pairsOf(spec).every(([a, b]) => { const list = stages(a, ops); return fine(spec, list) && list.at(-1) === b; });
}

/** Every different line-up of parts that works, up to `limit`. */
export function solve(spec, limit = 2) {
  const out = [], seen = new Set(), ids = slotIds(spec), cards = pool(spec);
  const walk = (used, at) => {
    if (out.length >= limit) return;
    if (at === ids.length) {
      const key = used.map(i => cards[i]).join();
      const zones = Object.fromEntries(ids.map((id, i) => [id, [used[i]]]));
      if (!seen.has(key) && works(spec, zones)) { seen.add(key); out.push(zones); }
      return;
    }
    cards.forEach((_, i) => { if (!used.includes(i)) walk([...used, i], at + 1); });
  };
  walk([], 0);
  return out;
}

export const rules = {
  initial: spec => ({ zones: Object.fromEntries(slotIds(spec).map(id => [id, []])), ran: false }),
  check(spec, { zones, ran }) {
    const empty = slotIds(spec).filter(id => !zones[id].length).length, solved = ran && works(spec, zones);
    return { solved, progress: 1 - empty / slotIds(spec).length, message: solved ? 'The machine works!' : empty ? (spec.inputs ? 'Which number went in?' : `${empty} part${empty === 1 ? '' : 's'} to add.`) : 'Ready. Press Go!' };
  },
  solution: spec => ({ zones: solve(spec, 1)[0] ?? rules.initial(spec).zones, ran: true }),
  solutions: (spec, limit) => solve(spec, limit).map(zones => ({ zones, ran: true })),
  key: (spec, { zones }) => opsOf(spec, zones).join(' '),
  describe: (spec, { zones }) => spec.inputs ? String(spec.inputs[zones.in?.[0]] ?? '') : opsOf(spec, zones).filter(Boolean).join(' '),
  validate(spec, ok) {
    const found = solve(spec, 2);
    ok(found.length >= 1, 'machine cannot be solved');
    if (spec.inputs || spec.pairs) ok(found.length === 1 || spec.many, 'machine has more than one answer');
  },
};

export function mount(table) {
  const { spec, root } = table, cards = pool(spec), ids = slotIds(spec);
  const frog = spec.look === 'frog', [lo, hi] = bounds(spec), pct = n => 5 + (n - lo) / (hi - lo) * 90;
  let picked = null, fresh = null, shown = null, timers = [];
  root.dataset.look = spec.look ?? 'machine';
  const calm = () => document.documentElement.classList.contains('reduce-motion') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const part = i => piece(i, cards[i], `<b>${esc(cards[i])}</b>`, { cls: 'mc-card' + (fresh === i ? ' fresh' : ''), locked: table.locked, picked: picked === i });
  function paint() {
    const { zones, ran } = table.state;
    if (ran && !shown) shown = { at: 99 };
    const slot = id => `<span class="mc-slot drop-zone${zones[id].length ? ' full' : ''}" data-zone="${id}" data-k="z${id}" role="button" tabindex="${table.locked ? -1 : 0}" aria-label="${id === 'in' ? 'Number in' : `Part ${Number(id.slice(1)) + 1}`}">${zones[id].map(part).join('')}</span>`;
    const ops = opsOf(spec, zones), start = spec.inputs ? spec.inputs[zones.in[0]] : pairsOf(spec)[0][0];
    const list = shown ? stages(start, ops) : [];
    const reading = i => shown && shown.at >= i ? `<em class="mc-read">${esc(list[i])}</em>` : '';
    const line = `<div class="mc-line" style="--parts:${ops.length}">
      ${frog ? '' : `<span class="mc-ball in">${spec.inputs ? slot('in') : spec.pairs ? 'in' : `<b>${esc(spec.from)}</b>`}</span>`}
      ${ops.map((op, i) => `${frog && !i ? '' : '<i class="mc-pipe"></i>'}<span class="mc-box${shown?.at === i + 1 ? ' busy' : ''}">${frog ? '' : `<i class="mc-gear" aria-hidden="true">${obj('gear')}</i>`}${spec.inputs ? `<b class="mc-op">${esc(op)}</b>` : slot('s' + i)}${spec.pairs ? '' : reading(i + 1)}</span>`).join('')}
      ${frog ? '' : `<i class="mc-pipe"></i><span class="mc-ball out"><small>${spec.pairs ? '' : 'make'}</small><b>${spec.pairs ? 'out' : esc(spec.to)}</b></span>`}</div>`;
    const tableRows = spec.pairs ? `<ol class="mc-pairs">${spec.pairs.map(([a, b]) => {
      const got = shown ? stages(a, ops).at(-1) : null;
      return `<li class="${got === null ? '' : got === b ? 'ok' : 'bad'}"><b>${a}</b><i>→</i><b>${b}</b>${got !== null && got !== b ? `<small>came out as ${esc(Number.isInteger(got) ? got : got.toFixed(1))}</small>` : ''}</li>`;
    }).join('')}</ol>` : '';
    const at = shown ? list[Math.min(shown.at, list.length - 1)] : spec.from;
    const river = frog ? `<div class="mc-river" aria-hidden="true"><div class="mc-axis"></div>${range(Math.round((hi - lo) / 10) + 1, i => `<span class="mc-tick" style="left:${pct(lo + i * 10)}%">${lo + i * 10}</span>`).join('')}
      ${(spec.avoid ?? []).map(n => `<span class="mc-croc" style="left:${pct(n)}%">${obj('crocodile')}<b>${n}</b></span>`).join('')}
      <span class="mc-pad" style="left:${pct(spec.to)}%">${obj('lilypad')}<b>${spec.to}</b></span>
      <span class="mc-frog" style="left:${pct(Math.max(lo, Math.min(hi, at)))}%">${obj(shown && shown.at < list.length - 1 ? 'frog-jump' : 'frog')}<b>${at}</b></span></div>` : '';
    const ready = ids.every(id => zones[id].length) && !table.locked && !table.done && !timers.length;
    root.innerHTML = `${river}${tableRows}${line}${table.locked ? '' : `<button type="button" class="btn banana mc-go" data-go data-k="go" ${ready ? '' : 'disabled'}>Go!</button>
      <div class="gm-tray drop-zone" data-zone="tray" aria-label="${spec.inputs ? 'Numbers' : 'Parts'}">${cards.map((_, i) => ids.some(id => zones[id].includes(i)) ? '' : part(i)).join('') || '<span class="pl-empty">All used!</span>'}</div>`}`;
    fresh = null;
  }
  function stopRun() { timers.forEach(clearTimeout); timers = []; shown = null; }
  function go() {
    if (timers.length || table.done) return;
    const { zones } = table.state, ops = opsOf(spec, zones);
    const start = spec.inputs ? spec.inputs[zones.in[0]] : pairsOf(spec)[0][0], list = stages(start, ops), wait = calm() ? 0 : 520;
    const finish = () => {
      timers = [];
      if (works(spec, zones)) { table.set({ zones, ran: true }, null); return; }
      const bad = list.findIndex((n, i) => i && !fine(spec, [n])), out = list.at(-1);
      table.redraw();
      table.miss(bad > 0 && (spec.avoid ?? []).includes(list[bad]) ? `Snap! ${list[bad]} is the crocodile’s spot.` : spec.pairs ? 'That rule doesn’t work for every number.'
        : `It came out as ${Number.isInteger(out) ? out : out.toFixed(1)}, not ${spec.to}.`);
      timers = [setTimeout(() => { stopRun(); table.redraw(); }, 1900)];
    };
    shown = { at: 0 };
    list.slice(1).forEach((n, i) => timers.push(setTimeout(() => { shown = { at: i + 1 }; sfx('count', i + 1); table.redraw(); }, wait * (i + 1))));
    timers.push(setTimeout(finish, wait * list.length));
    table.redraw();
  }
  function drop(token, zone) { stopRun(); picked = null; fresh = token; table.set({ zones: put(table.state.zones, token, zone), ran: false }, zone === 'tray' ? 'drop' : 'snap'); }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop: (item, zone) => drop(Number(item.dataset.token), zone?.dataset.zone ?? 'tray'),
    onPick(item, zone) {
      if (item) {
        const id = Number(item.dataset.token), free = ids.find(slot => !table.state.zones[slot].length);
        // One tap sends a part to the next empty place; tapping it there sends it back.
        if (ids.some(slot => table.state.zones[slot].includes(id))) drop(id, 'tray'); else if (free) drop(id, free);
        return;
      }
      if (zone && picked !== null) drop(picked, zone.dataset.zone);
    },
  });
  const click = e => { if (e.target.closest('[data-go]')) go(); };
  root.addEventListener('click', click);
  return { paint, reset: stopRun, destroy() { stopRun(); stop(); } };
}
