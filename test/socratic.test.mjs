import assert from 'node:assert/strict';
import test from 'node:test';
import { RUNGS, canRetry, givesAway, hintLadder, nudgeFor } from '../lumino-app/socratic.mjs';
import { stories } from '../lumino-app/lessons/index.mjs';
import { GUIDES, GUIDE_REPLIES, cleanQuestion, createMockTutor, parseEvent } from '../lumino-app/tutor-client.mjs';
import { sanitizeSessions } from '../lumino-app/practise.mjs';

const tutor = createMockTutor({ wordDelay: 0, startDelay: 0 });
async function reply(subjectId, messages) {
  const events = [];
  for await (const event of tutor.send({ tutorId: 'linda', subjectId, messages })) events.push(event);
  return {
    text: events.filter(event => event.type === 'text').map(event => event.delta).join(''),
    question: events.find(event => event.type === 'question')?.question,
    replies: events.at(-1).replies,
    scene: events.find(event => event.type === 'scene')?.name,
  };
}

const mcq = { type: 'mcq', options: ['3 m/s', '75 m/s', '10 m/s', '20 m/s'], answer: 0 };

test('authored hints climb three rungs; other questions fall back to a ladder for their type', () => {
  const authored = { ...mcq, hints: ['One?', 'Two?', 'Three?', 'Four?'] };
  assert.deepEqual(hintLadder(authored), ['One?', 'Two?', 'Three?']);
  for (const q of [mcq, { type: 'number' }, { type: 'order' }, { type: 'play' }, { kind: 'sort' }]) {
    const ladder = hintLadder(q);
    assert.equal(ladder.length, RUNGS);
    assert.ok(ladder.every(line => line.endsWith('?')));
  }
});

test('a wrong choice gets its own nudge; numbers are told which way they are off', () => {
  assert.equal(nudgeFor({ ...mcq, nudges: { 1: 'Did you multiply?' } }, 1), 'Did you multiply?');
  assert.match(nudgeFor(mcq, 2), /“10 m\/s”/);
  assert.match(nudgeFor({ type: 'number', answer: 45 }, 50), /bigger/);
  assert.match(nudgeFor({ type: 'number', answer: 45 }, 40), /smaller/);
  assert.match(nudgeFor({ type: 'play' }, null, { misplaced: 2 }), /2 pieces/);
});

test('only questions with something left to think about get a second try', () => {
  assert.equal(canRetry(mcq), true);
  assert.equal(canRetry({ type: 'mcq', options: ['Yes', 'No'], answer: 1 }), false);
  assert.equal(canRetry({ type: 'number', answer: 4 }), true);
  assert.equal(canRetry({ type: 'explain' }), false);
});

test('help that names the answer is caught', () => {
  assert.equal(givesAway(mcq, 'Is it 3 m/s?'), true);
  assert.equal(givesAway(mcq, 'How far does it go each second?'), false);
  assert.equal(givesAway({ type: 'number', answer: 45 }, 'Is it 45?'), true);
  assert.equal(givesAway({ type: 'number', answer: 45 }, 'What is 145 take away 100?'), false);
  assert.equal(givesAway({ type: 'number', answer: 4 }, 'What is 4.5 rounded?'), false);
  assert.equal(givesAway({ type: 'order', answer: ['a', 'b', 'c'] }, 'Is it a, b, c?'), true);
});

test('every lesson question carries three guiding questions that keep the answer back', () => {
  let checked = 0;
  for (const lesson of stories) {
    for (const q of lesson.quiz.filter(item => ['mcq', 'number', 'order', 'play', 'explain'].includes(item.type))) {
      assert.equal(q.hints?.length, RUNGS, q.id);
      for (const line of [...q.hints, ...Object.values(q.nudges ?? {})]) {
        assert.ok(line.endsWith('?'), `${q.id}: ${line}`);
        assert.equal(givesAway(q, line), false, `${q.id}: ${line}`);
      }
      checked++;
    }
  }
  assert.ok(checked > 150);
});

test('“Explain” in the chat asks a guiding question first, then climbs, then explains', async () => {
  const ask = { role: 'user', text: 'Explain Place value simply' };
  const first = await reply('math', [ask]);
  assert.ok(first.text.includes(GUIDES.math[0]));
  assert.deepEqual(first.replies, GUIDE_REPLIES);
  assert.equal(first.question, undefined);
  assert.equal(first.scene, 'regroup');
  assert.throws(() => parseEvent('{"type":"scene","name":"made-up"}'), /picture/);

  const unsure = await reply('math', [ask, { role: 'tutor', text: first.text }, { role: 'user', text: 'I’m not sure' }]);
  assert.ok(unsure.text.includes(GUIDES.math[1]));

  const shown = await reply('math', [ask, { role: 'tutor', text: first.text }, { role: 'user', text: 'Show me' }]);
  assert.match(shown.text, /hundreds/);
  assert.equal(shown.replies, undefined);

  const last = await reply('math', [ask, { role: 'tutor', text: `Good thinking. ${GUIDES.math.at(-1)}` }, { role: 'user', text: 'Each digit is a different size' }]);
  assert.match(last.text, /^Good thinking\. Here is how it fits together\./);
});

test('chat questions carry hints and nudges, and the protocol keeps only valid ones', async () => {
  for (const subject of Object.keys(GUIDES)) {
    const { question } = await reply(subject, [{ role: 'user', text: 'Quiz me' }]);
    assert.equal(question.hints?.length, RUNGS, subject);
  }
  const q = cleanQuestion({ stem: 'Pick', options: ['a', 'b', 'c'], answer: 1, explanation: 'b', hints: ['One?', 7, 'Two?'], nudges: { 0: 'Why a?', 1: 'Answer!', 9: 'Nope' } });
  assert.deepEqual(q.hints, ['One?', 'Two?']);
  assert.deepEqual(q.nudges, { 0: 'Why a?' });
  assert.deepEqual(parseEvent('{"type":"done","replies":["I’m not sure","",3,"Show me"]}'), { type: 'done', replies: ['I’m not sure', 'Show me'] });
});

test('a struck-out first pick survives a reload, but never the right answer', () => {
  const question = { id: 'q', topicId: 't', stem: 'Pick', options: ['a', 'b', 'c'], answer: 1, explanation: 'b' };
  const [session] = sanitizeSessions([{ id: 's', subject: 'math', tutor: 'linda', updated: 1, messages: [
    { role: 'tutor', text: 'Try', question, tried: 0 },
    { role: 'tutor', text: 'Again', question, tried: 1, replies: ['Show me'] },
  ] }]);
  assert.equal(session.messages[0].tried, 0);
  assert.equal(session.messages[1].tried, undefined);
  assert.deepEqual(session.messages[1].replies, ['Show me']);
});
