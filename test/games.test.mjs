import test from 'node:test';
import assert from 'node:assert/strict';
import { stories } from '../lumino-app/lessons/index.mjs';
import { GAMES, checkGame, solveGame } from '../lumino-app/play/games/registry.mjs';
import { allowed } from '../lumino-app/play/games/trail.mjs';
import { edges, piecesOf } from '../lumino-app/play/games/cut.mjs';
import { free } from '../lumino-app/play/games/pack.mjs';
import { fuse, split } from '../lumino-app/play/games/forge.mjs';
import { shownClues } from '../lumino-app/play/games/suspects.mjs';
import { solve as solveGrid } from '../lumino-app/play/games/grid.mjs';

const rules = kind => GAMES[kind].rules;
const solved = (spec, state) => checkGame(spec, state).solved;
const invalid = spec => { let bad = false; rules(spec.kind).validate(spec, good => { if (!good) bad = true; }); return bad; };

test('every puzzle in the maths books starts unsolved, and its own answer solves it', () => {
  const kinds = new Set();
  let count = 0;
  for (const lesson of stories.filter(l => l.book)) for (const item of [...lesson.book.pages, ...lesson.book.final.steps]) {
    const spec = item.play;
    if (!GAMES[spec.kind]) continue;
    kinds.add(spec.kind);
    count++;
    assert.equal(solved(spec, rules(spec.kind).initial(spec)), false, `${lesson.id} ${item.id ?? item.prompt} starts solved`);
    assert.equal(solved(spec, solveGame(spec)), true, `${lesson.id} ${item.id ?? item.prompt} has no working answer`);
    assert.equal(invalid(spec), false, `${lesson.id} ${item.id ?? item.prompt}`);
  }
  assert.deepEqual([...kinds].sort(), Object.keys(GAMES).sort(), 'the books use every game');
  assert.ok(count > 50);
});

test('trail: a step must obey the rule, and a sum path must add up exactly', () => {
  const fives = { kind: 'trail', cols: 3, cells: [5, 10, 12, 7, 15, 20], start: 0, end: 5, rule: { type: 'multiple', of: 5 } };
  assert.equal(allowed(fives, [0], 1), true);
  assert.equal(allowed(fives, [0, 1], 2), false);
  assert.deepEqual(rules('trail').solution(fives).path, [0, 1, 4, 5]);
  const up = { ...fives, cells: [1, 5, 3, 2, 4, 9], rule: { type: 'up' } };
  assert.equal(allowed(up, [0, 1], 4), false);
  const sum = { kind: 'trail', cols: 3, cells: ['Start', 30, 'End', 40, 50, 20], start: 0, end: 2, rule: { type: 'sum', target: 30 } };
  assert.equal(solved(sum, { path: [0, 1, 2] }), true);
  assert.equal(solved(sum, { path: [0, 3, 4, 5, 2] }), false);
  assert.match(checkGame(sum, { path: [0, 3, 4, 5, 2] }).message, /crossed with 110\. You need 30/);
});

test('dots: the picture appears only after the last dot', () => {
  const spec = { kind: 'dots', picture: 'boat', labels: [14, 24, 34, 44, 54, 64, 74, 84, 94], decoys: [[50, 40, 45]] };
  assert.equal(solved(spec, { n: 8 }), false);
  assert.match(checkGame(spec, { n: 2 }).message, /^24…/);
  assert.equal(solved(spec, { n: 9 }), true);
  assert.equal(invalid(spec), false);
  assert.equal(invalid({ ...spec, labels: spec.labels.slice(1) }), true);
  assert.equal(invalid({ ...spec, decoys: [[50, 40, 24]] }), true, 'a decoy may not repeat a real dot');
});

test('paint: mirrors need blanks to stay blank, and shares count squares, not places', () => {
  const mirror = { kind: 'paint', mode: 'mirror', cols: 4, rows: ['0.', '11'], colours: ['purple', 'yellow'] };
  const { cells } = rules('paint').solution(mirror);
  assert.deepEqual(cells, { 3: 0, 6: 1, 7: 1 });
  assert.equal(solved(mirror, { cells: { ...cells, 2: 0 } }), false, 'an extra square spoils the mirror');
  const share = { kind: 'paint', mode: 'share', cols: 4, rows: 1, want: [{ colour: 'red', cells: 1, label: '¼ red' }, { colour: 'blue', cells: 2, label: '½ blue' }] };
  assert.equal(solved(share, { cells: { 3: 0, 0: 1, 2: 1 } }), true);
  assert.equal(solved(share, { cells: { 3: 0, 0: 1 } }), false);
  assert.equal(solved(share, { cells: { 3: 0, 0: 1, 1: 1, 2: 1 } }), false);
});

test('match: partners must all be different, and lines join only two', () => {
  const spec = { kind: 'match', mode: 'lines', pairs: [['36 + 20', '56'], ['10 + 5', '15']] };
  assert.equal(solved(spec, { found: [0] }), false);
  assert.equal(solved(spec, { found: [1, 0] }), true);
  assert.equal(invalid({ ...spec, pairs: [['36 + 20', '56'], ['46 + 10', '56']] }), true);
  assert.equal(invalid({ ...spec, pairs: [['a', 'b', 'c'], ['d', 'e', 'f']] }), true);
});

test('grid: an answer needs every rule to hold, and puzzles with two answers are refused', () => {
  const pyramid = { kind: 'grid', look: 'pyramid', rows: [[null], [30, null], [10, null, 40]], tiles: [20, 60, 90] };
  assert.deepEqual(solveGrid(pyramid), [[90, 30, 60, 10, 20, 40]]);
  const zones = rules('grid').solution(pyramid).zones;
  assert.equal(solved(pyramid, { zones }), true);
  const [a, b] = Object.keys(zones);
  assert.equal(solved(pyramid, { zones: { ...zones, [a]: zones[b], [b]: zones[a] } }), false);
  assert.equal(solved(pyramid, { zones: { ...zones, [a]: [] } }), false);
  const signs = { kind: 'grid', look: 'signs', rows: [[345, '<', null, '<', 610]], tiles: [400, 700] };
  assert.equal(solveGrid(signs).length, 1);
  assert.equal(invalid({ ...signs, tiles: [400, 500] }), true);
  const mobile = { kind: 'grid', look: 'mobile', mobile: [[null, 6], [4, 8]], tiles: [6, 5] };
  assert.equal(solveGrid(mobile).length, 0, 'an inner arm that cannot hang level has no answer');
});

test('machine: parts run in order, must pass Go, and may not land on a no-go number', () => {
  const spec = { kind: 'machine', from: 5, to: 20, cards: ['+5', '×2'], slots: 2 };
  assert.equal(solved(spec, { zones: { s0: [0], s1: [1] }, ran: false }), false, 'nothing is solved before Go');
  assert.equal(solved(spec, { zones: { s0: [0], s1: [1] }, ran: true }), true);
  assert.equal(solved(spec, { zones: { s0: [1], s1: [0] }, ran: true }), false, '5 × 2 + 5 is 15');
  const frog = { kind: 'machine', look: 'frog', from: 24, to: 45, cards: ['+20', '+1'], slots: 2, range: [0, 100], avoid: [44] };
  assert.equal(solved(frog, { zones: { s0: [0], s1: [1] }, ran: true }), false, 'the crocodile waits on 44');
  assert.equal(solved(frog, { zones: { s0: [1], s1: [0] }, ran: true }), true);
  const back = { kind: 'machine', ops: ['+10', '×2'], to: 60, inputs: [10, 20, 30] };
  assert.equal(rules('machine').describe(back, rules('machine').solution(back)), '20');
  const rule = { kind: 'machine', pairs: [[1, 5], [2, 7]], cards: ['×2', '+3', '+4', '×5'], slots: 2 };
  assert.equal(rules('machine').describe(rule, rules('machine').solution(rule)), '×2 +3');
  assert.equal(invalid({ ...rule, pairs: [[2, 4]], cards: ['×2', '+2'], slots: 1 }), true, 'one pair cannot tell ×2 from +2');
});

test('suspects: the next clue waits until the last one is used up', () => {
  const spec = { kind: 'suspects', suspects: [243, 423, 345], clues: [{ text: 'My tens digit is 4.', digit: ['tens', 4] }, { text: 'My hundreds digit is 2.', digit: ['hundreds', 2] }] };
  assert.equal(shownClues(spec, []), 1);
  assert.equal(shownClues(spec, [1]), 2);
  assert.equal(solved(spec, { down: [1, 2] }), true);
  assert.equal(solved(spec, { down: [0, 1] }), false, 'the wrong suspect is left standing');
  assert.equal(invalid({ ...spec, clues: spec.clues.slice(0, 1) }), true);
});

test('cut: pieces must be equal, and “match” also wants the same shape', () => {
  const spec = { kind: 'cut', rows: ['####', '####'], pieces: 2 };
  assert.equal(edges(spec).length, 10);
  const middle = { cuts: ['v1,0', 'v1,1'] };
  assert.deepEqual(piecesOf(spec, middle.cuts).map(p => p.length), [4, 4]);
  assert.equal(solved(spec, middle), true);
  assert.equal(solved(spec, { cuts: ['v0,0', 'v0,1'] }), false);
  assert.equal(solved(spec, { cuts: ['v1,0'] }), false, 'half a cut separates nothing');
  const round = { kind: 'cut', round: 8, pieces: 4 };
  assert.equal(solved(round, { cuts: ['r1', 'r3', 'r5', 'r7'] }), true);
  assert.equal(solved(round, { cuts: ['r0', 'r1', 'r4', 'r6'] }), false);
});

test('a page that asks for several ways counts only different ones', () => {
  const spec = { kind: 'cut', rows: ['####', '####'], pieces: 2, same: 'match', ways: 3 };
  const { key } = rules('cut');
  assert.equal(key(spec, { cuts: ['v1,0', 'v1,1'] }), key(spec, { cuts: ['v1,0', 'v1,1', 'h0,0'] }), 'a spare cut inside a piece is not a new way');
  const answer = solveGame(spec);
  assert.equal(new Set(answer.found).size, 3);
  assert.equal(solved(spec, { ...answer, found: answer.found.slice(0, 2) }), false);
  assert.equal(solved(spec, answer), true);
});

test('pack: blocks stay inside the space and never lie on each other', () => {
  const spec = { kind: 'pack', cols: 3, height: 2, blocks: [{ w: 2, h: 2, label: '2 × 2' }, { w: 1, h: 2, label: '2 × 1' }, { w: 3, h: 1, label: '1 × 3' }] };
  assert.equal(free(spec, {}, 0, [2, 0]), false);
  assert.equal(free(spec, { 0: [0, 0] }, 1, [1, 0]), false);
  assert.equal(free(spec, { 0: [0, 0] }, 1, [2, 0]), true);
  assert.equal(solved(spec, { placed: { 0: [0, 0] } }), false);
  assert.equal(solved(spec, { placed: { 0: [0, 0], 1: [2, 0] } }), true, 'a spare block may stay out');
  assert.equal(invalid({ ...spec, blocks: spec.blocks.slice(0, 1) }), true);
});

test('forge: fusing and breaking keep the value, and taking away needs the exact amount', () => {
  assert.deepEqual(fuse([0, 2, 13], 2), [0, 3, 3]);
  assert.equal(fuse([0, 2, 9], 2), null);
  assert.deepEqual(split([1, 0, 0], 0), [0, 10, 0]);
  assert.equal(split([0, 0, 5], 1), null);
  const make = { kind: 'forge', have: [1, 2, 15], target: 135 };
  assert.deepEqual(rules('forge').solution(make).have, [1, 3, 5]);
  assert.equal(invalid({ ...make, target: 145 }), true);
  const take = { kind: 'forge', have: [0, 5, 2], take: 27 };
  assert.deepEqual(rules('forge').solution(take), { have: [0, 2, 5], out: [0, 2, 7] });
  assert.match(checkGame(take, { have: [0, 2, 2], out: [0, 3, 0] }).message, /too many/);
});

test('weigh: the answer counts only after it is checked, and must be possible to find', () => {
  const spec = { kind: 'weigh', unknowns: [{ obj: 'watermelon', name: 'melon', is: 7 }], weights: [1, 2, 5, 10], max: 20, unit: 'kg' };
  assert.equal(solved(spec, { left: [], right: [], said: [7], tried: false }), false);
  assert.equal(solved(spec, { left: [], right: [], said: [7], tried: true }), true);
  assert.match(checkGame(spec, { left: [0], right: [2, 3], said: [0], tried: false }).message, /Level/);
  assert.equal(invalid({ ...spec, weights: [10] }), true);
});

test('spot, chain and dials: partial answers stay open', () => {
  const spot = { kind: 'spot', items: [{ show: '2 + 2', says: '4' }, { show: '3 + 3', says: '7', fix: '6' }, { show: '5 + 5', says: '11', fix: '10' }] };
  assert.equal(solved(spot, { found: [1] }), false);
  assert.equal(solved(spot, { found: [2, 1] }), true);
  assert.equal(invalid({ ...spot, items: spot.items.slice(1) }), true, 'a page where everything is wrong is no puzzle');
  const chain = { kind: 'chain', tiles: [['Start', '45 − 20'], ['25', '60 − 30'], ['30', '9 − 1'], ['8', 'End']] };
  assert.equal(solved(chain, { row: [0, 1, 2] }), false);
  assert.equal(solved(chain, { row: [0, 1, 2, 3] }), true);
  const dials = { kind: 'dials', dials: [{ obj: 'mango', max: 10 }, { obj: 'orange', max: 10 }], clues: [{ show: [], equals: 10, add: [2, 0] }, { show: [], equals: 8, add: [1, 1] }] };
  assert.deepEqual(rules('dials').solution(dials).values, [5, 3]);
  assert.equal(solved(dials, { values: [5, 3], tried: false }), false);
  assert.match(checkGame(dials, { values: [5, 2], tried: true }).message, /^1 of 2/);
  assert.equal(invalid({ ...dials, clues: dials.clues.slice(1) }), true);
});
