// Join the dots: tap (or slide through) the dots in counting order and a picture appears.
//   { picture: 'boat', labels: [14, 24, 34, …], decoys: [[x, y, label], …] }
import { sfx } from '../../sound.mjs?v=89';
import { esc, range } from '../kit.mjs?v=108';

const star = range(10, i => { const a = i / 10 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 16 : 37; return [50 + r * 1.05 * Math.cos(a), 42 + r * Math.sin(a)]; });
// Outlines in a 100 × 80 box, with the extra strokes that appear when the picture is finished.
export const PICTURES = {
  boat: { points: [[8, 54], [40, 54], [40, 8], [80, 38], [60, 54], [92, 54], [78, 70], [50, 70], [22, 70]], fill: '#FF7A5C', detail: '<path d="M40 8L80 38L60 54H40Z" fill="#FFF8E6" stroke="#10222c" stroke-width="2.2"/><path d="M4 74q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0" stroke="#3BB4FF" fill="none" stroke-width="3"/>' },
  rocket: { points: [[50, 5], [62, 21], [62, 45], [77, 62], [62, 59], [58, 70], [42, 70], [38, 59], [23, 62], [38, 45], [38, 21]], fill: '#E3ECF2', detail: '<circle cx="50" cy="30" r="7" fill="#3BB4FF" stroke="#10222c" stroke-width="2"/><path d="M44 72l6 8 6-8z" fill="#FFB020"/>' },
  fish: { points: [[8, 40], [24, 24], [44, 14], [61, 20], [75, 31], [93, 16], [89, 40], [93, 64], [75, 49], [61, 60], [44, 66], [24, 56]], fill: '#FFB020', detail: '<circle cx="26" cy="36" r="3.4" fill="#10222c"/><path d="M42 24q8 16 0 32" stroke="#fff" fill="none" stroke-width="3"/><path d="M56 26q7 14 0 28" stroke="#fff" fill="none" stroke-width="3"/>' },
  crown: { points: [[14, 66], [9, 22], [29, 43], [50, 11], [71, 43], [91, 22], [86, 66]], fill: '#FFC928', detail: '<g fill="#E8399E" stroke="#10222c" stroke-width="1.5"><circle cx="50" cy="52" r="5"/><circle cx="30" cy="55" r="3.5"/><circle cx="70" cy="55" r="3.5"/></g>' },
  star: { points: star, fill: '#FFE135', detail: '<circle cx="43" cy="40" r="2.5" fill="#10222c"/><circle cx="57" cy="40" r="2.5" fill="#10222c"/><path d="M42 48q8 7 16 0" stroke="#10222c" fill="none" stroke-width="2.5"/>' },
};

export const rules = {
  initial: () => ({ n: 0 }),
  check: (spec, { n }) => ({ solved: n >= spec.labels.length, progress: n / spec.labels.length,
    message: n >= spec.labels.length ? `It’s a ${spec.picture}!` : n ? `${spec.labels[n - 1]}… what comes next?` : 'Which dot comes first?' }),
  solution: spec => ({ n: spec.labels.length }),
  describe: (spec, { n }) => spec.labels.slice(0, n).join(', '),
  validate(spec, ok) {
    ok(PICTURES[spec.picture]?.points.length === spec.labels.length, 'one label for each dot');
    ok(new Set([...spec.labels, ...(spec.decoys ?? []).map(d => d[2])]).size === spec.labels.length + (spec.decoys?.length ?? 0), 'dots need different labels');
  },
};

export function mount(table) {
  const { spec, root } = table, picture = PICTURES[spec.picture];
  const all = [...picture.points.map((p, i) => [...p, spec.labels[i]]), ...(spec.decoys ?? [])];
  function paint() {
    const { n } = table.state, done = n >= spec.labels.length;
    const line = picture.points.slice(0, n).map(p => p.join(',')).join(' ');
    root.classList.toggle('done', done);
    root.innerHTML = `<div class="dt-board"><svg viewBox="0 0 100 80" preserveAspectRatio="none" aria-hidden="true">${done
      ? `<g class="dt-reveal" stroke-linejoin="round" stroke-linecap="round"><polygon points="${line}" fill="${picture.fill}" stroke="#10222c" stroke-width="2.2"/>${picture.detail}</g>`
      : `<polyline points="${line}" fill="none" stroke="#E5484D" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`}</svg>
      ${done ? '' : all.map(([x, y, label], i) => `<button type="button" class="dt-dot${i < n ? ' on' : ''}" data-dot="${i}" data-k="d${i}" style="left:${x}%;top:${y / .8}%" ${table.locked ? 'disabled' : ''}
        aria-label="${esc(label)}${i < n ? ', joined' : ''}"><i></i><b>${esc(label)}</b></button>`).join('')}</div>`;
  }
  let sliding = false, last = -1;
  function join(i) {
    const { n } = table.state;
    if (i < n || table.done) return;
    if (i === n) { table.set({ n: n + 1 }, ['count', n]); return; }
    if (last === i && sliding) return;
    table.miss(n ? `Not ${all[i][2]}. What comes after ${spec.labels[n - 1]}?` : `Not ${all[i][2]}. Where does the count start?`);
  }
  // The nearest dot under the finger, because dots can sit close together on a small screen.
  const dotAt = e => {
    const [best] = [...root.querySelectorAll('[data-dot]')].map(el => { const r = el.getBoundingClientRect(); return [Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)), el]; }).sort((a, b) => a[0] - b[0]);
    return best && best[0] < 26 ? best[1] : null;
  };
  const down = e => { const at = table.locked ? null : dotAt(e); if (!at) return; sliding = false; last = -1; join(Number(at.dataset.dot)); last = Number(at.dataset.dot); sliding = true; root.setPointerCapture?.(e.pointerId); };
  // Sliding only joins the right next dot, so brushing past a wrong one is never a mistake.
  const move = e => { if (!sliding) return; const dot = dotAt(e); if (dot && root.contains(dot) && Number(dot.dataset.dot) === table.state.n) join(table.state.n); };
  const up = () => { sliding = false; };
  const key = e => { const dot = e.detail === 0 && e.target.closest('[data-dot]'); if (dot) { sfx('tap'); join(Number(dot.dataset.dot)); } };
  for (const [type, fn] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['click', key]]) root.addEventListener(type, fn);
  return { paint };
}
