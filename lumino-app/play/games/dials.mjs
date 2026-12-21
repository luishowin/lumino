// Vault dials: turn the dials until every clue is true, then pull the handle.
//   digits  { dials: [{ label: 'hundreds' }, …], clues: [{ text, digit: ['tens', 4] }, …] }        clues test the whole number (kit.mjs fits())
//   values  { dials: [{ obj: 'mango', max: 10 }, …], clues: [{ show: [['mango', 2]], equals: 10, add: [2, 0] }, …] }   add: how many of each dial
import { buzz } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=107';
import { sfx } from '../../sound.mjs?v=89';
import { esc, fits, range, sum } from '../kit.mjs?v=108';

const top = dial => dial.max ?? 9, low = dial => dial.min ?? 0;
const holds = (clue, values) => clue.add ? sum(clue.add.map((n, i) => n * values[i])) === clue.equals : fits(clue, Number(values.join('')));
export function solve(spec, limit = 2) {
  const out = [], walk = values => {
    if (out.length >= limit) return;
    if (values.length === spec.dials.length) { if (spec.clues.every(clue => holds(clue, values))) out.push(values); return; }
    const dial = spec.dials[values.length];
    for (let v = low(dial); v <= top(dial); v++) walk([...values, v]);
  };
  walk([]);
  return out;
}

export const rules = {
  initial: spec => ({ values: spec.dials.map(low), tried: false }),
  check(spec, { values, tried }) {
    const right = spec.clues.filter(clue => holds(clue, values)).length, solved = tried && right === spec.clues.length;
    return { solved, progress: tried ? right / spec.clues.length : 0, message: solved ? 'Click! It opens.' : tried ? `${right} of ${spec.clues.length} clues are true.` : 'Set the dials, then pull.' };
  },
  solution: spec => ({ values: solve(spec, 1)[0] ?? spec.dials.map(low), tried: true }),
  describe: (spec, { values }) => values.join(spec.clues[0].add ? ', ' : ''),
  validate(spec, ok) { ok(solve(spec, 2).length === 1, 'the clues must leave exactly one setting'); },
};

export function mount(table) {
  const { spec, root } = table;
  const things = clue => clue.add.flatMap((n, i) => Array(Math.max(0, n)).fill(i));
  function paint() {
    const { values, tried } = table.state;
    const clue = c => c.add ? `<span class="dl-sum" aria-label="${esc(things(c).map(i => spec.dials[i].obj).join(' plus '))} equals ${c.equals}">${things(c).map(i => obj(spec.dials[i].obj) + (spec.dials[i].mark ? `<sub>${esc(spec.dials[i].mark)}</sub>` : '')).join('<b>+</b>')}<b>=</b><b>${c.equals}</b></span>` : esc(c.text);
    root.innerHTML = `<ul class="dl-clues">${spec.clues.map(c => `<li class="${tried ? (holds(c, values) ? 'ok' : 'bad') : ''}"><i aria-hidden="true"></i>${clue(c)}</li>`).join('')}</ul>
      <div class="dl-door"><div class="dl-dials">${spec.dials.map((dial, i) => {
        const v = values[i], size = top(dial) - low(dial) + 1, at = step => low(dial) + (v - low(dial) + step + size) % size, name = dial.label ?? dial.obj;
        return `<div class="dl-dial">${dial.obj ? `<span class="dl-icon" aria-hidden="true">${obj(dial.obj)}${dial.mark ? `<sub>${esc(dial.mark)}</sub>` : ''}</span>` : ''}
          <button type="button" data-turn="${i},1" data-k="u${i}" ${table.locked ? 'disabled' : ''} aria-label="${esc(name)} up">▲</button>
          <div class="dl-wheel" data-wheel="${i}" data-k="w${i}" role="spinbutton" tabindex="${table.locked ? -1 : 0}" aria-label="${esc(name)}" aria-valuenow="${v}" aria-valuemin="${low(dial)}" aria-valuemax="${top(dial)}"><span aria-hidden="true">${at(1)}</span><b>${v}</b><span aria-hidden="true">${at(-1)}</span></div>
          <button type="button" data-turn="${i},-1" data-k="d${i}" ${table.locked ? 'disabled' : ''} aria-label="${esc(name)} down">▼</button>${dial.label ? `<small>${esc(dial.label)}</small>` : ''}</div>`;
      }).join('')}</div>${table.locked ? '' : '<button type="button" class="btn banana dl-handle" data-open data-k="open">Pull the handle</button>'}</div>`;
  }
  function turn(i, step) {
    if (table.done) return;
    const dial = spec.dials[i], size = top(dial) - low(dial) + 1;
    table.set({ values: table.state.values.map((v, j) => j === i ? low(dial) + (v - low(dial) + step + size) % size : v), tried: false }, 'tap');
  }
  let spin = null;
  const down = e => { const wheel = e.target.closest('[data-wheel]'); if (!wheel || table.locked) return; spin = { i: Number(wheel.dataset.wheel), y: e.clientY }; root.setPointerCapture?.(e.pointerId); sfx('pick'); buzz(4); };
  const move = e => { if (!spin) return; const steps = Math.trunc((spin.y - e.clientY) / 22); if (steps) { spin.y -= steps * 22; turn(spin.i, Math.sign(steps)); } };
  const up = () => { spin = null; };
  const key = e => { const wheel = e.target.closest('[data-wheel]'), step = { ArrowUp: 1, ArrowDown: -1 }[e.key]; if (wheel && step) { e.preventDefault(); e.stopPropagation(); turn(Number(wheel.dataset.wheel), step); } };
  const click = e => {
    const arrow = e.target.closest('[data-turn]');
    if (arrow) { turn(...arrow.dataset.turn.split(',').map(Number)); return; }
    if (!e.target.closest('[data-open]') || table.done) return;
    const next = { ...table.state, tried: true };
    if (rules.check(spec, next).solved) { table.set(next, null); return; }
    table.state.tried = true;
    table.redraw();
    table.miss(rules.check(spec, next).message);
  };
  for (const [type, fn] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['keydown', key], ['click', click]]) root.addEventListener(type, fn);
  return { paint };
}
