// Dominoes: each end must be worth the same as the end it touches. The tiles are listed in their right order.
//   { tiles: [['Start', '45 − 20'], ['25', '60 − 30'], …] }
//   Word chains say how ends belong together: { ask: 'Which store is', tiles: [['Start', 'A stretched band'], ['elastic', …], …] }
import { dragArea } from '../../playground/core.mjs?v=106';
import { esc, face, faceLabel, range, shuffle } from '../kit.mjs?v=108';

export const rules = {
  initial: () => ({ row: [0] }),
  check(spec, { row }) {
    const left = spec.tiles.length - row.length, next = spec.tiles[row.at(-1)][1];
    return { solved: !left, progress: (row.length - 1) / (spec.tiles.length - 1), message: left ? `${spec.ask ?? 'What is worth the same as'} ${faceLabel(next).replaceAll(' ', '\u00a0')}?` : 'The whole chain fits!' };
  },
  solution: spec => ({ row: range(spec.tiles.length) }),
  describe: (spec, { row }) => row.map(i => spec.tiles[i].map(faceLabel).join(' | ')).join(', '),
  validate(spec, ok) {
    const starts = spec.tiles.slice(1).map(t => faceLabel(t[0]));
    ok(spec.tiles.length >= 4 && spec.tiles.every(t => t.length === 2) && new Set(starts).size === starts.length, 'each domino must start differently');
  },
};

export function mount(table) {
  const { spec, root } = table, order = shuffle(range(spec.tiles.length).slice(1), JSON.stringify(spec.tiles));
  let nope = null;
  const tile = (i, placed) => `<button type="button" class="ch-tile${nope === i ? ' nope' : ''}${placed ? ' placed' : ''}" ${placed || table.locked ? 'disabled' : `data-token="${i}"`} data-k="t${i}" aria-label="${esc(spec.tiles[i].map(faceLabel).join(', then '))}">
    <span>${face(spec.tiles[i][0])}</span><span>${face(spec.tiles[i][1])}</span></button>`;
  function paint() {
    const { row } = table.state;
    root.innerHTML = `<div class="ch-row drop-zone" data-zone="row" role="group" aria-label="Domino chain">${row.map(i => tile(i, true)).join('')}${row.length < spec.tiles.length ? '<span class="ch-gap" aria-hidden="true">?</span>' : ''}</div>
      ${table.locked ? '' : `<div class="gm-tray drop-zone" data-zone="tray" aria-label="Dominoes">${order.filter(i => !row.includes(i)).map(i => tile(i, false)).join('') || '<span class="pl-empty">All used!</span>'}</div>`}`;
    nope = null;
  }
  function lay(i) {
    const { row } = table.state;
    if (i === row.length) { table.set({ row: [...row, i] }, ['count', row.length]); return; }
    nope = i;
    table.redraw();
    table.miss(spec.ask ? `${faceLabel(spec.tiles[i][0])} doesn’t go with ${faceLabel(spec.tiles[row.at(-1)][1])}.` : `${faceLabel(spec.tiles[i][0])} isn’t worth the same as ${faceLabel(spec.tiles[row.at(-1)][1])}.`);
  }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop: (item, zone) => { if (zone?.dataset.zone === 'row') lay(Number(item.dataset.token)); },
    onPick: item => { if (item) lay(Number(item.dataset.token)); },
  });
  return { paint, destroy: stop };
}
