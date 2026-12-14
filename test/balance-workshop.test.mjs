import assert from 'node:assert/strict';
import test from 'node:test';
import lesson from '../lumino-app/lessons/math/math-mystery-crate.mjs';
import { move, storySession } from '../lumino-app/story-lesson.mjs';
import { bindBalanceWorkshop, MAX_UNITS, moveWeights, readBalance, startBalance } from '../lumino-app/balance-workshop.mjs';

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

test('The Stage 6 mystery crate lesson opens on the Balance Workshop, then advances into the lesson cards', () => {
  const session = storySession(lesson);
  assert.equal(session.cards[0].item.balanceMode, 'play');
  assert.equal(move(session, 1), 'moved');
  assert.equal(session.cards[session.position].item.balanceMode, 'challenge');
  assert.equal(move(session, 1), 'locked');

  const elements = new Map();
  const get = key => {
    if (!elements.has(key)) elements.set(key, { style: { setProperty() {} }, focus() {} });
    return elements.get(key);
  };
  get('.balance-beam').querySelector = get;
  const root = { querySelector: get };
  const trial = session.balance.challenge;
  const click = key => root.onclick({
    target: { closest: () => ({ dataset: { balance: key } }) },
  });
  bindBalanceWorkshop(root, trial, { challenge: true, onProgress() {} });
  click('heavier-right');
  assert.equal(get('[data-equation]').textContent, 'x + 2 < 9');
  assert.equal(trial.phase, 'restore');
  click('undo');
  for (let i = 0; i < 3; i += 1) click('pair');
  assert.equal(get('[data-equation]').textContent, 'x = 6');
  assert.equal(move(session, 1), 'moved');
  assert.equal(session.cards[session.position].section, 'idea', 'after the workshop comes the big idea');
  assert.equal(move(session, -1), 'moved');
  assert.equal(readBalance(trial.state).solved, true);
  click('reset');
  assert.equal(move(session, 1), 'locked');
  assert.deepEqual(trial.state, startBalance());
  assert.deepEqual(session.balance.play.state, startBalance());
  const asked = [...storySession(lesson).cards, ...storySession(lesson, { mode: 'class' }).cards]
    .filter(card => card.section === 'test').map(card => card.item.id);
  assert.deepEqual([...new Set(asked)].sort(), lesson.quiz.map(item => item.id).sort(), 'between Learn and the class, every question is asked');
});
