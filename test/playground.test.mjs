import assert from 'node:assert/strict';
import test from 'node:test';
import { CHALLENGES, isSolved, tilt, total } from '../lumino-app/playground/number-balance.mjs';
import { freshProgress, loadProgress, PROGRESS_KEY } from '../lumino-app/progress.mjs';

const blocks = (...values) => values.map(v => ({ v, label: String(v) }));

test('the balance tips towards the heavier side and caps its angle', () => {
  assert.equal(tilt(7, 7), 0);
  assert.ok(tilt(7, 3) < 0, 'heavier left tips left');
  assert.ok(tilt(3, 7) > 0, 'heavier right tips right');
  assert.equal(tilt(0, 100), 14);
  assert.equal(total(blocks(2, 3, 5)), 10);
});

test('a challenge is solved only when both sides match and something was placed', () => {
  const [seven, , , , missing] = CHALLENGES;
  assert.equal(isSolved(seven, { left: [], right: [] }), false);
  assert.equal(isSolved(seven, { left: [], right: blocks(3, 4) }), true);
  assert.equal(isSolved(seven, { left: [], right: blocks(3, 5) }), false);
  assert.equal(isSolved(missing, { left: [], right: blocks(5) }), true, '8 + 6 = 9 + 5');
});

test('every built-in challenge can be solved with its own tray', () => {
  for (const c of CHALLENGES) {
    const value = b => typeof b === 'number' ? b : b.v;
    const need = c.left.map(value).reduce((a, b) => a + b, 0) - (c.right ?? []).map(value).reduce((a, b) => a + b, 0);
    const tray = c.tray.map(value);
    const reachable = tray.reduce((sums, v) => new Set([...sums, ...[...sums].map(s => s + v)]), new Set([0]));
    assert.ok(need > 0 && reachable.has(need), c.id);
  }
});

test('playground stars persist and junk is dropped', () => {
  const saved = { ...freshProgress(), playgrounds: { 'number-balance': ['nb-seven', 'nb-seven', 'BAD ID', 3] } };
  const state = loadProgress({ getItem: k => k === PROGRESS_KEY ? JSON.stringify(saved) : null, setItem() {} });
  assert.deepEqual(state.playgrounds, { 'number-balance': ['nb-seven'] });
});
