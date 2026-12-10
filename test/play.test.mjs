import test from 'node:test';
import assert from 'node:assert/strict';
import { accepts, check, describe, initial, place, snap, solution, tokens } from '../lumino-app/play/rules.mjs';

const fill = (spec, moves) => moves.reduce((state, [id, zone]) => place(spec, state, id, zone), initial(spec));

test('collect counts values on top of a starting amount and flags too many', () => {
  const spec = { kind: 'collect', start: 24, target: 54, items: [{ obj: 'bag', value: 10, count: 5 }] };
  assert.equal(check(spec, initial(spec)).solved, false);
  const three = fill(spec, [[0, 'target'], [1, 'target'], [2, 'target']]);
  assert.equal(check(spec, three).solved, true);
  const four = place(spec, three, 3, 'target');
  assert.equal(check(spec, four).solved, false);
  assert.match(check(spec, four).message, /too many/);
  assert.equal(describe(spec, three), '54');
  assert.equal(check(spec, solution(spec)).solved, true);
});

test('share is solved only when every piece is used and every group is equal', () => {
  const spec = { kind: 'share', obj: 'sweet', count: 6, groups: 3 };
  assert.equal(tokens(spec).length, 6);
  assert.equal(check(spec, fill(spec, [[0, 'g0'], [1, 'g0'], [2, 'g1'], [3, 'g1'], [4, 'g2']])).solved, false);
  assert.equal(check(spec, fill(spec, [[0, 'g0'], [1, 'g0'], [2, 'g0'], [3, 'g1'], [4, 'g1'], [5, 'g2']])).solved, false);
  assert.equal(check(spec, fill(spec, [[0, 'g0'], [1, 'g0'], [2, 'g1'], [3, 'g1'], [4, 'g2'], [5, 'g2']])).solved, true);
});

test('sort, order and slots accept only the right pieces', () => {
  const sort = { kind: 'sort', bins: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }], items: [{ text: 'x', bin: 'a' }, { text: 'y', bin: 'b' }] };
  assert.equal(accepts(sort, tokens(sort)[0], 'b'), false);
  assert.equal(check(sort, fill(sort, [[0, 'b'], [1, 'a']])).solved, false);
  assert.equal(check(sort, fill(sort, [[0, 'a'], [1, 'b']])).solved, true);

  const order = { kind: 'order', items: ['3', '1', '2'], answer: ['1', '2', '3'] };
  assert.equal(check(order, fill(order, [[1, 'slot-0'], [2, 'slot-1'], [0, 'slot-2']])).solved, true);
  // A one-piece slot swaps out its old piece.
  const swapped = fill(order, [[1, 'slot-0'], [2, 'slot-0']]);
  assert.deepEqual(swapped.zones['slot-0'], [2]);

  const slots = { kind: 'slots', slots: [{ id: 's', label: 'Power', accept: ['cell'] }], pieces: [{ id: 'cell', text: 'Cell' }, { id: 'wire', text: 'Wire' }] };
  assert.equal(check(slots, fill(slots, [[1, 's']])).solved, false);
  assert.equal(check(slots, fill(slots, [[0, 's']])).solved, true);
});

test('hop and track snap to their grid and stay on the line', () => {
  const hop = { kind: 'hop', from: 50, to: 90, start: 52, jump: 10, target: 82 };
  assert.equal(snap(hop, 79), 82);
  assert.equal(snap(hop, 95), 82);
  assert.equal(snap(hop, 40), 52);
  assert.equal(check(hop, { value: 82 }).solved, true);
  const track = { kind: 'track', from: 0, to: 20, target: 12, snap: 1 };
  assert.equal(snap(track, 11.6), 12);
  assert.equal(check(track, { value: 11 }).solved, false);
  assert.deepEqual(initial({ kind: 'track', from: 0, to: 12, start: 4 }), { value: 4 });
});
