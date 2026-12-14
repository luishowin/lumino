import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCatalogue, validateLessons } from '../scripts/check-lessons.mjs';
import { starters, stories } from '../lumino-app/lessons/index.mjs';
import { GRADED, classQuestions, fills, isCorrect, move, quickCheck, storySession, submit } from '../lumino-app/story-lesson.mjs';
import { completeLesson, freshProgress, loadProgress, PROGRESS_KEY, recordAnswer, weakSkills } from '../lumino-app/progress.mjs';

test('all story files, sections and offline entries agree', checkCatalogue);
test('invalid stories fail validation', () => {
  for (const corrupt of [
    l => delete l.summary, l => l.quiz.splice(0, 2), l => l.quiz.push(...l.quiz),
    l => l.quiz[0].answer = [0, 1], l => l.quiz[0].answer = -1,
    l => l.quiz[0].why = ' ', l => delete l.concept[0].alt,
    l => l.quiz[0].skillId = 'unknown', l => l.quiz[0].options.fill('same'),
    l => l.quiz[1].id = l.quiz[0].id,
  ]) {
    const lesson = structuredClone(starters.chemistry);
    corrupt(lesson);
    assert.throws(() => validateLessons([lesson]));
  }
});
test('invalid micro lessons fail validation', () => {
  for (const corrupt of [
    l => l.quiz.splice(0, 3), l => l.quiz[0].answer = 'x', l => l.quiz[1].options = ['a'],
    l => l.quiz[0].skillId = 'fractions', l => l.goal = ['too much reading'], l => l.intro.visual = { kind: 'nope' },
    l => l.estimatedMinutes = 8, l => l.quiz.push({ type: 'drag-race', id: 'new-q', skillId: l.topicId, q: 'Go' }),
  ]) {
    const lesson = structuredClone(starters.math);
    corrupt(lesson);
    assert.throws(() => validateLessons([lesson]));
  }
});
test('Learn plays a lesson hands-on; its class in Practise holds the structured material', () => {
  for (const l of stories) {
    const play = storySession(l);
    const lesson = storySession(l, { mode: 'class' });
    assert.deepEqual(play.used.filter(id => ['goal', 'words', 'concept', 'examples'].includes(id)), [], l.id + ' Learn has no formal sections');
    assert.ok(play.cards.filter(card => card.section === 'idea').length <= 1, l.id + ' one big idea at most');
    assert.ok(play.cards.filter(card => card.section === 'test').every(card => ['play', 'playground'].includes(card.item.type) || card.item === quickCheck(l)),
      l.id + ' Learn asks only hands-on questions and one quick check');
    assert.ok(!lesson.cards.some(card => card.item.opener || card.item.balanceMode), l.id + ' the class has no play opener');
    assert.ok(lesson.cards.filter(card => card.section === 'concept').length === l.concept.length, l.id + ' the class teaches every concept');
    assert.ok(lesson.cards.some(card => card.section === 'test' && GRADED.has(card.item.type)), l.id + ' the class asks graded questions');
    if (l.kind === 'micro') assert.ok(!lesson.used.includes('goal') && !lesson.used.includes('words'), l.id + ' micro classes skip goals and key words');
    else assert.deepEqual(lesson.used.slice(0, 2), ['goal', 'words']);
    // Nobody meets the same question twice when there are enough to go round.
    const learnIds = new Set(play.cards.map(card => card.item.id));
    const shared = lesson.cards.filter(card => card.section === 'test' && learnIds.has(card.item.id));
    if (classQuestions(l).length < l.quiz.filter(q => !['play', 'playground'].includes(q.type)).length) assert.equal(shared.length, 0, l.id);
  }
});
test('Learn shows at most a quarter of a lesson’s teaching text', () => {
  const words = value => JSON.stringify(value ?? '').split(/\s+/).filter(Boolean).length;
  for (const l of stories) {
    const teaching = words([l.goal, l.definitions, l.concept, l.examples, l.summary]);
    const idea = l.concept[0];
    const shown = words([idea.title, idea.tutorLine, l.summary.formula]);
    assert.ok(shown <= teaching * .25, `${l.id}: ${shown} of ${teaching} words on Learn`);
  }
});
test('review mode asks the chosen questions, then the summary', () => {
  const l = starters.chemistry;
  const ids = l.quiz.slice(1, 3).map(q => q.id);
  const session = storySession(l, { mode: 'review', questions: ids });
  assert.deepEqual(session.used, ['test', 'summary']);
  assert.deepEqual(session.cards.filter(card => card.section === 'test').map(card => card.item.id), ids);
});
test('number, order and choice answers are marked correctly', () => {
  assert.equal(isCorrect({ type: 'number', answer: 136 }, '136'), true);
  assert.equal(isCorrect({ type: 'number', answer: 136 }, '163'), false);
  assert.equal(isCorrect({ type: 'number', answer: 0 }, ''), false);
  const order = { type: 'order', items: ['530', '305', '350'], answer: ['305', '350', '530'] };
  assert.equal(isCorrect(order, [1, 2, 0]), true);
  assert.equal(isCorrect(order, [2, 1, 0]), false);
  assert.equal(isCorrect({ type: 'mcq', answer: 1 }, 1), true);
  assert.equal(isCorrect({ type: 'explain' }, 'words'), false);
  const share = { type: 'play', play: { kind: 'share', obj: 'sweet', count: 4, groups: 2 } };
  assert.equal(isCorrect(share, { zones: { g0: [0, 1], g1: [2, 3] } }), true);
  assert.equal(isCorrect(share, { zones: { g0: [0, 1, 2], g1: [3] } }), false);
  assert.equal(isCorrect(share, undefined), false);
});
test('every lesson opens with play before the teaching', () => {
  for (const l of stories) {
    const first = storySession(l).cards[0].item;
    assert.ok(first.opener || first.balanceMode, l.id + ' starts with a play activity');
  }
});
test('section bars and quiz locks follow the card; revisits retain answers', () => {
  for (const mode of ['play', 'class']) {
    const session = storySession(starters.chemistry, { mode });
    for (const [i, card] of session.cards.entries()) {
      assert.equal(session.position, i);
      const at = session.used.indexOf(card.section);
      assert.deepEqual(fills(card, session.used), session.used.map((_, j) => j < at ? 1 : j > at ? 0 : (card.index + 1) / card.count));
      if (card.item.opener) {
        assert.equal(i, 0, 'the play activity comes first');
        assert.equal(move(session, 1), 'locked');
        session.played.set(card.item.id, 'solved');
      }
      if (card.section === 'test') {
        assert.equal(move(session, 1), 'locked');
        const value = card.item.type === 'explain' ? 'My explanation' : 0;
        session.answers.set(card.item.id, value);
        move(session, -1);
        move(session, 1);
        assert.equal(session.answers.get(card.item.id), value);
      }
      assert.equal(move(session, 1), i === session.cards.length - 1 ? 'finished' : 'moved');
    }
  }
});
test('a first wrong answer earns a guiding question and one more try; only the first attempt is logged', () => {
  const q = { type: 'mcq', id: 'q1', options: ['A', 'B', 'C'], answer: 2, why: 'C.' };
  const session = storySession(starters.chemistry, { mode: 'class' });
  assert.deepEqual(submit(session, q, 0), { result: 'retry', first: true });
  assert.ok(session.ruled.get('q1').has(0), 'the wrong pick is struck out');
  assert.ok(!session.answers.has('q1'), 'the question stays open');
  assert.deepEqual(submit(session, q, 2), { result: 'right', first: false });
  assert.equal(session.answers.get('q1'), 2);
  assert.equal(submit(session, q, 1), null, 'an answered question cannot be answered again');
  const two = { type: 'mcq', id: 'q2', options: ['Yes', 'No'], answer: 1 };
  assert.deepEqual(submit(session, two, 0), { result: 'wrong', first: true }, 'a two-way choice has no free second try');
  const number = { type: 'number', id: 'q3', answer: 12 };
  session.drafts.set('q3', '21');
  assert.equal(submit(session, number, '21').result, 'retry');
  assert.equal(session.drafts.has('q3'), false, 'the keypad starts fresh');
  assert.deepEqual(submit(session, number, '20'), { result: 'wrong', first: false });
});
test('each taught skill can enter and clear review on distinct questions', () => {
  for (const l of stories) {
    const state = freshProgress();
    const q = l.quiz.filter(q => GRADED.has(q.type));
    const time = Date.now();
    const log = (i, right, timestamp = time) => recordAnswer(state, {
      subject: l.subject, questionId: q[i].id, subtopicId: q[i].skillId, right,
    }, timestamp);
    const active = () => weakSkills(state, l.subject, time).map(s => s.id);
    log(1, false, time - 15 * 86400000);
    log(0, false); log(0, false);
    assert.deepEqual(active(), []);
    log(1, false);
    assert.deepEqual(active(), [q[1].skillId]);
    log(0, true); log(0, true); log(1, true);
    assert.equal(active().length, 1);
    log(2, true);
    assert.deepEqual(active(), []);
  }
});
test('a v4 two-question starter keeps its best fraction, XP, boost and recent review evidence', () => {
  const now = Date.now();
  const s = { ...freshProgress(), xp: 60, boostUntil: now + 60000, boostDay: 20200, lastDay: 20200, streak: 3,
    completed: ['chemistry'], lessonResults: { 'chemistry-starter': { attempts: 1, best: 2 } },
    answerHistory: starters.chemistry.quiz.slice(0, 2).map(q => ({
      subject: 'chemistry', questionId: q.id, topicId: 'physical-and-chemical-change', subtopicId: 'starter', skillTag: 'starter',
      right: false, givenAnswer: '8', timestamp: now,
    })),
  };
  const restore = saved => loadProgress({ getItem: k => k === PROGRESS_KEY ? JSON.stringify(saved) : null });
  const migrated = restore(s);
  assert.equal(migrated.streak, 3);
  assert.equal(migrated.boostUntil, s.boostUntil);
  assert.deepEqual(weakSkills(migrated, 'chemistry', now), [{ id: 'physical-and-chemical-change', misses: 2 }]);
  completeLesson(migrated, 'chemistry', 4, false, 20200, { questionCount: 6 });
  assert.deepEqual(migrated.lessonResults['chemistry-starter'], { attempts: 2, best: 2, bestOf: 2 });
  assert.equal(migrated.xp, 60);
  assert.deepEqual(restore(migrated), migrated);
});
