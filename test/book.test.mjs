import test from 'node:test';
import assert from 'node:assert/strict';
import { byId, stories } from '../lumino-app/lessons/index.mjs';
import { NEEDED, bookDone, bookOf, bookScore, bookSession, finalOpen, letters, mark, savedBook, turned } from '../lumino-app/book/book.mjs';
import { PLAY_KINDS } from '../lumino-app/play/rules.mjs';
import { validateBook, validateLessons, worth } from '../scripts/check-lessons.mjs';
import { completeLesson, freshProgress, loadProgress, PROGRESS_KEY, saveBook } from '../lumino-app/progress.mjs';

const maths = stories.filter(l => l.subject === 'math');

test('Learn holds only puzzles: no concepts, key words, examples or written questions', () => {
  for (const lesson of stories) {
    const { pages, final } = bookOf(lesson);
    assert.ok(pages.length >= 2, lesson.id + ' has at least two pages');
    for (const item of [...pages, ...(final?.steps ?? [])]) {
      assert.ok(PLAY_KINDS.includes(item.play.kind), `${lesson.id}: ${item.play?.kind}`);
      assert.ok(item.prompt && item.hints.every(hint => hint.endsWith('?')), `${lesson.id}: ${item.id}`);
      for (const theory of ['body', 'alt', 'options', 'steps', 'meaning', 'model']) assert.equal(item[theory], undefined);
    }
    assert.equal(new Set(pages.map(page => page.id)).size, pages.length);
  }
});

test('the nine maths lessons have full books of six pages and a final', () => {
  assert.equal(maths.length, 9);
  for (const lesson of maths) {
    assert.equal(lesson.book.pages.length, 6);
    assert.ok(lesson.book.final.steps.length >= 2);
    assert.equal(lesson.play, undefined);
  }
  assert.equal(new Set(maths.map(lesson => lesson.book.word)).size, 9);
});

test('four pages in any order open the final, and the tutor fills in the rest of the word', () => {
  const lesson = byId.get('math-halves'), session = bookSession(lesson), { pages } = session.book;
  assert.equal(finalOpen(session), false);
  assert.ok(letters(session).every(letter => letter.by === null));
  for (const [i, at] of [5, 2, 0].entries()) { mark(session, pages[at].id, 'solved'); assert.equal(turned(session), i + 1); assert.equal(finalOpen(session), false); }
  assert.deepEqual(letters(session).map(letter => letter.by), ['you', null, 'you', null, null, 'you']);
  mark(session, pages[3].id, 'shown');
  assert.equal(turned(session), NEEDED);
  assert.equal(finalOpen(session), true);
  assert.deepEqual(letters(session).map(letter => letter.by), ['you', 'tutor', 'you', 'you', 'tutor', 'you']);
  assert.equal(letters(session).map(letter => letter.letter).join(''), 'HALVES');
  assert.deepEqual(bookScore(session), { correct: 3, questionCount: 7 }, 'a page the tutor solved earns no star');
  assert.equal(bookDone(session), false);
  session.final = true;
  assert.equal(bookDone(session), true);
  assert.deepEqual(bookScore(session), { correct: 4, questionCount: 7 });
});

test('a page solved later replaces “shown”, and a solved page never loses its star', () => {
  const session = bookSession(byId.get('math-halves')), [page] = session.book.pages;
  mark(session, page.id, 'shown');
  mark(session, page.id, 'solved');
  assert.equal(session.pages[page.id], 'solved');
  mark(session, page.id, 'shown');
  assert.equal(session.pages[page.id], 'solved');
});

test('books of other subjects finish when every page is done', () => {
  const session = bookSession(byId.get('chemistry-physical-and-chemical-change-intro'));
  assert.equal(session.book.final, undefined);
  assert.deepEqual(letters(session), []);
  session.book.pages.forEach((page, i) => { assert.equal(bookDone(session), false); mark(session, page.id, i ? 'solved' : 'shown'); });
  assert.equal(bookDone(session), true);
  assert.equal(bookScore(session).correct, session.book.pages.length - 1);
});

test('progress in a book survives a reload, and later pages can still raise the stars', () => {
  const lesson = byId.get('math-quarters'), state = freshProgress(), session = bookSession(lesson, state.books[lesson.id]);
  for (const page of session.book.pages.slice(0, 4)) mark(session, page.id, 'solved');
  session.step = 1;
  saveBook(state, lesson.id, savedBook(session), bookScore(session));
  const reload = saved => loadProgress({ getItem: key => key === PROGRESS_KEY ? JSON.stringify(saved) : null });
  let restored = bookSession(lesson, reload(state).books[lesson.id]);
  assert.equal(turned(restored), 4);
  assert.equal(restored.step, 1);
  assert.equal(restored.final, false);
  restored.final = true;
  const score = bookScore(restored);
  saveBook(state, lesson.id, savedBook(restored), score);
  completeLesson(state, 'math', score.correct, false, 20200, { questionCount: score.questionCount, lessonId: lesson.id });
  mark(restored, restored.book.pages[4].id, 'solved');
  saveBook(state, lesson.id, savedBook(restored), bookScore(restored));
  restored = bookSession(lesson, reload(state).books[lesson.id]);
  assert.deepEqual(bookScore(restored), { correct: 6, questionCount: 7 });
  // A saved page that no longer exists is dropped.
  assert.equal(turned(bookSession(lesson, { pages: { gone: 'solved' } })), 0);
});

test('sums on cards are worked out, so a wrong pair cannot slip into a book', () => {
  assert.equal(worth('36 + 20'), 56);
  assert.equal(worth('3 × 5'), 15);
  assert.equal(worth('½ of 20'), 10);
  assert.equal(worth('¼ of 12'), 3);
  assert.equal(worth({ groups: [4, 4] }), 8);
  assert.equal(worth('End'), null);
});

test('a broken book fails validation', () => {
  const fail = corrupt => { const lesson = structuredClone(byId.get('math-add-tens')); corrupt(lesson.book, lesson); assert.throws(() => validateLessons([lesson])); };
  const good = byId.get('math-add-tens');
  validateBook(good, (ok, message) => assert.ok(ok, message));
  fail(book => book.pages.pop());
  fail(book => { book.word = 'TEN'; });
  fail(book => { book.pages[1].prompt = 'word '.repeat(21); });
  fail(book => { book.pages[1].hints[0] = 'Add ten.'; });
  fail(book => { book.pages[1].art = 'unicorn'; });
  fail(book => { book.pages.find(page => page.play.kind === 'match').play.pairs[0][1] = '57'; });
  fail(book => { book.pages.find(page => page.play.kind === 'machine').play.to = 999; });
  fail(book => { book.final.steps = []; });
  fail((_, lesson) => { delete lesson.book; });
});
