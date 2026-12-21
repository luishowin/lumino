// Every puzzle game: its rules (pure, used by tests and the lesson check) and how it is drawn and played.
import * as trail from './trail.mjs?v=108';
import * as dots from './dots.mjs?v=108';
import * as paint from './paint.mjs?v=108';
import * as match from './match.mjs?v=108';
import * as grid from './grid.mjs?v=108';
import * as machine from './machine.mjs?v=108';
import * as suspects from './suspects.mjs?v=108';
import * as cut from './cut.mjs?v=108';
import * as pack from './pack.mjs?v=108';
import * as forge from './forge.mjs?v=108';
import * as weigh from './weigh.mjs?v=108';
import * as spot from './spot.mjs?v=108';
import * as chain from './chain.mjs?v=108';
import * as dials from './dials.mjs?v=108';

export const GAMES = { trail, dots, paint, match, grid, machine, suspects, cut, pack, forge, weigh, spot, chain, dials };

/** { solved, progress, message }. With `ways: 3` a page is solved once three different answers are found. */
export function checkGame(spec, state) {
  const result = GAMES[spec.kind].rules.check(spec, state);
  if (!spec.ways) return result;
  const n = state.found?.length ?? 0;
  return { solved: n >= spec.ways, progress: n / spec.ways, way: result.solved, message: n >= spec.ways ? `${n} different ways. Brilliant!` : result.message };
}

export function solveGame(spec) {
  const { rules } = GAMES[spec.kind];
  if (!spec.ways) return rules.solution(spec);
  const all = rules.solutions(spec, spec.ways);
  return { ...all.at(-1), found: all.map(state => rules.key(spec, state)) };
}
