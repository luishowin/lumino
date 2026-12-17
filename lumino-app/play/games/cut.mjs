// Fair cuts: cut a cake along its lines into equal pieces.
//   { rows: ['####', '####'], pieces: 2, same: 'match' }     '#' is cake; pieces must be the same size (or, with 'match', the same shape)
//   { round: 8, pieces: 4 }                                   cut a round one from the centre along its marks
import { obj } from '../../objects.mjs?v=106';
import { range } from '../kit.mjs?v=106';

const cellsOf = spec => spec.rows.flatMap((row, y) => [...row].flatMap((c, x) => c === '#' ? [[x, y]] : []));
const id = (x, y) => `${x},${y}`;
/** Every line that can be cut, between two neighbouring squares. */
export function edges(spec) {
  if (spec.round) return range(spec.round, i => ({ id: 'r' + i }));
  const cake = new Set(cellsOf(spec).map(c => id(...c)));
  return cellsOf(spec).flatMap(([x, y]) => [[1, 0, 'v'], [0, 1, 'h']].filter(([dx, dy]) => cake.has(id(x + dx, y + dy)))
    .map(([dx, dy, dir]) => ({ id: `${dir}${x},${y}`, dir, x, y, a: id(x, y), b: id(x + dx, y + dy) })));
}
/** The pieces the cuts make, as lists of squares (or numbers of eighths for a round cake). */
export function piecesOf(spec, cuts) {
  if (spec.round) {
    const at = range(spec.round).filter(i => cuts.includes('r' + i));
    return at.length < 2 ? [spec.round] : at.map((a, i) => ((at[(i + 1) % at.length] - a + spec.round) % spec.round) || spec.round);
  }
  const joined = edges(spec).filter(e => !cuts.includes(e.id)), seen = new Set(), out = [];
  for (const start of cellsOf(spec).map(c => id(...c))) {
    if (seen.has(start)) continue;
    const group = [start];
    seen.add(start);
    for (const here of group) for (const e of joined) {
      const next = e.a === here ? e.b : e.b === here ? e.a : null;
      if (next && !seen.has(next)) { seen.add(next); group.push(next); }
    }
    out.push(group);
  }
  return out;
}
const sizeOf = piece => typeof piece === 'number' ? piece : piece.length;
/** The same shape however it is turned or flipped. */
function outline(piece) {
  const points = piece.map(p => p.split(',').map(Number));
  return range(8, k => {
    const turned = points.map(([x, y]) => { let p = k & 4 ? [-x, y] : [x, y]; for (let i = 0; i < (k & 3); i++) p = [-p[1], p[0]]; return p; });
    const left = Math.min(...turned.map(p => p[0])), top = Math.min(...turned.map(p => p[1]));
    return turned.map(([x, y]) => id(x - left, y - top)).sort().join(' ');
  }).sort()[0];
}
function fair(spec, pieces) {
  if (pieces.length !== spec.pieces || new Set(pieces.map(sizeOf)).size > 1) return false;
  return spec.same !== 'match' || new Set(pieces.map(outline)).size === 1;
}
/** Cuts inside one piece do not separate anything, so they are left out when two answers are compared. */
function tidy(spec, cuts) {
  if (spec.round) return [...cuts].sort();
  const owner = new Map(piecesOf(spec, cuts).flatMap((group, i) => group.map(c => [c, i])));
  return edges(spec).filter(e => owner.get(e.a) !== owner.get(e.b)).map(e => e.id).sort();
}

/** Fair ways to cut the cake, up to `limit`. Straight, simple pieces come first. */
export function solve(spec, limit = 1) {
  if (spec.round) {
    const gap = spec.round / spec.pieces;
    return range(gap, shift => range(spec.pieces, i => 'r' + (shift + i * gap))).slice(0, limit);
  }
  const all = cellsOf(spec).map(c => id(...c)), size = all.length / spec.pieces, out = [], cake = new Set(all);
  if (!Number.isInteger(size)) return out;
  const around = c => { const [x, y] = c.split(',').map(Number); return [id(x + 1, y), id(x, y + 1), id(x - 1, y), id(x, y - 1)].filter(n => cake.has(n)); };
  let steps = 0;
  const split = (free, done) => {
    if (out.length >= limit || steps > 400000) return;
    if (!free.length) { if (fair(spec, done)) out.push(done); return; }
    const grow = (piece, options, banned) => {
      if (out.length >= limit || ++steps > 400000) return;
      if (piece.length === size) {
        if (spec.same === 'match' && done.length && outline(piece) !== outline(done[0])) return;
        split(free.filter(c => !piece.includes(c)), [...done, piece]);
        return;
      }
      const skipped = new Set(banned);
      for (const next of options) {
        if (skipped.has(next)) continue;
        skipped.add(next);
        grow([...piece, next], [...options.filter(o => !skipped.has(o)), ...around(next).filter(n => free.includes(n) && !piece.includes(n) && !skipped.has(n) && !options.includes(n))], skipped);
      }
    };
    grow([free[0]], around(free[0]).filter(n => free.includes(n)), new Set([free[0]]));
  };
  split(all, []);
  return out.map(groups => {
    const owner = new Map(groups.flatMap((group, i) => group.map(c => [c, i])));
    return edges(spec).filter(e => owner.get(e.a) !== owner.get(e.b)).map(e => e.id);
  });
}

export const rules = {
  initial: () => ({ cuts: [] }),
  check(spec, { cuts }) {
    const pieces = piecesOf(spec, cuts), solved = fair(spec, pieces), whole = pieces.length === 1;
    const sizes = new Set(pieces.map(sizeOf));
    return { solved, progress: Math.min(1, (pieces.length - 1) / (spec.pieces - 1)), message: solved ? `${pieces.length} equal pieces!` : whole ? (cuts.length ? 'Keep cutting until a piece comes away.' : 'Tap or slide along the lines to cut.')
      : pieces.length !== spec.pieces ? `${pieces.length} pieces. You need ${spec.pieces}.` : sizes.size > 1 ? `${pieces.length} pieces, but not the same size.` : 'Same size, but not the same shape.' };
  },
  solution: spec => ({ cuts: solve(spec, 1)[0] ?? [] }),
  solutions: (spec, limit) => solve(spec, limit).map(cuts => ({ cuts })),
  key: (spec, { cuts }) => tidy(spec, cuts).join(' '),
  describe: (spec, { cuts }) => piecesOf(spec, cuts).map(sizeOf).join(' + '),
  validate(spec, ok) {
    ok(spec.round ? spec.round % spec.pieces === 0 : new Set(spec.rows.map(r => r.length)).size === 1, 'cake shape');
    ok(solve(spec, spec.ways ?? 1).length >= (spec.ways ?? 1), 'not enough fair ways to cut');
  },
};

const TINTS = ['#FFD9E6', '#CFF3DF', '#FFF0B8', '#D3E9FF', '#E9DBFF', '#FFE0C7', '#D6F5F2', '#F6D8D8'];
export function mount(table) {
  const { spec, root } = table, all = edges(spec);
  root.dataset.look = spec.round ? 'round' : 'grid';
  const cols = spec.rows?.[0].length, rows = spec.rows?.length;
  function paint() {
    const { cuts } = table.state, pieces = piecesOf(spec, cuts);
    const cutButton = (e, name, style) => `<button type="button" class="ct-edge ${e.dir ?? 'r'}${cuts.includes(e.id) ? ' on' : ''}" data-edge="${e.id}" data-k="${e.id}" aria-pressed="${cuts.includes(e.id)}" ${table.locked ? 'disabled' : ''} aria-label="${name}" style="${style}"></button>`;
    if (spec.round) {
      const turn = 360 / spec.round;
      root.innerHTML = `<div class="ct-round" style="--gap:${(80 * Math.tan(Math.PI / spec.round)).toFixed(1)}%">${obj(spec.look ?? 'chapati')}${all.map((e, i) => cutButton(e, `Cut ${i + 1} of ${spec.round}`, `--a:${i * turn}deg`)).join('')}</div>`;
      return;
    }
    const owner = new Map(pieces.flatMap((group, i) => group.map(c => [c, i])));
    root.innerHTML = `<div class="ct-cake${pieces.length > 1 ? ' parted' : ''}" style="--cols:${cols};--rows:${rows}">${spec.rows.flatMap((row, y) => [...row].map((c, x) => c === '#'
      ? `<i class="ct-cell" style="grid-area:${y + 1}/${x + 1};--c:${pieces.length > 1 ? TINTS[owner.get(id(x, y)) % TINTS.length] : '#FFC6DA'}"></i>` : '')).join('')}
      ${all.map(e => cutButton(e, `Cut ${e.dir === 'v' ? 'right of' : 'below'} row ${e.y + 1}, square ${e.x + 1}`, `--x:${e.x};--y:${e.y}`)).join('')}</div>`;
  }
  let slide = null;
  // Any touch finds the nearest line, so fingers need not hit it exactly.
  const edgeAt = e => {
    const plate = root.querySelector('.ct-round')?.getBoundingClientRect();
    if (plate) {
      const x = e.clientX - plate.left - plate.width / 2, y = e.clientY - plate.top - plate.height / 2, far = Math.hypot(x, y) / plate.width;
      const slice = Math.round(Math.atan2(x, -y) / (2 * Math.PI) * spec.round);
      return far > .08 && far < .56 ? root.querySelector(`[data-edge="r${(slice + spec.round) % spec.round}"]`) : null;
    }
    const cake = root.querySelector('.ct-cake');
    if (!cake) return document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-edge]');
    const distance = el => { const r = el.getBoundingClientRect(); return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); };
    const [best] = [...cake.querySelectorAll('[data-edge]')].map(el => [distance(el), el]).sort((a, b) => a[0] - b[0]);
    return best && best[0] < cake.getBoundingClientRect().width / cols * .6 ? best[1] : null;
  };
  function toggle(edge, on) {
    const { cuts } = table.state, has = cuts.includes(edge);
    if (table.done || has === on) return;
    table.set({ ...table.state, cuts: on ? [...cuts, edge] : cuts.filter(c => c !== edge) }, on ? 'snap' : 'drop');
  }
  const down = e => {
    const edge = edgeAt(e);
    if (!edge || table.locked) return;
    // Sliding keeps doing what the first touch did: cutting, or mending.
    slide = { on: !table.state.cuts.includes(edge.dataset.edge) };
    root.setPointerCapture?.(e.pointerId);
    toggle(edge.dataset.edge, slide.on);
  };
  const move = e => { if (!slide) return; const edge = edgeAt(e); if (edge && root.contains(edge)) toggle(edge.dataset.edge, slide.on); };
  const up = () => { slide = null; };
  const click = e => { const edge = e.detail === 0 && e.target.closest('[data-edge]'); if (edge) toggle(edge.dataset.edge, !table.state.cuts.includes(edge.dataset.edge)); };
  for (const [type, fn] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', click]]) root.addEventListener(type, fn);
  return { paint };
}
