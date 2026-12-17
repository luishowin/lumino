import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, PAGES, PUZZLE_BOOKS, makePage, puzzleBook } from '../lumino-app/play/generate.mjs';
import { bookDone, bookSession, mark } from '../lumino-app/book/book.mjs';
import { subjectById } from '../lumino-app/curriculum.mjs';
import { mapMarkup, roadmapBands } from '../lumino-app/roadmap.mjs';
import { freshProgress, loadProgress, nextPuzzles, PROGRESS_KEY, puzzleState, savePuzzles } from '../lumino-app/progress.mjs';
import { validatePages } from '../scripts/check-lessons.mjs';

const ids = Object.keys(PUZZLE_BOOKS);

test('hundreds of generated puzzles pass the same checks as the ones written by hand', () => {
  let puzzles = 0;
  for (const id of ids) for (const [name, make] of Object.entries(PUZZLE_BOOKS[id].makers)) for (const level of LEVELS.keys()) {
    for (let seed = 0; seed < 12; seed++) {
      const page = makePage(make, level, `${id} ${seed}`), where = `${id} ${name} level ${level} seed ${seed}`;
      if (name === 'safe' && level === 0) { assert.equal(page, null); continue; }
      assert.ok(page, where + ' makes a page');
      validatePages([{ id: 'page', ...page }], (ok, message) => assert.ok(ok, `${where}: ${message}`));
      puzzles++;
    }
  }
  assert.ok(puzzles > 1000, `${puzzles} puzzles`);
});

test('a book has six different pages, is the same every time, and changes with its number and level', () => {
  for (const id of ids) for (const level of LEVELS.keys()) {
    const books = [1, 2, 3].map(number => puzzleBook(id, level, number));
    for (const { book } of books) {
      assert.equal(book.pages.length, PAGES);
      assert.equal(new Set(book.pages.map(page => page.title)).size, PAGES);
      assert.ok(new Set(book.pages.map(page => page.play.kind)).size >= 3);
    }
    assert.deepEqual(puzzleBook(id, level, 1), books[0]);
    assert.equal(new Set(books.map(b => JSON.stringify(b.book.pages.map(page => page.play)))).size, 3);
    assert.equal(new Set(books.flatMap(b => b.book.pages.map(page => page.id))).size, 3 * PAGES);
  }
});

test('the words of a generated page agree with its puzzle', () => {
  const { flag, safe, frog } = { ...PUZZLE_BOOKS['fraction-builder'].makers, ...PUZZLE_BOOKS['place-value-builder'].makers, ...PUZZLE_BOOKS['number-line-hopper'].makers };
  for (const level of LEVELS.keys()) for (let seed = 0; seed < 25; seed++) {
    const painted = makePage(flag, level, seed);
    for (const { colour, label } of painted.play.want) assert.match(painted.prompt, new RegExp(`${label}( of the flag)? ${colour}`));
    const { play } = makePage(frog, level, seed);
    assert.ok(Math.min(...[play.from, play.to].map(n => Math.abs(n - play.avoid[0]))) >= 8, 'the no-go number has room of its own');
    if (level) assert.ok(makePage(safe, level, seed).play.clues.filter(clue => clue.digit).length <= 1, 'the safe gives away one digit at most');
  }
});

test('fresh pages replace only the open level, and the count of solved puzzles keeps growing', () => {
  const id = 'fraction-builder', state = freshProgress(), book = puzzleState(state, id);
  const solve = (n, how = 'solved') => {
    const session = bookSession(puzzleBook(id, book.level, book.numbers[book.level]), { pages: book.pages });
    for (const page of session.book.pages.slice(0, n)) mark(session, page.id, how);
    savePuzzles(state, id, session.pages);
    return bookDone(session);
  };
  assert.equal(solve(2), false);
  assert.equal(solve(6), true);
  assert.equal(book.solved, 6, 'a page counts once');
  book.level = 2;
  solve(3);
  assert.equal(solve(6, 'shown'), true, 'pages the tutor showed finish the book too');
  assert.equal(book.solved, 9, 'but only solved pages count');
  nextPuzzles(state, id);
  assert.deepEqual(book.numbers, [1, 1, 2]);
  assert.equal(Object.keys(book.pages).length, 6, 'the easy book keeps its pages');
  const restored = loadProgress({ getItem: key => key === PROGRESS_KEY ? JSON.stringify(state) : null });
  assert.deepEqual(restored.puzzles[id], book);
  const broken = loadProgress({ getItem: key => key === PROGRESS_KEY ? JSON.stringify({ ...state, puzzles: { [id]: { level: 9, numbers: 'x', pages: { a: 'cheated' } } } }) : null });
  assert.deepEqual(broken.puzzles[id], { level: 2, numbers: [1, 1, 1], pages: {}, solved: 0 });
});

test('the four maths stops open a puzzle book and say how many were solved', () => {
  const math = subjectById('math'), bands = roadmapBands(math), state = freshProgress();
  assert.deepEqual(bands.flatMap(band => band.nodes).filter(node => node.type === 'puzzles').map(node => node.id).sort(), [...ids].sort());
  assert.doesNotMatch(mapMarkup(math, bands, state), /Coming soon/);
  savePuzzles(state, ids[0], { a: 'solved', b: 'solved' });
  assert.match(mapMarkup(math, bands, state), /Puzzle book · 2 solved/);
  assert.equal(state.gameResults[ids[0]], undefined);
  savePuzzles(state, ids[0], Object.fromEntries([...'cdef'].map(page => [page, 'solved'])));
  assert.equal(state.gameResults[ids[0]], 'completed');
});
