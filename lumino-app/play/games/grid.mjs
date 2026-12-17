// Number grids: drag tiles into the empty cells so that every rule holds.
//   pyramid   { look: 'pyramid', rows: [[null], [30, null], [10, null, 40]], tiles: […] }     a block is the sum of the two under it
//   triangle  { look: 'triangle', total: 9, given: { 0: 1 }, tiles: […] }                       each side adds to the total
//   signs     { look: 'signs', rows: [[345, '<', null, '<', 610], …], tiles: […] }              every < > = must be true
//   digits    { look: 'digits', rows: [{ label: 'Biggest', answer: 753 }, …], tiles: [3, 5, 7, …] }
//   cross     { look: 'cross', entries: [{ at: [0, 0], dir: 'across', answer: '508', clue: '…' }, …], extra: [1] }
//   sudoku    { look: 'sudoku', rows: [[1, null, …] × 4], symbols: ['mango', …] }
//   mobile    { look: 'mobile', mobile: [[null, 6], [4, null]], tiles: […] }                    every arm must hang level
import { dragArea } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=106';
import { sfx } from '../../sound.mjs?v=89';
import { esc, piece, put, range, shuffle, sum } from '../kit.mjs?v=106';

/** Turn any look into cells (a value, or null for a blank) and lines (the rules between them). */
export function compile(spec) {
  const cells = [], lines = [];
  const add = value => cells.push(value) - 1;
  if (spec.look === 'pyramid') {
    const ids = spec.rows.map(row => row.map(add));
    ids.slice(0, -1).forEach((row, r) => row.forEach((id, c) => lines.push({ type: 'sum', cells: [ids[r + 1][c], ids[r + 1][c + 1]], to: id })));
    return { cells, lines, ids };
  }
  if (spec.look === 'triangle') {
    range(6, i => add(spec.given?.[i] ?? null));
    for (const side of [[0, 1, 3], [0, 2, 5], [3, 4, 5]]) lines.push({ type: 'total', cells: side, value: spec.total });
    return { cells, lines };
  }
  if (spec.look === 'signs') {
    const ids = spec.rows.map(row => row.map(item => ['<', '>', '='].includes(item) ? item : add(item)));
    ids.forEach(row => row.forEach((item, i) => { if (typeof item === 'string') lines.push({ type: item, cells: [row[i - 1], row[i + 1]] }); }));
    return { cells, lines, ids };
  }
  if (spec.look === 'digits') {
    const ids = spec.rows.map(row => [...String(row.answer)].map(() => add(null)));
    ids.forEach((row, r) => lines.push({ type: 'reads', cells: row, value: spec.rows[r].answer }));
    return { cells, lines, ids };
  }
  if (spec.look === 'cross') {
    const at = new Map();
    for (const entry of spec.entries) {
      const ids = [...entry.answer].map((_, i) => {
        const [r, c] = entry.dir === 'across' ? [entry.at[0], entry.at[1] + i] : [entry.at[0] + i, entry.at[1]];
        if (!at.has(`${r},${c}`)) at.set(`${r},${c}`, add(null));
        return at.get(`${r},${c}`);
      });
      lines.push({ type: 'reads', cells: ids, value: Number(entry.answer) });
    }
    return { cells, lines, at };
  }
  if (spec.look === 'sudoku') {
    spec.rows.flat().forEach(add);
    for (let i = 0; i < 4; i++) {
      lines.push({ type: 'all', cells: range(4, c => i * 4 + c) }, { type: 'all', cells: range(4, r => r * 4 + i) },
        { type: 'all', cells: range(4, k => Math.floor(i / 2) * 8 + i % 2 * 2 + Math.floor(k / 2) * 4 + k % 2) });
    }
    return { cells, lines };
  }
  // mobile: an arm is [left, right]; each side is a number, a blank or another arm.
  const arm = node => {
    if (!Array.isArray(node)) { const id = add(node); return { id, leaves: [id] }; }
    const [left, right] = node.map(arm);
    const line = lines.push({ type: 'level', left: left.leaves, right: right.leaves, cells: [...left.leaves, ...right.leaves] }) - 1;
    return { left, right, line, leaves: [...left.leaves, ...right.leaves] };
  };
  const tree = arm(spec.mobile);
  return { cells, lines, tree };
}
export const tilesOf = spec => spec.look === 'cross' && !spec.tiles ? shuffle([...crossDigits(spec), ...(spec.extra ?? [])], JSON.stringify(spec.entries))
  : spec.look === 'sudoku' && !spec.tiles ? range(4).flatMap(v => Array(4 - spec.rows.flat().filter(x => x === v + 1).length).fill(v + 1)) : spec.tiles;
function crossDigits(spec) {
  const { cells, lines } = compile(spec), values = Array(cells.length);
  for (const line of lines) line.cells.forEach((id, i) => { values[id] = Number(String(line.value).padStart(line.cells.length, '0')[i]); });
  return values;
}

/** true, false, or null while a cell is still empty. */
function holds(line, v) {
  if (line.cells.some(id => v[id] == null) || (line.to !== undefined && v[line.to] == null)) return null;
  const n = line.cells.map(id => v[id]);
  switch (line.type) {
    case 'sum': return sum(n) === v[line.to];
    case 'total': return sum(n) === line.value;
    case '<': return n[0] < n[1];
    case '>': return n[0] > n[1];
    case '=': return n[0] === n[1];
    case 'reads': return Number(n.join('')) === line.value;
    case 'all': return new Set(n).size === n.length;
    case 'level': return sum(line.left.map(id => v[id])) === sum(line.right.map(id => v[id]));
  }
  return false;
}
const valuesOf = (spec, { cells }, zones) => { const tiles = tilesOf(spec); return cells.map((v, id) => v ?? tiles[zones['c' + id]?.[0]] ?? null); };

/** Every way to fill the blanks, up to `limit`, as lists of cell values. */
export function solve(spec, limit = 2) {
  const plan = compile(spec), tiles = [...tilesOf(spec)], v = [...plan.cells];
  const blanks = v.flatMap((value, id) => value === null ? [id] : []), out = [];
  const pool = new Map();
  for (const t of tiles) pool.set(t, (pool.get(t) ?? 0) + 1);
  const fill = at => {
    if (out.length >= limit) return;
    if (at === blanks.length) { if (plan.lines.every(line => holds(line, v))) out.push([...v]); return; }
    for (const [value, left] of pool) {
      if (!left) continue;
      v[blanks[at]] = value;
      pool.set(value, left - 1);
      if (plan.lines.every(line => !(line.cells.includes(blanks[at]) || line.to === blanks[at]) || holds(line, v) !== false)) fill(at + 1);
      pool.set(value, left);
      v[blanks[at]] = null;
    }
  };
  fill(0);
  return out;
}

export const rules = {
  initial: spec => ({ zones: Object.fromEntries(compile(spec).cells.flatMap((v, id) => v === null ? [['c' + id, []]] : [])) }),
  check(spec, { zones }) {
    const plan = compile(spec), v = valuesOf(spec, plan, zones);
    const results = plan.lines.map(line => holds(line, v)), empty = Object.values(zones).filter(z => !z.length).length;
    const wrong = results.filter(r => r === false).length, solved = !empty && !wrong;
    return { solved, progress: 1 - empty / Object.keys(zones).length, lines: results,
      message: solved ? 'Every rule works!' : wrong ? (spec.look === 'mobile' ? 'An arm is tipping. Which side is heavier?' : `${wrong === 1 ? 'One part' : wrong + ' parts'} in red can’t be right yet.`) : `${empty} to fill.` };
  },
  solution(spec) {
    const [found] = solve(spec, 1), tiles = tilesOf(spec), used = new Set(), state = rules.initial(spec);
    if (!found) return state;
    for (const zone of Object.keys(state.zones)) {
      const t = tiles.findIndex((value, i) => !used.has(i) && value === found[Number(zone.slice(1))]);
      used.add(t);
      state.zones[zone] = [t];
    }
    return state;
  },
  solutions: (spec, limit) => solve(spec, limit),
  describe(spec, { zones }) { const tiles = tilesOf(spec); return Object.values(zones).map(([t]) => tiles[t] ?? '_').join(', '); },
  validate(spec, ok) {
    const found = solve(spec, 2);
    ok(found.length >= 1, 'grid has no answer');
    ok(spec.many || found.length === 1, 'grid has more than one answer');
    ok(tilesOf(spec).length >= Object.keys(rules.initial(spec).zones).length, 'grid tiles');
  },
};

export function mount(table) {
  const { spec, root } = table, plan = compile(spec), tiles = tilesOf(spec);
  let picked = null, fresh = null;
  root.dataset.look = spec.look;
  const show = value => spec.symbols ? obj(spec.symbols[value - 1]) : `<b>${esc(value)}</b>`;
  const words = value => spec.symbols ? spec.symbols[value - 1] : value;
  function paint() {
    const { zones } = table.state, { lines } = rules.check(spec, table.state);
    const bad = new Set(plan.lines.flatMap((line, i) => lines[i] === false ? [...line.cells, ...(line.to === undefined ? [] : [line.to])] : []));
    const good = new Set(plan.lines.flatMap((line, i) => lines[i] ? line.cells : []));
    const cell = (id, extra = '') => {
      const [token] = zones['c' + id] ?? [], fixed = plan.cells[id] !== null;
      const tone = bad.has(id) && spec.look !== 'mobile' ? ' bad' : good.has(id) ? ' good' : '';
      return `<span class="gr-cell${fixed ? ' fixed' : ''}${tone}${fixed ? '' : ' drop-zone'}" ${fixed ? '' : `data-zone="c${id}" data-k="z${id}" role="button" tabindex="${table.locked ? -1 : 0}" aria-label="Empty cell"`} ${extra}>${
        fixed ? show(plan.cells[id]) : token === undefined ? '' : piece(token, words(tiles[token]), show(tiles[token]), { cls: fresh === token ? 'fresh' : '', locked: table.locked, picked: picked === token })}</span>`;
    };
    root.innerHTML = `<div class="gr-board">${draw(cell, lines)}</div>${table.locked ? '' : `<div class="gm-tray drop-zone" data-zone="tray" aria-label="Tiles">${
      tiles.map((value, i) => Object.values(zones).some(z => z.includes(i)) ? '' : piece(i, words(value), show(value), { picked: picked === i })).join('') || '<span class="pl-empty">All used!</span>'}</div>`}`;
    fresh = null;
  }
  function draw(cell, lines) {
    if (spec.look === 'pyramid') return plan.ids.map(row => `<div class="gr-row">${row.map(id => cell(id)).join('')}</div>`).join('');
    if (spec.look === 'triangle') {
      const at = [[50, 11], [29, 49], [71, 49], [9, 87], [50, 87], [91, 87]];
      return `<div class="gr-triangle"><svg viewBox="0 0 100 98" aria-hidden="true"><path d="M50 11L9 87H91Z"/></svg>${at.map(([x, y], id) => cell(id, `style="left:${x}%;top:${y / .98}%"`)).join('')}<b class="gr-total">${spec.total}</b></div>`;
    }
    if (spec.look === 'signs') return plan.ids.map(row => `<div class="gr-row">${row.map(item => typeof item === 'string' ? `<i class="gr-sign">${esc(item)}</i>` : cell(item)).join('')}</div>`).join('');
    if (spec.look === 'digits') return plan.ids.map((row, r) => `<div class="gr-row digits"><small>${esc(spec.rows[r].label)}</small><span>${row.map(id => cell(id)).join('')}</span></div>`).join('');
    if (spec.look === 'sudoku') return `<div class="gr-sudoku">${plan.cells.map((_, id) => cell(id)).join('')}</div>`;
    if (spec.look === 'cross') {
      const spots = [...plan.at].map(([key, id]) => [...key.split(',').map(Number), id]);
      const cols = Math.max(...spots.map(s => s[1])) + 1, numbers = new Map();
      for (const e of spec.entries) if (!numbers.has(String(e.at))) numbers.set(String(e.at), numbers.size + 1);
      return `<div class="gr-cross" style="--cols:${cols}">${spots.map(([r, c, id]) => cell(id, `style="grid-area:${r + 1}/${c + 1}" ${numbers.has(`${r},${c}`) ? `data-n="${numbers.get(`${r},${c}`)}"` : ''}`)).join('')}</div>
        <ul class="gr-clues">${spec.entries.map((e, i) => `<li class="${lines[i] ? 'ok' : ''}"><b>${numbers.get(String(e.at))} ${e.dir}</b> ${esc(e.clue)}</li>`).join('')}</ul>`;
    }
    const v = valuesOf(spec, plan, table.state.zones);
    const branch = node => {
      if (node.id !== undefined) return `<div class="mb-leaf"><i></i>${cell(node.id)}</div>`;
      const weight = side => sum(side.leaves.map(id => v[id] ?? 0)), tip = Math.sign(weight(node.right) - weight(node.left));
      return `<div class="mb-arm${lines[node.line] ? ' level' : ''}" style="--tip:${tip}"><div class="mb-beam"></div><div class="mb-side">${branch(node.left)}</div><div class="mb-side">${branch(node.right)}</div></div>`;
    };
    return `<div class="mb-root">${branch(plan.tree)}</div>`;
  }
  function drop(token, zone) {
    picked = null;
    fresh = zone === 'tray' ? null : token;
    const before = rules.check(spec, table.state).lines.filter(r => r === false).length;
    const next = { zones: put(table.state.zones, token, zone) };
    const after = rules.check(spec, next).lines.filter(r => r === false).length;
    table.set(next, zone === 'tray' ? 'drop' : after > before ? 'drop' : 'snap');
  }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop: (item, zone) => drop(Number(item.dataset.token), zone?.dataset.zone ?? 'tray'),
    onPick(item, zone) {
      if (item) { const id = Number(item.dataset.token); picked = picked === id ? null : id; if (picked !== null) sfx('pick'); paint(); if (picked !== null) table.say('Now tap where it goes.'); return; }
      if (zone && picked !== null) drop(picked, zone.dataset.zone);
    },
  });
  const key = e => { if (['Enter', ' '].includes(e.key) && e.target.matches('[data-zone]') && picked !== null) { e.preventDefault(); e.stopPropagation(); drop(picked, e.target.dataset.zone); } };
  root.addEventListener('keydown', key);
  return { paint, destroy: stop, reset() { picked = null; } };
}
