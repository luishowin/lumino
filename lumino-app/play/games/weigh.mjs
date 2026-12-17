// Weigh-in: put a mystery thing on one pan and weights on the other, then say what it weighs.
//   { unknowns: [{ obj: 'melon', name: 'melon', is: 7 }], weights: [1, 2, 5, 10], max: 20, unit: 'kg' }
import { dragArea } from '../../playground/core.mjs?v=106';
import { obj } from '../../objects.mjs?v=106';
import { sfx } from '../../sound.mjs?v=89';
import { esc, sum } from '../kit.mjs?v=106';

const things = spec => [...spec.unknowns.map(u => ({ ...u, weight: u.is, unknown: true })), ...spec.weights.map(w => ({ weight: w, name: String(w) }))];
const load = (spec, ids) => sum(ids.map(i => things(spec)[i].weight));

export const rules = {
  initial: spec => ({ left: [], right: [], said: spec.unknowns.map(() => 0), tried: false }),
  check(spec, { left, right, said, tried }) {
    const solved = tried && said.every((n, i) => n === spec.unknowns[i].is), l = load(spec, left), r = load(spec, right);
    return { solved, progress: left.length + right.length ? .6 : 0, message: solved ? 'Spot on!' : !left.length && !right.length ? 'Put something on each pan.' : l === r ? 'Level! Both sides weigh the same.' : `The ${l > r ? 'left' : 'right'} side is heavier.` };
  },
  solution: spec => ({ left: [], right: [], said: spec.unknowns.map(u => u.is), tried: true }),
  describe: (spec, { said }) => spec.unknowns.map((u, i) => `${u.name} ${said[i]}`).join(', '),
  validate(spec, ok) {
    // Each mystery weight must balance against some of the weights (and the other mysteries).
    const totals = list => list.reduce((set, w) => new Set([...set].flatMap(t => [t, t + w, t - w])), new Set([0]));
    ok(spec.unknowns.every((u, i) => totals([...spec.weights, ...spec.unknowns.filter((_, j) => j < i).map(o => o.is)]).has(u.is)), 'a mystery weight cannot be balanced');
    ok(spec.unknowns.every(u => u.is <= (spec.max ?? 20)), 'weigh answer range');
  },
};

export function mount(table) {
  const { spec, root } = table, all = things(spec), max = spec.max ?? 20;
  let picked = null, fresh = null;
  const item = i => `<button type="button" class="wg-item${all[i].unknown ? ' unknown' : ''}${picked === i ? ' picked' : ''}${fresh === i ? ' fresh' : ''}" data-token="${i}" data-k="i${i}" ${table.locked ? 'disabled' : ''} aria-label="${all[i].unknown ? esc(all[i].name) : `${all[i].weight} ${spec.unit ?? 'kg'} weight`}" style="--s:${all[i].unknown ? 1 : Math.min(1, .62 + all[i].weight * .035)}">
    ${all[i].unknown ? `${obj(all[i].obj)}${all[i].mark ? `<b>${esc(all[i].mark)}</b>` : ''}` : `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M16 12a6 6 0 1 1 12 0l7 4 5 24H4l5-24z" fill="#5C6F7E" stroke="#10222c" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 19l-4 18" stroke="#A9BAC6" stroke-width="2.6" stroke-linecap="round"/></svg><b>${all[i].weight}</b>`}</button>`;
  function paint() {
    const { left, right, said } = table.state, tip = load(spec, right) - load(spec, left);
    const pan = (side, ids) => `<div class="wg-pan ${side} drop-zone" data-zone="${side}" data-k="z${side}" role="button" tabindex="${table.locked ? -1 : 0}" aria-label="${side} pan"><div class="wg-pile">${ids.map(item).join('')}</div><i></i></div>`;
    root.innerHTML = `<div class="wg-scale${left.length + right.length && !tip ? ' level' : ''}" style="--tip:${Math.sign(tip) * Math.min(1, .35 + Math.abs(tip) / 12)}"><div class="wg-beam" aria-hidden="true"></div>${pan('left', left)}${pan('right', right)}<div class="wg-post" aria-hidden="true"></div></div>
      ${table.locked ? '' : `<div class="gm-tray drop-zone" data-zone="tray" aria-label="Things to weigh">${all.map((_, i) => left.includes(i) || right.includes(i) ? '' : item(i)).join('') || '<span class="pl-empty">All used!</span>'}</div>`}
      <div class="wg-answers">${spec.unknowns.map((u, i) => `<div class="wg-answer"><span aria-hidden="true">${obj(u.obj)}${u.mark ? `<b>${esc(u.mark)}</b>` : ''}</span>=
        <button type="button" data-less="${i}" data-k="less${i}" ${table.locked || said[i] <= 0 ? 'disabled' : ''} aria-label="Less">−</button><output aria-label="${esc(u.name)} weighs">${said[i]}</output>
        <button type="button" data-more="${i}" data-k="more${i}" ${table.locked || said[i] >= max ? 'disabled' : ''} aria-label="More">+</button></div>`).join('')}
        ${table.locked ? '' : `<button type="button" class="btn banana" data-say data-k="say" ${said.every(Boolean) ? '' : 'disabled'}>Check</button>`}</div>`;
    fresh = null;
  }
  function moveItem(i, to) {
    const { left, right } = table.state;
    picked = null;
    fresh = i;
    const next = { left: left.filter(x => x !== i), right: right.filter(x => x !== i) };
    if (to !== 'tray') next[to] = [...next[to], i];
    table.set({ ...table.state, ...next, tried: false }, to === 'tray' ? 'drop' : 'snap');
  }
  const stop = table.locked ? () => {} : dragArea(root, {
    itemSelector: '[data-token]', zoneSelector: '[data-zone]',
    onDrop: (el, zone) => moveItem(Number(el.dataset.token), zone?.dataset.zone ?? 'tray'),
    onPick(el, zone) {
      if (el) { const i = Number(el.dataset.token); picked = picked === i ? null : i; if (picked !== null) sfx('pick'); paint(); if (picked !== null) table.say('Now tap a pan.'); return; }
      if (zone && picked !== null) moveItem(picked, zone.dataset.zone);
    },
  });
  const click = e => {
    const less = e.target.closest('[data-less]'), more = e.target.closest('[data-more]');
    if (less || more) { const i = Number((less ?? more).dataset[less ? 'less' : 'more']); table.set({ ...table.state, tried: false, said: table.state.said.map((n, j) => j === i ? n + (more ? 1 : -1) : n) }, 'tap'); return; }
    if (!e.target.closest('[data-say]')) return;
    const next = { ...table.state, tried: true };
    if (rules.check(spec, next).solved) table.set(next, null);
    else table.miss(spec.unknowns.length > 1 ? 'Not quite. Weigh them again, one at a time.' : 'Not quite. Can you make the pans level?');
  };
  const key = e => { if (['Enter', ' '].includes(e.key) && e.target.matches('[data-zone]') && picked !== null) { e.preventDefault(); e.stopPropagation(); moveItem(picked, e.target.dataset.zone); } };
  root.addEventListener('click', click);
  root.addEventListener('keydown', key);
  return { paint, destroy: stop, reset() { picked = null; } };
}
