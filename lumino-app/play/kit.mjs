// Shared parts for the puzzle games: small pure helpers, number clues, and the pictures that go on cards.
import { obj } from '../objects.mjs?v=107';
import { renderVisual } from '../visuals.mjs?v=107';

export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const range = (n, make = i => i) => Array.from({ length: n }, (_, i) => make(i));
export const sum = list => list.reduce((a, b) => a + b, 0);

/** A repeatable random source, so a page looks the same every time it is opened. */
export function random(seed = 1) {
  let t = typeof seed === 'number' ? seed : [...String(seed)].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
  return () => {
    t = (t + 0x6D2B79F5) | 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
export function shuffle(list, seed = 1) {
  const next = typeof seed === 'function' ? seed : random(seed), out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  // A shuffle that changes nothing would give the answer away.
  if (out.length > 1 && out.every((item, i) => item === list[i])) out.push(out.shift());
  return out;
}

/** Move a piece into a one-piece place (or back to the tray); whatever was there goes back to the tray. */
export function put(zones, token, zone) {
  const next = Object.fromEntries(Object.entries(zones).map(([id, list]) => [id, list.filter(t => t !== token)]));
  if (zone !== 'tray' && zone in next) next[zone] = [token];
  return next;
}

/* ---------- arithmetic parts: '+10', '−3', '×2', '÷2' ---------- */
export function apply(op, value) {
  const [, sign, digits] = /^([+\-−×÷])\s*(\d+)$/.exec(op) ?? [];
  const n = Number(digits);
  return { '+': value + n, '-': value - n, '−': value - n, '×': value * n, '÷': value / n }[sign];
}

/* ---------- number clues ----------
 * A clue is { text, …tests }. Every test it names must be true:
 *   digit: ['tens', 4]   more: 300   less: 500   even: true   odd: true   multiple: 5   digitSum: 9   equals: 12
 * `do: ['×2', '+3']` runs the number through those parts first, so x-clues work too. */
const PLACE = { ones: 1, tens: 10, hundreds: 100 };
export const digitOf = (n, place) => Math.floor(n / PLACE[place]) % 10;
export function fits(clue, number) {
  const n = (clue.do ?? []).reduce((value, op) => apply(op, value), number);
  return (clue.digit === undefined || digitOf(n, clue.digit[0]) === clue.digit[1])
    && (clue.digitMore === undefined || digitOf(n, clue.digitMore[0]) > digitOf(n, clue.digitMore[1]))
    && (clue.more === undefined || n > clue.more) && (clue.less === undefined || n < clue.less)
    && (!clue.even || n % 2 === 0) && (!clue.odd || n % 2 === 1)
    && (clue.multiple === undefined || n % clue.multiple === 0)
    && (clue.digitSum === undefined || sum([...String(n)].map(Number)) === clue.digitSum)
    && (clue.equals === undefined || n === clue.equals);
}

/* ---------- what goes on a card ----------
 * Words, or { obj, n, label }, { blocks: [h, t, o] }, { groups: [4, 4, 3], obj }, { array: [rows, columns], obj },
 * { frac: [filled, parts], shape, uneven } or { text, obj }. */
export function face(value) {
  if (typeof value === 'string' || typeof value === 'number') return `<span class="fc-text${String(value).length > 14 ? ' long' : ''}">${marked(value)}</span>`;
  if (value.blocks) return renderVisual({ kind: 'blocks', hundreds: value.blocks[0], tens: value.blocks[1], ones: value.blocks[2] });
  if (value.groups) return `<span class="fc-groups">${value.groups.map(n => `<span>${obj(value.obj ?? 'orange').repeat(n)}</span>`).join('')}</span>`;
  if (value.array) return `<span class="fc-array" style="--cols:${value.array[1]}">${obj(value.obj ?? 'orange').repeat(value.array[0] * value.array[1])}</span>`;
  if (value.frac) return value.uneven ? uneven(value) : renderVisual({ kind: 'fraction', filled: value.frac[0], parts: value.frac[1], shape: value.shape ?? 'circle' });
  const things = obj(value.obj).repeat(value.n ?? 1);
  return `<span class="fc-things">${things}</span>${value.text ?? value.label ? `<span class="fc-text">${marked(value.text ?? value.label)}</span>` : ''}`;
}
/** '[7]42' underlines the 7. */
export const marked = text => esc(text).replace(/\[(.+?)\]/g, '<u>$1</u>');
export function faceLabel(value) {
  if (typeof value === 'string' || typeof value === 'number') return String(value).replace(/[[\]]/g, '');
  if (value.blocks) return `${value.blocks[0]} hundreds, ${value.blocks[1]} tens, ${value.blocks[2]} ones`;
  if (value.groups) return `groups of ${value.groups.join(', ')}`;
  if (value.array) return `${value.array[0]} rows of ${value.array[1]}`;
  if (value.frac) return value.uneven ? `${value.frac[1]} unequal parts, ${value.frac[0]} shaded` : `${value.frac[0]} of ${value.frac[1]} equal parts shaded`;
  return [value.n, value.obj, value.text ?? value.label].filter(Boolean).join(' ');
}
// Parts that are plainly not the same size.
function uneven({ frac: [filled, parts], shape = 'circle' }) {
  if (shape === 'bar') {
    const widths = range(parts, i => i === 0 ? 1 : 2.4);
    return `<span class="vis vis-fraction bar fc-uneven" style="grid-template-columns:${widths.map(w => w + 'fr').join(' ')}">${widths.map((_, i) => `<i class="${i < filled ? 'on' : ''}"></i>`).join('')}</span>`;
  }
  return `<svg class="vis vis-fraction circle" viewBox="0 0 100 100" aria-hidden="true"><path class="on" d="M30 11 A44 44 0 0 0 30 89Z"/><path d="M30 11 A44 44 0 1 1 30 89Z"/></svg>`;
}

/** Markup for a movable card or tile. `data-k` keeps keyboard focus through a redraw. */
export const piece = (id, label, body, { cls = '', locked = false, picked = false } = {}) =>
  `<button type="button" class="gm-tile ${cls}${picked ? ' picked' : ''}" data-token="${id}" data-k="t${id}" ${locked ? 'disabled' : ''} aria-label="${esc(label)}">${body}</button>`;
