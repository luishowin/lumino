// Match up: tie strings between partners, or find them by flipping memory cards.
//   { mode: 'lines' | 'flip', pairs: [['36 + 20', '56'], …] }   flip cards may also come in threes
import { dragArea } from '../../playground/core.mjs?v=106';
import { sfx } from '../../sound.mjs?v=89';
import { esc, face, faceLabel, range, shuffle } from '../kit.mjs?v=106';

const seedOf = spec => JSON.stringify(spec.pairs);
const deck = spec => shuffle(spec.pairs.flatMap((set, pair) => set.map((value, side) => ({ pair, side, value }))), seedOf(spec));

export const rules = {
  initial: () => ({ found: [] }),
  check(spec, { found: list }) {
    const left = spec.pairs.length - list.length;
    return { solved: !left, progress: list.length / spec.pairs.length, message: !left ? 'All matched!' : spec.mode === 'flip' ? `${left} set${left === 1 ? '' : 's'} to find.` : `${left} more to join.` };
  },
  solution: spec => ({ found: range(spec.pairs.length) }),
  describe: (spec, { found: list }) => list.map(i => spec.pairs[i].map(faceLabel).join(' = ')).join(', '),
  validate(spec, ok) {
    const size = spec.pairs[0].length, all = spec.pairs.flat().map(faceLabel);
    ok(spec.pairs.every(p => p.length === size) && size >= 2 && size <= 3 && (spec.mode === 'flip' || size === 2) && new Set(all).size === all.length, 'match pairs');
  },
};

export function mount(table) {
  const { spec, root } = table;
  root.dataset.mode = spec.mode;
  if (spec.mode === 'flip') return memory(table);
  const right = shuffle(range(spec.pairs.length), seedOf(spec));
  let picked = null;
  const card = (side, i) => {
    const pair = side === 'l' ? i : right[i], done = table.state.found.includes(pair), value = spec.pairs[pair][side === 'l' ? 0 : 1];
    return `<button type="button" class="mt-card${done ? ' done' : ''}${picked === side + i ? ' picked' : ''}" data-card="${side}${i}" data-k="${side}${i}" ${done || table.locked ? 'disabled' : ''} aria-label="${esc(faceLabel(value))}${done ? ', matched' : ''}">${face(value)}</button>`;
  };
  function paint() {
    const n = spec.pairs.length, y = i => (i + .5) / n * 100;
    root.innerHTML = `<div class="mt-lines" style="--n:${n}"><div class="mt-col">${range(n, i => card('l', i)).join('')}</div>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${table.state.found.map(pair => {
        const a = y(pair), b = y(right.indexOf(pair));
        return `<path d="M0 ${a}C45 ${a} 55 ${b} 100 ${b}" vector-effect="non-scaling-stroke" style="--c:hsl(${pair * 67 + 10} 85% 58%)"/>`;
      }).join('')}</svg><div class="mt-col">${range(n, i => card('r', i)).join('')}</div></div>`;
  }
  function join(a, b) {
    picked = null;
    if (!b || a[0] === b[0]) { picked = b && a !== b ? b : null; paint(); return; }
    const [l, r] = a[0] === 'l' ? [a, b] : [b, a], pair = Number(l.slice(1));
    if (right[Number(r.slice(1))] === pair) table.set({ found: [...table.state.found, pair] }, ['count', table.state.found.length + 2]);
    else { paint(); table.miss(spec.nope ?? `${faceLabel(spec.pairs[pair][0])} and ${faceLabel(spec.pairs[right[Number(r.slice(1))]][1])} are not partners.`); }
  }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-card]:not(:disabled)', zoneSelector: '[data-card]:not(:disabled)',
    onDrop: (item, zone) => { if (zone && zone !== item) join(item.dataset.card, zone.dataset.card); else { picked = null; paint(); } },
    onPick(item) {
      if (!item) return;
      if (picked) { join(picked, item.dataset.card === picked ? null : item.dataset.card); return; }
      picked = item.dataset.card;
      sfx('pick');
      paint();
      table.say('Now tap its partner.');
    },
  });
  return { paint, destroy: stop, reset() { picked = null; } };
}

function memory(table) {
  const { spec, root } = table, cards = deck(spec), size = spec.pairs[0].length;
  let open = [], timer = 0;
  function paint() {
    root.innerHTML = `<div class="mt-deck" style="--n:${cards.length}">${cards.map((c, i) => {
      const done = table.state.found.includes(c.pair), up = done || open.includes(i);
      return `<button type="button" class="mt-flip${up ? ' up' : ''}${done ? ' done' : ''}" data-flip="${i}" data-k="f${i}" ${done || table.locked ? 'disabled' : ''} aria-label="${up ? esc(faceLabel(c.value)) : `Card ${i + 1}, face down`}">
        <span class="mt-back" aria-hidden="true">?</span><span class="mt-face" aria-hidden="true">${up ? face(c.value) : ''}</span></button>`;
    }).join('')}</div>`;
  }
  const click = e => {
    const i = Number(e.target.closest('[data-flip]')?.dataset.flip ?? -1);
    if (i < 0 || table.done) return;
    if (timer) { clearTimeout(timer); timer = 0; open = []; }
    if (open.includes(i)) return;
    open.push(i);
    sfx('tap');
    const same = open.every(c => cards[c].pair === cards[open[0]].pair);
    if (same && open.length === size) { const pair = cards[i].pair; open = []; table.set({ found: [...table.state.found, pair] }, ['count', table.state.found.length + 2]); return; }
    paint();
    root.querySelector(`[data-flip="${i}"]`)?.focus({ preventScroll: true });
    // Turning over a pair that does not match is part of the game, not a mistake.
    if (!same) { table.say('Not a match. Remember where they are!'); timer = setTimeout(() => { timer = 0; open = []; paint(); }, 1300); }
    else table.say(size - open.length === 1 ? 'Find its partner.' : `Find ${size - open.length} more that match.`);
  };
  root.addEventListener('click', click);
  return { paint, destroy() { clearTimeout(timer); }, reset() { open = []; clearTimeout(timer); timer = 0; } };
}
