// Number trail: trace a path from Start to End. Either every step obeys a rule (multiples of 5, always bigger, + 10 each
// time) or the stones you step on must add up to a target.
//   { cols, cells: [5, 10, 12, …], start, end, rule: { type: 'multiple', of: 5 }, look: 'maze' | 'stones', rider }
import { buzz } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=107';
import { sfx } from '../../sound.mjs?v=89';
import { esc, sum } from '../kit.mjs?v=107';

const near = ({ cols, cells }, a, b) => cells[b] != null && (Math.abs(a - b) === cols || (Math.abs(a - b) === 1 && Math.floor(a / cols) === Math.floor(b / cols)));
const total = (spec, path) => sum(path.map(i => Number(spec.cells[i]) || 0));
export function allowed({ cells, rule, avoid = [], end }, path, to) {
  const value = cells[to], last = cells[path.at(-1)];
  if (avoid.includes(value)) return false;
  if (rule.type === 'sum') return true;
  if (to === end && typeof value !== 'number') return true;
  return { multiple: value % rule.of === 0, up: value > last, down: value < last, step: value === last + rule.by }[rule.type];
}

export const rules = {
  initial: spec => ({ path: [spec.start] }),
  check(spec, { path }) {
    const there = path.at(-1) === spec.end, got = total(spec, path), adding = spec.rule.type === 'sum';
    const solved = there && (!adding || got === spec.rule.target);
    return { solved, progress: Math.min(1, (path.length - 1) / 6),
      message: solved ? (adding ? `${got}. You made it across!` : 'You made it through!')
        : adding ? (there ? `You crossed with ${got}. You need ${spec.rule.target}. Tap a stone to go back.` : `${got} so far. Make ${spec.rule.target}.`) : '' };
  },
  solution(spec) {
    const walk = path => {
      if (path.at(-1) === spec.end) return rules.check(spec, { path }).solved ? path : null;
      if (spec.rule.type === 'sum' && total(spec, path) > spec.rule.target) return null;
      for (let to = 0; to < spec.cells.length; to++) {
        if (path.includes(to) || !near(spec, path.at(-1), to) || !allowed(spec, path, to)) continue;
        const found = walk([...path, to]);
        if (found) return found;
      }
      return null;
    };
    return { path: walk([spec.start]) ?? [spec.start] };
  },
  describe: (spec, { path }) => path.map(i => spec.cells[i]).join(', '),
  validate(spec, ok) {
    ok(spec.cells.length % spec.cols === 0 && spec.cells[spec.start] != null && spec.cells[spec.end] != null, 'trail grid');
  },
};

export function mount(table) {
  const { spec, root } = table;
  const rows = spec.cells.length / spec.cols, name = i => spec.avoid?.includes(spec.cells[i]) ? 'Crocodile' : i === spec.start && typeof spec.cells[i] !== 'number' ? 'Start' : spec.cells[i];
  root.style.cssText = `--cols:${spec.cols};--rows:${rows}`;
  root.dataset.look = spec.look ?? 'maze';
  function paint() {
    const { path } = table.state;
    const at = i => `${(i % spec.cols + .5) / spec.cols * 100},${(Math.floor(i / spec.cols) + .5) / rows * 100}`;
    root.innerHTML = `<div class="tr-grid" role="group" aria-label="Path puzzle">
      <svg class="tr-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${path.map(at).join(' ')}" vector-effect="non-scaling-stroke"/></svg>
      ${spec.cells.map((value, i) => value == null ? '<span class="tr-hole"></span>' : `<button type="button" class="tr-cell${path.includes(i) ? ' on' : ''}${i === spec.start ? ' start' : ''}${i === spec.end ? ' end' : ''}${spec.avoid?.includes(value) ? ' danger' : ''}"
        data-cell="${i}" data-k="c${i}" ${table.locked ? 'disabled' : ''} aria-label="${esc(name(i))}${i === spec.start ? ', start' : i === spec.end ? ', finish' : ''}${path.includes(i) ? ', on your path' : ''}">
        ${spec.avoid?.includes(value) ? obj('crocodile') : `<span>${esc(name(i))}</span>`}${i === path.at(-1) ? `<em>${obj(spec.rider ?? 'frog')}</em>` : ''}</button>`).join('')}</div>`;
  }
  let drag = null, refused = null;
  function step(to) {
    const { path } = table.state, last = path.at(-1), at = path.indexOf(to);
    if (to === last || table.done) return;
    if (at >= 0) { table.set({ path: path.slice(0, at + 1) }, 'drop'); return; }
    if (!near(spec, last, to)) { if (!drag?.moved) table.say('One step at a time: up, down, left or right.'); return; }
    if (!allowed(spec, path, to)) {
      if (refused === to) return;
      refused = to;
      table.miss(spec.nope ?? { multiple: `${spec.cells[to]} isn’t in the count. Try another way.`, up: `${spec.cells[to]} isn’t bigger than ${spec.cells[last]}.`, down: `${spec.cells[to]} isn’t smaller than ${spec.cells[last]}.`,
        step: `Count on from ${spec.cells[last]}. Is it ${spec.cells[to]}?`, sum: 'Mind the crocodile!' }[spec.rule.type]);
      const cell = root.querySelector(`[data-cell="${to}"]`);
      cell?.classList.remove('nope'); void cell?.offsetWidth; cell?.classList.add('nope');
      return;
    }
    refused = null;
    table.set({ path: [...path, to] }, ['count', path.length]);
  }
  const cellAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-cell]');
  const down = e => { if (e.target.closest('[data-cell]') && !table.locked) { drag = { id: e.pointerId, moved: false, cell: null }; root.setPointerCapture?.(e.pointerId); sfx('pick'); buzz(4); } };
  const move = e => {
    if (drag?.id !== e.pointerId) return;
    const cell = cellAt(e);
    if (!cell || !root.contains(cell) || cell.dataset.cell === drag.cell) return;
    if (drag.cell !== null) drag.moved = true;
    drag.cell = cell.dataset.cell;
    if (drag.moved) step(Number(drag.cell));
  };
  const up = e => {
    if (drag?.id !== e.pointerId) return;
    const cell = cellAt(e), moved = drag.moved;
    drag = null;
    refused = null;
    if (!moved && cell && root.contains(cell)) step(Number(cell.dataset.cell));
  };
  // Enter and Space arrive as clicks without a pointer.
  const key = e => { const cell = e.detail === 0 && e.target.closest('[data-cell]'); if (cell) { refused = null; step(Number(cell.dataset.cell)); } };
  for (const [type, fn] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', key]]) root.addEventListener(type, fn);
  return { paint };
}
