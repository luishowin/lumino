// Rules for the hands-on play activities. Pure functions only (no DOM), so they run in tests and the validator.
//
// A spec describes one activity, e.g.
//   { kind: 'collect', prompt, start: 24, target: 54, items: [{ obj: 'bag', value: 10, label: '10', count: 5 }] }
// Its state is either { zones: { zoneId: [tokenId, …] } } for drag-into-place kinds,
// or { value: number } for the slider kinds (hop, track). Tokens not in a zone are in the tray.
// The puzzle games in games/ keep their own rules; the functions here hand over to them.
import { GAMES, checkGame, solveGame } from './games/registry.mjs?v=107';

export const PLAY_KINDS = ['collect', 'share', 'sort', 'order', 'slots', 'hop', 'track', 'balance', 'workshop', ...Object.keys(GAMES)];
export const isGame = spec => Object.hasOwn(GAMES, spec.kind);
const SLIDERS = new Set(['hop', 'track']);
export const isSlider = spec => SLIDERS.has(spec.kind);

const repeat = (n, make) => Array.from({ length: Math.max(1, n ?? 1) }, make);
const textOf = item => typeof item === 'string' ? item : item.text;

/** Every movable piece, with a stable numeric id (its index). */
export function tokens(spec) {
  let list = [];
  if (spec.kind === 'collect') list = spec.items.flatMap(it => repeat(it.count, () => ({ obj: it.obj, value: it.value ?? 1, label: it.label ?? '' })));
  else if (spec.kind === 'share') list = repeat(spec.count, () => ({ obj: spec.obj, value: 1 }));
  else if (spec.kind === 'sort') list = spec.items.map(it => ({ obj: it.obj, text: it.text, bin: it.bin }));
  else if (spec.kind === 'order') list = spec.items.map(it => ({ obj: typeof it === 'string' ? undefined : it.obj, text: textOf(it) }));
  else if (spec.kind === 'slots') list = spec.pieces.flatMap(p => repeat(p.count, () => ({ piece: p.id, obj: p.obj, text: p.text })));
  return list.map((token, id) => ({ ...token, id }));
}

/** The drop targets. Order and slot targets hold one piece each. */
export function zones(spec) {
  if (spec.kind === 'collect') return [{ id: 'target', capacity: Infinity }];
  if (spec.kind === 'share') return Array.from({ length: spec.groups }, (_, i) => ({ id: 'g' + i, capacity: Infinity }));
  if (spec.kind === 'sort') return spec.bins.map(b => ({ id: b.id, capacity: Infinity }));
  if (spec.kind === 'order') return spec.answer.map((_, i) => ({ id: 'slot-' + i, capacity: 1 }));
  if (spec.kind === 'slots') return spec.slots.map(s => ({ id: s.id, capacity: 1 }));
  return [];
}

export function initial(spec) {
  if (isGame(spec)) return GAMES[spec.kind].rules.initial(spec);
  if (isSlider(spec)) return { value: spec.start ?? spec.from ?? 0 };
  return { zones: Object.fromEntries(zones(spec).map(z => [z.id, []])) };
}

const placed = state => Object.values(state.zones ?? {}).flat();
export const tray = (spec, state) => tokens(spec).filter(t => !placed(state).includes(t.id));

/** Would this piece be right in this zone? Openers use it to bounce wrong drops back to the tray. */
export function accepts(spec, token, zoneId) {
  if (zoneId === 'tray') return true;
  if (spec.kind === 'sort') return token.bin === zoneId;
  if (spec.kind === 'order') return spec.answer[Number(zoneId.slice(5))] === token.text;
  if (spec.kind === 'slots') return spec.slots.find(s => s.id === zoneId)?.accept.includes(token.piece) ?? false;
  return true;
}

/** Move a token into a zone (or 'tray'); a full one-piece zone swaps its piece back to the tray. Returns new state. */
export function place(spec, state, tokenId, zoneId) {
  const next = { zones: Object.fromEntries(Object.entries(state.zones).map(([id, list]) => [id, list.filter(t => t !== tokenId)])) };
  if (zoneId === 'tray' || !(zoneId in next.zones)) return next;
  const zone = zones(spec).find(z => z.id === zoneId);
  if (next.zones[zoneId].length >= zone.capacity) next.zones[zoneId] = [];
  next.zones[zoneId].push(tokenId);
  return next;
}

/** Snap a slider value to the activity's grid and range. */
export function snap(spec, value) {
  const step = spec.snap ?? (spec.kind === 'hop' ? spec.jump ?? 1 : 1);
  const origin = spec.kind === 'hop' ? spec.start : spec.from ?? 0;
  const lo = spec.from ?? 0, hi = spec.to ?? spec.length;
  let v = origin + Math.round((value - origin) / step) * step;
  while (v < lo) v += step;
  while (v > hi) v -= step;
  return +v.toFixed(6);
}

export function total(spec, state) {
  const all = tokens(spec);
  return (spec.start ?? 0) + (state.zones?.target ?? []).reduce((sum, id) => sum + all[id].value, 0);
}


/** { solved, progress 0–1, message } for the current arrangement. */
export function check(spec, state) {
  if (isGame(spec)) return checkGame(spec, state);
  const all = tokens(spec);
  switch (spec.kind) {
    case 'collect': {
      const sum = total(spec, state), unit = spec.unit ?? '';
      const diff = spec.target - sum, used = state.zones?.target?.length ?? 0;
      // `pieces` asks for an exact number of pieces, usually the fewest that work.
      const spare = spec.pieces && !diff ? used - spec.pieces : 0;
      return { solved: diff === 0 && !spare, progress: Math.min(1, sum / spec.target), value: sum,
        message: spare ? `${sum}, in ${used} pieces. Can you do it with ${spec.pieces}?` : diff === 0 ? `${sum}${unit ? ' ' + unit : ''}. Just right!` : diff > 0 ? `${sum} so far.` : spec.secret ? `${sum} is too many.` : `${sum} is too many. Take ${-diff} out.` };
    }
    case 'share': {
      const sizes = zones(spec).map(z => state.zones[z.id].length);
      const used = sizes.reduce((a, b) => a + b, 0);
      const fair = sizes.every(n => n === sizes[0]);
      const solved = used === spec.count && fair;
      return { solved, progress: used / spec.count, value: sizes,
        message: solved ? `${sizes[0]} each. Fair shares!` : used === spec.count ? 'Not fair yet. Move some so every one has the same.' : `${spec.count - used} more to share.` };
    }
    case 'sort': case 'order': case 'slots': {
      const targets = zones(spec);
      const filled = targets.filter(z => state.zones[z.id].length).length;
      const right = targets.reduce((n, z) => n + state.zones[z.id].filter(id => accepts(spec, all[id], z.id)).length, 0);
      const needed = spec.kind === 'sort' ? all.length : targets.length;
      const count = spec.kind === 'sort' ? placed(state).length : filled;
      const solved = right === needed && count === needed;
      return { solved, progress: count / needed, value: right,
        message: solved ? 'All in the right place!' : count < needed ? `${needed - count} more to place.` : 'Something is in the wrong place.' };
    }
    case 'hop': case 'track': {
      const ok = Math.abs(state.value - spec.target) <= (spec.tolerance ?? 0);
      return { solved: ok, progress: 1, value: state.value, message: ok ? `${state.value}${spec.unit ? ' ' + spec.unit : ''}. Spot on!` : '' };
    }
    default: return { solved: false, progress: 0, message: '' };
  }
}

/** A solved arrangement, used by the validator to prove every activity can be finished. */
export function solution(spec) {
  if (isGame(spec)) return solveGame(spec);
  if (isSlider(spec)) return { value: spec.target };
  let state = initial(spec);
  const all = tokens(spec);
  if (spec.kind === 'collect') {
    // Greedy from the largest pieces works for the coin-style sets lessons use; an exact number of pieces needs a search.
    let need = spec.target - (spec.start ?? 0);
    if (spec.pieces) {
      const walk = (from, left, n, used) => {
        if (!left && !n) return used;
        for (let i = from; i < all.length && n; i++) {
          if (all[i].value > left || (i > from && all[i].value === all[i - 1].value)) continue;
          const found = walk(i + 1, left - all[i].value, n - 1, [...used, i]);
          if (found) return found;
        }
        return null;
      };
      for (const id of walk(0, need, spec.pieces, []) ?? []) state = place(spec, state, id, 'target');
    } else for (const t of [...all].sort((a, b) => b.value - a.value)) if (t.value <= need) { state = place(spec, state, t.id, 'target'); need -= t.value; }
  } else if (spec.kind === 'share') {
    all.forEach((t, i) => { state = place(spec, state, t.id, 'g' + (i % spec.groups)); });
  } else {
    for (const z of zones(spec)) {
      for (const t of all) {
        if (placed(state).includes(t.id) || !accepts(spec, t, z.id)) continue;
        state = place(spec, state, t.id, z.id);
        if (z.capacity === 1) break;
      }
    }
  }
  return state;
}

/** Plain words for the learner's answer, for history and feedback. */
export function describe(spec, state) {
  if (isGame(spec)) return GAMES[spec.kind].rules.describe(spec, state);
  const all = tokens(spec);
  if (isSlider(spec)) return String(state.value);
  if (spec.kind === 'collect') return String(total(spec, state));
  if (spec.kind === 'share') return zones(spec).map(z => state.zones[z.id].length).join(', ');
  return zones(spec).map(z => state.zones[z.id].map(id => all[id].text ?? all[id].piece).join(' + ')).filter(Boolean).join(' | ');
}
