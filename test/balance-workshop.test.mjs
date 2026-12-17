import assert from 'node:assert/strict';
import test from 'node:test';
import lesson from '../lumino-app/lessons/math/math-mystery-crate.mjs';
import { balanceMarkup, bindBalanceWorkshop, challengeComplete, createTrial, MAX_UNITS, moveWeights, readBalance, startBalance } from '../lumino-app/balance-workshop.mjs';

test('a one-sided change preserves the unknown while showing an inequality', () => {
  const seed = startBalance();
  assert.equal(readBalance(seed).equation, 'x + 3 = 9');
  const leftChange = moveWeights(seed, -1, 0);
  assert.equal(readBalance(leftChange).equation, 'x + 2 < 9');
  assert.equal(readBalance(leftChange).description, 'Right side is heavier.');
  assert.equal(readBalance(moveWeights(seed, 0, -1)).equation, 'x + 3 > 8');
  assert.deepEqual(seed, startBalance());
});

test('subtracting matching weights keeps equality and isolates the crate', () => {
  let state = startBalance();
  for (let i = 0; i < 3; i += 1) {
    state = moveWeights(state, -1, -1);
    assert.equal(readBalance(state).position, 0);
  }
  assert.equal(readBalance(state).equation, 'x = 6');
  assert.equal(readBalance(state).solved, true);
  assert.equal(readBalance({ left: 0, right: 5 }).solved, false);
  assert.equal(moveWeights(state, -1, -1), null);
});

test('empty or full pans reject an invalid move without changing either side', () => {
  const limit = { left: MAX_UNITS, right: 0 };
  assert.equal(moveWeights(limit, 1, 0), null);
  assert.equal(moveWeights(limit, -1, -1), null);
  assert.equal(moveWeights(limit, 0, 0.5), null);
  assert.deepEqual(limit, { left: MAX_UNITS, right: 0 });
});

test('the mystery crate page is solved by predicting, undoing and taking the same from both pans', () => {
  assert.equal(lesson.book.pages[0].play.kind, 'workshop');
  const elements = new Map();
  const get = key => {
    if (!elements.has(key)) elements.set(key, { style: { setProperty() {} }, focus() {} });
    return elements.get(key);
  };
  get('.balance-beam').querySelector = get;
  const root = { querySelector: get }, trial = createTrial();
  let seen = 0;
  const click = key => root.onclick({ target: { closest: () => ({ dataset: { balance: key } }) } });
  bindBalanceWorkshop(root, trial, { challenge: true, onProgress() { seen++; } });
  click('heavier-right');
  assert.equal(get('[data-equation]').textContent, 'x + 2 < 9');
  assert.equal(trial.phase, 'restore');
  click('undo');
  assert.equal(challengeComplete(trial), false);
  for (let i = 0; i < 3; i += 1) click('pair');
  assert.equal(get('[data-equation]').textContent, 'x = 6');
  assert.equal(challengeComplete(trial), true);
  assert.ok(seen > 5, 'every move reports progress');
  click('reset');
  assert.equal(challengeComplete(trial), false);
  assert.deepEqual(trial.state, startBalance());
  assert.match(balanceMarkup(true), /You take 1 off the left pan\. What happens\?/);
});
