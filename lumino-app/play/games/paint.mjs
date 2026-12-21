// Painting puzzles. Pick a colour, then tap or brush over the picture.
//   by answer   { mode: 'answer', picture: 'turtle', key: [{ colour: 'red', label: 'hundreds' }, …], regions: [['[7]42', 0], …] }
//   mirror      { mode: 'mirror', cols, rows: ['.RR.', …], colours: ['purple', 'yellow'] }   the left half is painted for you
//   share       { mode: 'share', cols, rows: 3, want: [{ colour: 'red', cells: 3, label: '¼ red' }, …] }
import { sfx } from '../../sound.mjs?v=89';
import { esc, marked, range, sum } from '../kit.mjs?v=108';

export const COLOURS = { red: '#F2505A', blue: '#3B9CFF', yellow: '#FFD52E', green: '#43C463', purple: '#A45CFF', orange: '#FF9636', pink: '#FF8FC1', white: '#FFFFFF' };
const ring = range(6, i => {
  const p = (r, a) => `${(50 + r * Math.cos(a)).toFixed(1)} ${(46 + r * .92 * Math.sin(a)).toFixed(1)}`;
  const a = (i - .5) / 6 * Math.PI * 2, b = (i + .5) / 6 * Math.PI * 2, m = i / 6 * Math.PI * 2;
  return { d: `M${p(16, a)}L${p(37, a)}Q${p(43, m)} ${p(37, b)}L${p(16, b)}Z`, at: [50 + 28 * Math.cos(m), 46 + 26 * Math.sin(m)] };
});
const hexagon = `M${range(6, i => { const a = (i - .5) / 6 * Math.PI * 2; return `${(50 + 16 * Math.cos(a)).toFixed(1)} ${(46 + 14.7 * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`;
// Pictures in a 100 × 92 box. Each region has an outline and the point where its sum is written.
export const PICTURES = {
  turtle: { extra: '<g fill="#7BE36B"><ellipse cx="91" cy="46" rx="9" ry="8"/><path d="M76 15l12-9 2 14zM24 15L12 6l-2 14zM76 77l12 9 2-14zM24 77l-12 9-2-14zM12 46l-10 4 2-8z"/></g><circle cx="94" cy="43" r="1.6" fill="#10222c"/>',
    regions: [{ d: hexagon, at: [50, 46] }, ...ring] },
  ferry: { extra: '<path d="M2 84q6-6 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0v8H2z" fill="#7fd0ff" stroke="none"/><path d="M50 4v12M50 4l14 4-14 4z" fill="#F2505A"/>',
    regions: [{ d: 'M24 16H50V35H24Z', at: [37, 25.5] }, { d: 'M50 16H76V35H50Z', at: [63, 25.5] }, { d: 'M12 35H50V55H12Z', at: [31, 45] }, { d: 'M50 35H88V55H50Z', at: [69, 45] },
      { d: 'M2 55H35V80H15Z', at: [22, 66] }, { d: 'M35 55H65V80H35Z', at: [50, 67] }, { d: 'M65 55H98L85 80H65Z', at: [78, 66] }, { d: 'M88 3A11 11 0 1 0 88 25A11 11 0 1 0 88 3Z', at: [88, 14] }] },
};

const half = spec => spec.cols / 2;
const given = (spec, i) => { const x = i % spec.cols; return x < half(spec) ? spec.rows[Math.floor(i / spec.cols)][x] : null; };
// What a mirror cell should be: the colour index of its partner on the left, or undefined for blank.
const partner = (spec, i) => {
  const x = i % spec.cols, y = Math.floor(i / spec.cols), letter = spec.rows[y][spec.cols - 1 - x];
  return letter === '.' ? undefined : Number(letter);
};
const cellCount = spec => spec.cols * (spec.mode === 'mirror' ? spec.rows.length : spec.rows);
const counts = (spec, cells) => spec.want.map((_, c) => Object.values(cells).filter(v => v === c).length);

export const rules = {
  initial: () => ({ cells: {}, brush: 0 }),
  check(spec, { cells }) {
    if (spec.mode === 'answer') {
      const left = spec.regions.filter((r, i) => cells[i] !== r[1]).length;
      return { solved: !left, progress: 1 - left / spec.regions.length, message: left ? `${left} more to paint.` : 'A masterpiece!' };
    }
    if (spec.mode === 'mirror') {
      const right = range(cellCount(spec)).filter(i => i % spec.cols >= half(spec));
      const wrong = right.filter(i => cells[i] !== partner(spec, i)).length;
      const painted = right.filter(i => cells[i] !== undefined).length;
      return { solved: !wrong, progress: 1 - wrong / right.length, message: !wrong ? 'Both halves match!' : painted ? 'Keep going. Both sides must match.' : 'Paint the other half.' };
    }
    const have = counts(spec, cells), solved = have.every((n, c) => n === spec.want[c].cells);
    return { solved, progress: sum(have) / cellCount(spec), message: solved ? 'Every share is right!' : have.some(Boolean) ? spec.want.map((w, c) => `${w.label}: ${have[c]}`).join(' · ') : `${cellCount(spec)} squares to share out.` };
  },
  solution(spec) {
    if (spec.mode === 'answer') return { cells: Object.fromEntries(spec.regions.map((r, i) => [i, r[1]])), brush: 0 };
    if (spec.mode === 'mirror') return { brush: 0, cells: Object.fromEntries(range(cellCount(spec)).filter(i => i % spec.cols >= half(spec) && partner(spec, i) !== undefined).map(i => [i, partner(spec, i)])) };
    const order = spec.want.flatMap((w, c) => Array(w.cells).fill(c));
    return { cells: Object.fromEntries(order.map((c, i) => [i, c])), brush: 0 };
  },
  describe: (spec, { cells }) => spec.mode === 'share' ? counts(spec, cells).join(', ') : Object.entries(cells).map(([i, c]) => `${i}:${c}`).join(' '),
  validate(spec, ok) {
    if (spec.mode === 'answer') ok(PICTURES[spec.picture]?.regions.length === spec.regions.length && spec.regions.every(r => spec.key[r[1]]) && spec.key.every((k, c) => COLOURS[k.colour] && spec.regions.some(r => r[1] === c)), 'paint regions and key');
    else if (spec.mode === 'mirror') ok(spec.cols % 2 === 0 && spec.rows.every(r => r.length === half(spec)) && spec.colours.every(c => COLOURS[c]), 'mirror rows');
    else ok(sum(spec.want.map(w => w.cells)) <= cellCount(spec), 'paint shares');
  },
};

export function mount(table) {
  const { spec, root } = table;
  const brushes = spec.mode === 'answer' ? spec.key : spec.mode === 'mirror' ? spec.colours.map(colour => ({ colour, label: colour })) : spec.want;
  const hex = c => COLOURS[brushes[c].colour];
  root.dataset.mode = spec.mode;
  function paint() {
    const { cells, brush } = table.state;
    const pots = `<div class="pt-pots" role="group" aria-label="Paints">${brushes.map((b, c) => `<button type="button" class="pt-pot${c === brush ? ' on' : ''}" data-brush="${c}" data-k="b${c}" aria-pressed="${c === brush}" ${table.locked ? 'disabled' : ''} style="--c:${hex(c)}">
      <i aria-hidden="true"></i><span>${esc(b.label)}</span></button>`).join('')}${spec.mode === 'answer' ? '' : `<button type="button" class="pt-pot rub${brush === -1 ? ' on' : ''}" data-brush="-1" data-k="b-1" aria-pressed="${brush === -1}" ${table.locked ? 'disabled' : ''}><i aria-hidden="true"></i><span>rub out</span></button>`}</div>`;
    let board;
    if (spec.mode === 'answer') {
      const art = PICTURES[spec.picture];
      board = `<svg class="pt-picture" viewBox="0 0 100 92"><g stroke="#10222c" stroke-width="1.5" stroke-linejoin="round">${art.extra}${art.regions.map((region, i) =>
        `<g class="pt-region" data-cell="${i}" data-k="c${i}" role="button" tabindex="${table.locked ? -1 : 0}" aria-label="${esc(spec.regions[i][0]).replace(/[[\]]/g, '')}${cells[i] === undefined ? '' : ', painted ' + brushes[cells[i]].colour}">
          <path d="${region.d}" fill="${cells[i] === undefined ? '#fffdf5' : hex(cells[i])}"/>
          <text x="${region.at[0].toFixed(1)}" y="${(region.at[1] + 2).toFixed(1)}" text-anchor="middle" stroke="none">${marked(spec.regions[i][0]).replace(/<u>(.*?)<\/u>/g, '<tspan class="pt-digit">$1</tspan>')}</text></g>`).join('')}</g></svg>`;
    } else {
      board = `<div class="pt-grid" style="--cols:${spec.cols};--rows:${cellCount(spec) / spec.cols}">${range(cellCount(spec), i => {
        const fixed = spec.mode === 'mirror' && i % spec.cols < half(spec);
        const value = fixed ? (given(spec, i) === '.' ? undefined : Number(given(spec, i))) : cells[i];
        const look = value === undefined ? '' : `style="--c:${hex(value)}"`;
        return fixed ? `<span class="pt-cell fixed${value === undefined ? '' : ' full'}" ${look}></span>`
          : `<button type="button" class="pt-cell${value === undefined ? '' : ' full'}" data-cell="${i}" data-k="c${i}" ${look} ${table.locked ? 'disabled' : ''} aria-label="Row ${Math.floor(i / spec.cols) + 1}, square ${i % spec.cols + 1}${value === undefined ? ', empty' : ', ' + brushes[value].colour}"></button>`;
      }).join('')}${spec.mode === 'mirror' ? '<i class="pt-mirror" aria-hidden="true"></i>' : ''}</div>`;
    }
    root.innerHTML = `<div class="pt-board">${board}</div>${pots}`;
  }
  let brushing = false, lastCell = null;
  function dab(i, fresh) {
    const { cells, brush } = table.state;
    if (table.done || cells[i] === (brush === -1 ? undefined : brush)) {
      // Tapping a square that already has this colour clears it.
      if (fresh && !table.done && spec.mode !== 'answer' && brush !== -1) { const next = { ...cells }; delete next[i]; table.set({ cells: next, brush }, 'drop'); }
      return;
    }
    if (spec.mode === 'answer' && spec.regions[i][1] !== brush) {
      if (cells[i] === undefined) table.miss(spec.nope ?? `Work out ${spec.regions[i][0].replace(/[[\]]/g, '')} again. Is it ${brushes[brush].label}?`);
      return;
    }
    const next = { ...cells };
    if (brush === -1) delete next[i]; else next[i] = brush;
    table.set({ cells: next, brush }, ['count', Object.keys(next).length % 12]);
  }
  const pick = brush => { table.state.brush = brush; sfx('pick'); root.querySelectorAll('[data-brush]').forEach(b => { const on = Number(b.dataset.brush) === brush; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
  const cellAt = e => document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-cell]');
  const down = e => {
    if (table.locked) return;
    const cell = e.target.closest('[data-cell]');
    if (!cell) return;
    brushing = true;
    root.setPointerCapture?.(e.pointerId);
    lastCell = cell.dataset.cell;
    dab(Number(lastCell), true);
  };
  const move = e => {
    if (!brushing || spec.mode === 'answer') return;
    const cell = cellAt(e);
    if (!cell || !root.contains(cell) || cell.dataset.cell === lastCell) return;
    lastCell = cell.dataset.cell;
    dab(Number(lastCell), false);
  };
  const up = () => { brushing = false; };
  const click = e => {
    const pot = e.target.closest('[data-brush]');
    if (pot) { pick(Number(pot.dataset.brush)); return; }
    const cell = e.detail === 0 && e.target.closest('[data-cell]');
    if (cell) dab(Number(cell.dataset.cell), true);
  };
  const key = e => { if (['Enter', ' '].includes(e.key) && e.target.matches('g[data-cell]')) { e.preventDefault(); e.stopPropagation(); dab(Number(e.target.dataset.cell), true); } };
  for (const [type, fn] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', click], ['keydown', key]]) root.addEventListener(type, fn);
  return { paint };
}
