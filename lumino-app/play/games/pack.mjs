// Pack it: fit the blocks into the space so nothing is left empty. Some blocks may be spare.
//   { cols: 6, height: 4, blocks: [{ w: 3, h: 2, label: '2 × 3', obj: 'carrot' }, …], look: 'garden' | 'rods' }
import { dragArea } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=106';
import { sfx } from '../../sound.mjs?v=89';
import { esc, range, sum } from '../kit.mjs?v=106';

const covers = ({ w, h }, [x, y]) => range(h).flatMap(dy => range(w, dx => [x + dx, y + dy]));
export function free(spec, placed, b, at, skip = b) {
  const block = spec.blocks[b];
  if (at[0] < 0 || at[1] < 0 || at[0] + block.w > spec.cols || at[1] + block.h > spec.height) return false;
  const taken = new Set(Object.entries(placed).flatMap(([i, spotAt]) => Number(i) === skip ? [] : covers(spec.blocks[i], spotAt).map(String)));
  return covers(block, at).every(c => !taken.has(String(c)));
}

export function solve(spec) {
  const walk = placed => {
    const taken = new Set(Object.entries(placed).flatMap(([i, at]) => covers(spec.blocks[i], at).map(String)));
    for (let y = 0; y < spec.height; y++) for (let x = 0; x < spec.cols; x++) {
      if (taken.has(`${x},${y}`)) continue;
      const tried = new Set();
      for (let b = 0; b < spec.blocks.length; b++) {
        const size = `${spec.blocks[b].w}x${spec.blocks[b].h}`;
        if (b in placed || tried.has(size) || !free(spec, placed, b, [x, y])) continue;
        tried.add(size);
        const found = walk({ ...placed, [b]: [x, y] });
        if (found) return found;
      }
      return null;
    }
    return placed;
  };
  return walk({});
}

export const rules = {
  initial: () => ({ placed: {} }),
  check(spec, { placed }) {
    const filled = sum(Object.keys(placed).map(i => spec.blocks[i].w * spec.blocks[i].h)), all = spec.cols * spec.height;
    return { solved: filled === all, progress: filled / all, message: filled === all ? (spec.done ?? `Full! All ${all} squares are covered.`) : filled ? (spec.look === 'rods' ? 'Fill every row to the end.' : `${filled} of ${all} squares covered.`) : 'Drag a block into the space.' };
  },
  solution: spec => ({ placed: solve(spec) ?? {} }),
  describe: (spec, { placed }) => Object.keys(placed).map(i => spec.blocks[i].label).join(' + '),
  validate(spec, ok) { ok(Boolean(solve(spec)), 'the blocks cannot fill the space'); },
};

export function mount(table) {
  const { spec, root } = table;
  let picked = null, fresh = null;
  root.dataset.look = spec.look ?? 'garden';
  root.style.cssText = `--cols:${spec.cols};--rows:${spec.height}`;
  const COLOURS = ['#FF9636', '#43C463', '#3B9CFF', '#A45CFF', '#F2505A', '#FFC928'];
  const block = (b, at) => {
    const { w, h, label, colour } = spec.blocks[b];
    return `<button type="button" class="pk-block${picked === b ? ' picked' : ''}${fresh === b ? ' fresh' : ''}" data-token="${b}" data-k="b${b}" ${table.locked ? 'disabled' : ''} aria-label="${esc(label)}${at ? ', placed' : ''}"
      style="--w:${w};--h:${h};--c:${colour ?? COLOURS[b % COLOURS.length]};${at ? `grid-area:${at[1] + 1}/${at[0] + 1}/span ${h}/span ${w}` : ''}">
      ${spec.blocks[b].obj ? `<span class="pk-crop" aria-hidden="true">${obj(spec.blocks[b].obj).repeat(w * h)}</span>` : ''}<b>${esc(label)}</b></button>`;
  };
  function paint() {
    const { placed } = table.state;
    root.innerHTML = `<div class="pk-field">${range(spec.cols * spec.height, i => `<span class="pk-cell" data-zone="${i % spec.cols},${Math.floor(i / spec.cols)}" data-k="z${i}" role="button" tabindex="${table.locked || picked === null ? -1 : 0}" aria-label="Row ${Math.floor(i / spec.cols) + 1}, square ${i % spec.cols + 1}" style="grid-area:${Math.floor(i / spec.cols) + 1}/${i % spec.cols + 1}"></span>`).join('')}
      ${Object.entries(placed).map(([b, at]) => block(Number(b), at)).join('')}</div>
      ${table.locked ? '' : `<div class="gm-tray drop-zone" data-zone="tray" aria-label="Blocks">${spec.blocks.map((_, b) => b in placed ? '' : block(b)).join('') || '<span class="pl-empty">All used!</span>'}</div>`}`;
    fresh = null;
  }
  function drop(b, at) {
    picked = null;
    const placed = { ...table.state.placed };
    if (!at) { if (b in placed) { delete placed[b]; table.set({ placed }, 'drop'); } else paint(); return; }
    if (!free(spec, placed, b, at)) { paint(); table.miss(at[0] + spec.blocks[b].w > spec.cols || at[1] + spec.blocks[b].h > spec.height || Math.min(...at) < 0 ? 'It pokes over the edge. Try another spot.' : 'Something is already there.'); return; }
    fresh = b;
    placed[b] = at;
    table.set({ placed }, 'snap');
  }
  const cell = zone => zone.dataset.zone === 'tray' ? null : zone.dataset.zone.split(',').map(Number);
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop(item, zone, held) {
      const b = Number(item.dataset.token), { w, h } = spec.blocks[b];
      if (!zone || zone.dataset.zone === 'tray') { drop(b, null); return; }
      // The square under the finger is the square of the block it was picked up by.
      const [x, y] = cell(zone);
      const at = [x - Math.floor(held.x * w * .999), y - Math.floor(held.y * h * .999)];
      // A near miss at the edge slides in.
      drop(b, [Math.max(0, Math.min(spec.cols - w, at[0])), Math.max(0, Math.min(spec.height - h, at[1]))]);
    },
    onPick(item, zone) {
      if (item) {
        const b = Number(item.dataset.token);
        if (b in table.state.placed) { drop(b, null); return; }
        picked = picked === b ? null : b;
        if (picked !== null) sfx('pick');
        paint();
        if (picked !== null) table.say('Now tap the square for its top left corner.');
        return;
      }
      if (zone && picked !== null) drop(picked, cell(zone));
    },
  });
  const key = e => { if (['Enter', ' '].includes(e.key) && e.target.matches('[data-zone]') && picked !== null) { e.preventDefault(); e.stopPropagation(); drop(picked, cell(e.target)); } };
  root.addEventListener('keydown', key);
  return { paint, destroy: stop, reset() { picked = null; } };
}
