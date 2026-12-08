// Small, declarative maths pictures for lessons. Each returns accessible HTML/SVG.
// Lessons describe a picture as data, e.g. { kind: 'blocks', hundreds: 2, tens: 4, ones: 3 }.

const ICONS = { star: 'star', flame: 'flame', trophy: 'trophy' };
const icon = name => `<img src="../assets/ui-icons/${ICONS[name] ?? 'star'}.webp" alt="">`;
const n = (value, max = 50) => Math.max(0, Math.min(max, Math.floor(Number(value) || 0)));

function blocks({ hundreds = 0, tens = 0, ones = 0 }) {
  const h = n(hundreds, 9), t = n(tens, 9), o = n(ones, 9);
  const label = `${h} hundreds, ${t} tens and ${o} ones`;
  return `<div class="vis vis-blocks" role="img" aria-label="${label}">
    ${h ? `<div class="vb-group">${'<i class="vb-hundred"></i>'.repeat(h)}<small>${h} hundred${h === 1 ? '' : 's'}</small></div>` : ''}
    ${t ? `<div class="vb-group">${'<i class="vb-ten"></i>'.repeat(t)}<small>${t} ten${t === 1 ? '' : 's'}</small></div>` : ''}
    ${o ? `<div class="vb-group">${'<i class="vb-one"></i>'.repeat(o)}<small>${o} one${o === 1 ? '' : 's'}</small></div>` : ''}
  </div>`;
}

function groups({ groups: count = 3, each = 2, icon: name = 'star' }) {
  const g = n(count, 10), e = n(each, 10);
  return `<div class="vis vis-groups" role="img" aria-label="${g} groups of ${e}">${
    Array.from({ length: g }, () => `<span class="vg">${icon(name).repeat(e)}</span>`).join('')}</div>`;
}

function objects({ count = 5, icon: name = 'star' }) {
  const c = n(count, 30);
  return `<div class="vis vis-objects" role="img" aria-label="${c} ${name}s">${icon(name).repeat(c)}</div>`;
}

function numberline({ from = 0, to = 10, step = 1, jumps = [], mark, labelEvery = 1 }) {
  const width = 320, pad = 16, span = to - from || 1;
  const x = v => pad + (v - from) / span * (width - pad * 2);
  const ticks = [];
  for (let v = from, i = 0; v <= to + 1e-9; v += step, i++) {
    ticks.push(`<line x1="${x(v)}" y1="46" x2="${x(v)}" y2="${i % labelEvery ? 52 : 56}"/>` +
      (i % labelEvery ? '' : `<text x="${x(v)}" y="72">${+v.toFixed(2)}</text>`));
  }
  const arcs = jumps.map(([a, b], i) => {
    const mid = (x(a) + x(b)) / 2, h = Math.min(34, Math.abs(x(b) - x(a)) / 1.6 + 8);
    return `<path class="jump" style="--d:${i * .35}s" d="M${x(a)} 46 Q${mid} ${46 - h * 1.4} ${x(b)} 46"/>` +
      `<text class="jump-label" x="${mid}" y="${46 - h * .75 - 4}">${b > a ? '+' : '−'}${+Math.abs(b - a).toFixed(2)}</text>`;
  }).join('');
  const dot = mark === undefined ? '' : `<circle class="mark" cx="${x(mark)}" cy="46" r="6"/>`;
  const label = `Number line from ${from} to ${to}${jumps.length ? ', jumps ' + jumps.map(([a, b]) => `from ${a} to ${b}`).join(', ') : ''}`;
  return `<svg class="vis vis-numberline" viewBox="0 0 ${width} 80" role="img" aria-label="${label}">
    <line class="axis" x1="${pad - 6}" y1="46" x2="${width - pad + 6}" y2="46"/>${ticks.join('')}${arcs}${dot}</svg>`;
}

function fraction({ parts = 4, filled = 1, shape = 'bar' }) {
  const p = Math.max(1, n(parts, 12)), f = Math.min(p, n(filled, 12));
  const label = `${f} of ${p} equal parts shaded`;
  if (shape === 'circle') {
    const slices = Array.from({ length: p }, (_, i) => {
      const a0 = i / p * Math.PI * 2 - Math.PI / 2, a1 = (i + 1) / p * Math.PI * 2 - Math.PI / 2;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const d = p === 1 ? 'M50 6 A44 44 0 1 1 49.99 6Z'
        : `M50 50 L${50 + 44 * Math.cos(a0)} ${50 + 44 * Math.sin(a0)} A44 44 0 ${large} 1 ${50 + 44 * Math.cos(a1)} ${50 + 44 * Math.sin(a1)}Z`;
      return `<path class="${i < f ? 'on' : ''}" d="${d}"/>`;
    }).join('');
    return `<svg class="vis vis-fraction circle" viewBox="0 0 100 100" role="img" aria-label="${label}">${slices}</svg>`;
  }
  return `<div class="vis vis-fraction bar" style="--parts:${p}" role="img" aria-label="${label}">${
    Array.from({ length: p }, (_, i) => `<i class="${i < f ? 'on' : ''}"></i>`).join('')}</div>`;
}

function equation({ left, right }) {
  return `<div class="vis vis-equation" role="img" aria-label="${left} equals ${right}"><span>${left}</span><b>=</b><span>${right}</span></div>`;
}

const KINDS = { blocks, groups, objects, numberline, fraction, equation };
export const VISUAL_KINDS = Object.keys(KINDS);

export function renderVisual(visual) {
  if (!visual) return '';
  if (Array.isArray(visual)) return `<div class="vis-row">${visual.map(renderVisual).join('')}</div>`;
  return KINDS[visual.kind]?.(visual) ?? '';
}
