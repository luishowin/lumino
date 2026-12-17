// Block forge: hundreds, tens and ones you can fuse and break.
//   make  { have: [0, 12, 15], target: 135 }          fuse until the fewest blocks are left
//   take  { have: [0, 5, 2], take: 27 }                drag out exactly 27, breaking a stick when you need to
import { dragArea } from '../../playground/core.mjs?v=106';
import { sfx } from '../../sound.mjs?v=89';
import { esc, range } from '../kit.mjs?v=106';

const NAMES = ['hundreds', 'tens', 'ones'], ONE = ['hundred', 'ten', 'one'];
const worth = ([h, t, o]) => h * 100 + t * 10 + o;
const pieces = blocks => blocks.reduce((a, b) => a + b, 0);
/** Fuse ten of `from` into one of the next size up, or break one into ten. Null when there are not enough. */
export function fuse(have, from) { if (from < 1 || have[from] < 10) return null; const next = [...have]; next[from] -= 10; next[from - 1]++; return next; }
export function split(have, from) { if (from > 1 || have[from] < 1) return null; const next = [...have]; next[from]--; next[from + 1] += 10; return next; }

export const rules = {
  initial: spec => ({ have: [...spec.have], out: [0, 0, 0] }),
  check(spec, { have, out }) {
    if (spec.take) {
      const got = worth(out), solved = got === spec.take;
      return { solved, progress: Math.min(1, got / spec.take), message: solved ? `${spec.take} out, ${worth(have)} left!` : got > spec.take ? `${got} is too many. Put some back.` : `${got} out so far. Take out ${spec.take}.` };
    }
    const solved = have[1] < 10 && have[2] < 10;
    return { solved, progress: solved ? 1 : .4, message: solved ? `${worth(have)} in just ${pieces(have)} blocks!` : `${pieces(have)} blocks. Can you use fewer?` };
  },
  solution(spec) {
    let have = [...spec.have];
    if (!spec.take) { have = fuse(have, 2) ?? have; while (have[2] > 9) have = fuse(have, 2); while (have[1] > 9) have = fuse(have, 1); return { have, out: [0, 0, 0] }; }
    const want = [Math.floor(spec.take / 100), Math.floor(spec.take / 10) % 10, spec.take % 10];
    if (have[2] < want[2]) have = split(have[1] ? have : split(have, 0), 1);
    if (have[1] < want[1]) have = split(have, 0);
    return { have: have.map((n, i) => n - want[i]), out: want };
  },
  describe: (spec, { have, out }) => (spec.take ? out : have).map((n, i) => `${n} ${(n === 1 ? ONE : NAMES)[i]}`).join(', '),
  validate(spec, ok) {
    if (spec.take) ok(worth(spec.have) >= spec.take, 'not enough blocks to take out');
    else ok(worth(spec.have) === spec.target && (spec.have[1] > 9 || spec.have[2] > 9), 'the forge must start with something to fuse');
  },
};

const ART = [
  `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="2" y="2" width="60" height="60" rx="4" fill="#FF9636" stroke="#7A3A05" stroke-width="2.5"/><path d="${range(9, i => `M${8 + i * 6} 3v58M3 ${8 + i * 6}h58`).join('')}" stroke="#A9550F" stroke-width="1.1" opacity=".75"/><path d="M5 5h54" stroke="#FFD3A6" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 12 64" aria-hidden="true"><rect x="1.5" y="2" width="9" height="60" rx="2.5" fill="#3B9CFF" stroke="#0E3D78" stroke-width="2"/><path d="${range(9, i => `M2 ${8 + i * 6}h8`).join('')}" stroke="#0E3D78" stroke-width="1.1" opacity=".75"/><path d="M4 5v54" stroke="#BFE0FF" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="11" rx="2.5" fill="#43C463" stroke="#0F5A2A" stroke-width="2"/><path d="M4 4h5" stroke="#CFF7DA" stroke-width="1.6" stroke-linecap="round"/></svg>`,
];
export function mount(table) {
  const { spec, root } = table;
  let picked = null;
  root.dataset.mode = spec.take ? 'take' : 'make';
  // Pieces are named by their size and where they are: 'in-2' is a loose one on the bench.
  const blocks = (list, where) => list.map((n, size) => ({ n, size, where }));
  const pile = ({ n, size, where }) => range(n, i => `<button type="button" class="fg-block s${size}${picked === `${where}-${size}` && i === n - 1 ? ' picked' : ''}" data-token="${where}-${size}" data-k="${where}-${size}-${i}" ${table.locked ? 'disabled' : ''} tabindex="${i === n - 1 ? 0 : -1}" aria-label="${ONE[size]}, ${n} here">${ART[size]}</button>`).join('');
  function paint() {
    const { have, out } = table.state;
    root.innerHTML = `<div class="fg-bench" style="--n:${have[0] || (spec.take ?? 100) >= 100 ? 3 : 2}">${blocks(have, 'in').filter(group => group.size || have[0] || (spec.take ?? 100) >= 100).map(group => `<div class="fg-col drop-zone" data-zone="in-${group.size}" aria-label="${NAMES[group.size]}">
        <header><b>${group.n}</b> ${(group.n === 1 ? ONE : NAMES)[group.size]}</header><div class="fg-pile p${group.size}">${pile(group)}</div>
        <div class="fg-tools">${group.size > 0 && !spec.take ? `<button type="button" class="fg-tool" data-fuse="${group.size}" data-k="fuse${group.size}" ${group.n < 10 || table.locked ? 'disabled' : ''}>Fuse 10</button>` : ''}
        ${group.size < 2 && spec.take ? `<button type="button" class="fg-tool" data-split="${group.size}" data-k="split${group.size}" ${group.n < 1 || table.locked ? 'disabled' : ''}>Break 1</button>` : ''}</div></div>`).join('')}</div>
      ${spec.take ? `<div class="fg-out drop-zone" data-zone="out" data-k="out" role="button" tabindex="0" aria-label="Taken out"><header>Taken out <b>${worth(out)}</b></header><div class="fg-pile mix">${blocks(out, 'out').map(pile).join('')}</div></div>`
        : `<output class="pl-count fg-count"><b>${worth(have)}</b><small>${pieces(have)} blocks</small></output>`}`;
  }
  function change(next, note, sound) {
    picked = null;
    if (!next) { table.redraw(); table.miss(note); return; }
    table.set({ ...table.state, ...next }, sound);
  }
  function moveBlock(from, zone) {
    const [where, s] = from.split('-'), size = Number(s), { have, out } = table.state;
    if (!zone) { picked = null; table.redraw(); return; }
    if (zone === 'out' && where === 'in') { change({ have: have.map((n, i) => n - (i === size)), out: out.map((n, i) => n + (i === size)) }, '', ['count', pieces(out)]); return; }
    if (zone.startsWith('in') && where === 'out') { change({ have: have.map((n, i) => n + (i === size)), out: out.map((n, i) => n - (i === size)) }, '', 'drop'); return; }
    const to = Number(zone.split('-')[1]);
    if (where === 'in' && to === size - 1) { const next = fuse(have, size); change(next && { have: next }, `You need 10 ${NAMES[size]} to fuse into 1 ${ONE[to]}.`, 'right'); return; }
    if (where === 'in' && to === size + 1) { const next = split(have, size); change(next && { have: next }, '', 'swish'); return; }
    picked = null;
    table.redraw();
  }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop: (item, zone) => moveBlock(item.dataset.token, zone?.dataset.zone),
    onPick(item, zone) {
      if (item) {
        const token = item.dataset.token;
        // With a box to fill, one tap sends a block across and another brings it back.
        if (spec.take) { moveBlock(token, token.startsWith('in') ? 'out' : 'in-0'); return; }
        picked = picked === token ? null : token;
        if (picked) sfx('pick');
        table.redraw();
        if (picked) table.say('Now tap a column: fuse ten into the next size.');
        return;
      }
      if (zone && picked) { moveBlock(picked, zone.dataset.zone); return; }
      // Little cubes are hard to hit, so a tap anywhere in a column takes one block from it.
      const size = Number(zone?.dataset.zone.split('-')[1]);
      if (spec.take && table.state.have[size]) moveBlock(`in-${size}`, 'out');
    },
  });
  const click = e => {
    const fuser = e.target.closest('[data-fuse]'), breaker = e.target.closest('[data-split]');
    if (fuser) { const next = fuse(table.state.have, Number(fuser.dataset.fuse)); change(next && { have: next }, '', 'right'); }
    if (breaker) { const next = split(table.state.have, Number(breaker.dataset.split)); change(next && { have: next }, '', 'swish'); }
  };
  root.addEventListener('click', click);
  return { paint, destroy: stop, reset() { picked = null; } };
}
