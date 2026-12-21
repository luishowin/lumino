import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { stories, starters } from '../lumino-app/lessons/index.mjs';
import { LEVELS, subjectById, topicById } from '../lumino-app/curriculum.mjs';
import { VISUAL_KINDS } from '../lumino-app/visuals.mjs';
import { PLAYGROUNDS } from '../lumino-app/roadmap.mjs';
import { MOTION_SKILLS } from '../lumino-app/physics-motion.mjs';
import { trails } from '../adventure/levels.mjs';
import { PLAY_KINDS, check as checkPlay, describe, initial, isGame, isSlider, snap, solution, tokens } from '../lumino-app/play/rules.mjs';
import { GAMES } from '../lumino-app/play/games/registry.mjs';
import { OBJECTS } from '../lumino-app/objects.mjs';
import { RUNGS, givesAway } from '../lumino-app/socratic.mjs';
import { SCENES } from '../lumino-app/scenes.mjs';

const activityIds = new Set(['cart-workshop', ...trails.map(({ id }) => id)]);
const text = value => typeof value === 'string' && Boolean(value.trim());
const range = (value, min, max) => Array.isArray(value) && value.length >= min && value.length <= max;
const stable = id => typeof id === 'string' && /^[a-z0-9-]{1,80}$/.test(id);

const objOk = name => name === undefined || OBJECTS.includes(name);

/** A play activity must use known pieces and be solvable. Openers also need a prompt and a reason. */
export function validatePlay(spec, check, where, opener = false) {
  check(spec && PLAY_KINDS.includes(spec.kind), 'unknown play kind on ' + where);
  if (opener) check(text(spec.prompt) && text(spec.why), 'play prompt or why on ' + where);
  if (spec.kind === 'balance') {
    check(stable(spec.challenge?.id) && Array.isArray(spec.challenge.left) && Array.isArray(spec.challenge.tray), 'balance challenge on ' + where);
    return;
  }
  if (spec.kind === 'workshop') return;
  if (isGame(spec)) { validateGame(spec, check, where); return; }
  const names = [spec.obj, spec.container, ...(spec.result ?? []), spec.center, spec.centerDone,
    ...(spec.items ?? []).map(i => i?.obj), ...(spec.fixed ?? []).map(f => f.obj), ...(spec.bins ?? []).map(b => b.obj), ...(Array.isArray(spec.pieces) ? spec.pieces : []).map(p => p.obj)];
  check(names.every(objOk), 'unknown object on ' + where);
  if (isSlider(spec)) {
    const lo = spec.from ?? 0, hi = spec.to ?? spec.length;
    check(Number.isFinite(lo) && hi > lo && spec.target >= lo && spec.target <= hi && snap(spec, spec.target) === spec.target, 'unreachable slider target on ' + where);
    check(spec.kind !== 'hop' || (spec.start >= lo && spec.start <= hi && spec.start !== spec.target), 'hop start on ' + where);
    return;
  }
  const pieces = tokens(spec);
  check(pieces.length >= 2 && pieces.length <= 30, 'piece count on ' + where);
  if (spec.kind === 'sort') check(range(spec.bins, 2, 4) && spec.bins.every(b => stable(b.id) && text(b.label)) && pieces.every(p => text(p.text) && spec.bins.some(b => b.id === p.bin)), 'sort bins on ' + where);
  if (spec.kind === 'order') {
    const texts = pieces.map(p => p.text);
    check(texts.every(text) && [...texts].sort().join('|') === [...spec.answer].sort().join('|') && texts.join('|') !== spec.answer.join('|'), 'order items on ' + where);
  }
  if (spec.kind === 'slots') {
    check(spec.slots.every(sl => text(sl.label) && sl.accept.every(id => spec.pieces.some(p => p.id === id))), 'slot accepts on ' + where);
    if (spec.sentence) check(spec.sentence.split('___').length - 1 === spec.slots.length, 'sentence blanks on ' + where);
  }
  if (spec.kind === 'share') check(spec.groups >= 2 && spec.count % spec.groups === 0, 'share must divide evenly on ' + where);
  check(checkPlay(spec, solution(spec)).solved, 'play cannot be solved on ' + where);
}

// ---------- games ----------
/** The value of a label such as “36 + 20”, “3 × 5”, “½ of 8” or “56”; null when it is not a sum. */
export function worth(label) {
  if (typeof label === 'number') return label;
  if (typeof label !== 'string') return Array.isArray(label?.groups) ? label.groups.reduce((a, b) => a + b, 0) : null;
  const fraction = label.match(/^([½¼¾]) of (\d+)$/);
  if (fraction) return { '½': .5, '¼': .25, '¾': .75 }[fraction[1]] * fraction[2];
  if (!/^\d+( [+−×÷] \d+)*$/.test(label)) return null;
  const [first, ...rest] = label.split(' ');
  let total = Number(first);
  for (let i = 0; i < rest.length; i += 2) {
    const n = Number(rest[i + 1]);
    total = { '+': total + n, '−': total - n, '×': total * n, '÷': total / n }[rest[i]];
  }
  return total;
}
const picturesIn = value => [...JSON.stringify(value).matchAll(/"(?:obj|art|container|rider)":"([^"]+)"/g)].map(match => match[1]);

/** A game must be well formed, not start solved, have a working solution, and every sum on it must be true. */
export function validateGame(spec, check, where) {
  check(picturesIn(spec).every(objOk), 'unknown object on ' + where);
  GAMES[spec.kind].rules.validate(spec, (ok, message) => check(ok, `${message} on ${where}`));
  check(!checkPlay(spec, initial(spec)).solved, 'puzzle starts solved on ' + where);
  check(checkPlay(spec, solution(spec)).solved, 'puzzle cannot be solved on ' + where);
  const same = (a, b) => worth(a) === null || worth(b) === null || worth(a) === worth(b);
  if (spec.kind === 'match') check(spec.pairs.every(pair => pair.every(side => same(side, pair.at(-1)))), 'a pair that is not equal on ' + where);
  if (spec.kind === 'chain') check(spec.tiles.slice(1).every((tile, i) => same(spec.tiles[i][1], tile[0])), 'dominoes that do not match on ' + where);
  if (spec.kind === 'spot') for (const item of spec.items) {
    const truth = side => { const [a, b] = side.split(' = ').map(worth); return a === b; };
    if (typeof item.show === 'string' && item.show.includes(' = ')) check(truth(item.show) === !item.fix && (!item.fixShow || truth(item.fixShow)), `“${item.show}” is marked wrongly on ${where}`);
  }
}

const COUNT_WORDS = 20;
const wordCount = value => value.trim().split(/\s+/).length;
/** An activity book: six puzzle pages that spell a word, and a final challenge of two or three joined games. */
/** Every puzzle, written by hand or generated: a short instruction, three question hints that keep the answer secret, and a puzzle that works. */
export function validatePages(items, check) {
  for (const item of items) {
    const where = item.at ?? item.id;
    check(text(item.prompt) && wordCount(item.prompt) <= COUNT_WORDS, `${where} needs an instruction of at most ${COUNT_WORDS} words`);
    check(range(item.hints, RUNGS, RUNGS) && item.hints.every(asks), `${where} needs ${RUNGS} hints, each a question`);
    validatePlay(item.play, check, where);
    if (['suspects', 'dials', 'machine'].includes(item.play.kind)) {
      const answer = describe(item.play, solution(item.play));
      if (/^\d{2,}$/.test(answer)) check(!item.hints.some(hint => givesAway({ type: 'number', answer: Number(answer) }, hint)), `a hint on ${where} gives the answer away`);
    }
  }
}
export function validateBook(lesson, check, pageIds = new Set()) {
  const { book } = lesson;
  check(/^[A-Z]{6}$/.test(book.word ?? ''), 'the book needs a six-letter word');
  check(range(book.pages, 6, 6) && new Set(book.pages.map(page => page.play?.kind)).size >= 4, 'the book needs six pages with at least four kinds of puzzle');
  check(range(book.final?.steps, 2, 3) && text(book.final.title) && text(book.final.why) && OBJECTS.includes(book.final.art), 'the book needs a final challenge of two or three steps');
  for (const page of book.pages) {
    check(stable(page.id) && !pageIds.has(page.id), 'invalid or duplicate page id ' + page.id);
    pageIds.add(page.id);
    check(text(page.title) && text(page.why) && OBJECTS.includes(page.art), `title, why or picture on ${page.id}`);
  }
  validatePages([...book.pages, ...book.final.steps.map((step, i) => ({ ...step, at: `final step ${i + 1}` }))], check);
}

const asks = value => text(value) && value.trim().endsWith('?');
const sceneOk = name => name === undefined || Object.hasOwn(SCENES, name);
const pictures = v => v === undefined ? [] : Array.isArray(v) ? v.flatMap(pictures) : [v];

/** Process scenes must exist; every science and English lesson pictures its big idea. */
export function validateScenes(l, check) {
  for (const card of [...l.concept, ...(l.examples ?? [])]) check(sceneOk(card.scene), `unknown scene ${card.scene}`);
  for (const q of l.quiz) for (const v of pictures(q.visual)) check(v.kind !== 'scene' || sceneOk(v.name) && v.name, `unknown scene on ${q.id}`);
  if (l.subject !== 'math') check(Boolean(l.concept[0]?.scene), 'the first concept needs a scene that shows the process');
}

/** Socratic help: three guiding questions per question and opener, none giving the answer away. */
export function validateHelp(l, check) {
  if (l.play && l.intro.activityId == null) {
    check(range(l.play.hints, RUNGS, RUNGS) && l.play.hints.every(asks), `the opener needs ${RUNGS} hints, each a question`);
  }
  for (const q of l.quiz) {
    if (!['mcq', 'number', 'order', 'play', 'explain'].includes(q.type)) continue;
    check(range(q.hints, RUNGS, RUNGS) && q.hints.every(asks), `${q.id} needs ${RUNGS} hints, each a question`);
    const nudges = Object.entries(q.nudges ?? {});
    check(!nudges.length || q.type === 'mcq', `nudges on ${q.id} only answer wrong choices`);
    for (const [index, line] of nudges) {
      check(+index !== q.answer && q.options[index] !== undefined && asks(line), `nudge ${index} on ${q.id} must be a question for a wrong choice`);
    }
    for (const line of [...q.hints, ...nudges.map(([, line]) => line)]) check(!givesAway(q, line), `help on ${q.id} gives the answer away: ${line}`);
  }
}

export function validateLessons(lessons) {
  const lessonIds = new Set();
  const questionIds = new Set();
  const pageIds = new Set();
  for (const l of lessons) {
    const check = (ok, message) => assert.ok(ok, l.id + ': ' + message);
    const subject = subjectById(l.subject);
    check(subject && stable(l.id) && !lessonIds.has(l.id), 'unknown subject or invalid/duplicate lesson id');
    lessonIds.add(l.id);
    validateHelp(l, check);
    validateScenes(l, check);
    // Learn opens a full activity book. Every maths lesson has one; a lesson without one builds it from its hands-on questions.
    check((Boolean(l.book) || l.subject !== 'math') && !(l.book && l.play), 'maths lessons need a book, and a book replaces the opener');
    if (l.book) validateBook(l, check, pageIds);
    if (l.kind === 'micro') { validateMicro(l, subject, check, questionIds); continue; }
    const intro = l.kind === 'introduction';
    if (intro) check(topicById(subject, l.topicId) && l.estimatedMinutes >= 3 && l.estimatedMinutes <= 5, 'intro topic and length');
    const skills = new Set(intro ? [l.topicId] : l.subject === 'physics' ? MOTION_SKILLS.map(s => s.id) : [subject.starterTopic]);
    check(text(l.title) && LEVELS.some(level => level.id === l.level) && Number.isInteger(l.estimatedMinutes) && l.estimatedMinutes > 0, 'metadata');
    check(text(l.intro?.hook) && text(l.intro.tutorLine), 'intro');
    if (!l.book && l.intro.activityId == null) validatePlay(l.play, check, 'opener', true);
    if (l.intro.activityId != null) {
      check(l.intro.activityId === 'balance-workshop' && l.subject === 'math', 'unknown intro activity');
    }
    check(range(l.goal, 2, 3) && l.goal.every(text), 'goals');
    check(range(l.definitions, 3, 5) && l.definitions.every(d => text(d.term) && text(d.meaning)), 'definitions');
    check(range(l.concept, intro ? 1 : 2, 5) && l.concept.every(c => [c.title,c.body,c.alt,c.tutorLine].every(text) && c.alt !== c.body), 'concept or alternate explanation');
    check(range(l.examples, 2, 4) && ['problem','real-world'].every(k => l.examples.some(e => e.kind === k)), 'worked and real-world examples');
    for (const e of l.examples) {
      check(text(e.title) && text(e.tutorLine), 'example title or tutor line');
      if (e.kind === 'activity') check(activityIds.has(e.activityId), 'unknown activity');
      else check(['problem','real-world'].includes(e.kind) && range(e.steps, 2, Infinity) && e.steps.every(text), 'example steps');
    }
    const core = l.quiz.filter(q => q.type !== 'play');
    check((intro ? range(core, 4, 4) : range(core, 7, 10)) && range(l.quiz.filter(q => q.type === 'play'), 1, 2), 'quiz length or drag questions');
    const counts = new Map();
    let open = 0;
    for (const q of l.quiz) {
      check(stable(q.id) && !questionIds.has(q.id), 'invalid or duplicate question id ' + q.id);
      questionIds.add(q.id);
      check(skills.has(q.skillId) && text(q.q), 'skill or prompt on ' + q.id);
      counts.set(q.skillId, counts.get(q.skillId) ?? 0);
      if (q.type === 'mcq') {
        check(range(q.options, 4, 4) && q.options.every(text) && new Set(q.options.map(o => o.trim().toLowerCase())).size === 4, 'four distinct options on ' + q.id);
        check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4 && text(q.why), 'answer or why on ' + q.id);
        counts.set(q.skillId, counts.get(q.skillId) + 1);
      } else if (q.type === 'play') {
        validatePlay(q.play, check, q.id);
        check(text(q.why), 'why on ' + q.id);
        counts.set(q.skillId, counts.get(q.skillId) + 1);
      } else {
        check(q.type === 'explain' && text(q.model) && ['type','speech'].every(mode => q.input?.includes(mode)), 'open response');
        open++;
      }
    }
    check(open >= 1 && open <= 2 && [...counts.values()].every(n => n >= 2), 'open count or insufficient graded questions per skill');
    check(range(l.summary?.takeaways, 3, 5) && l.summary.takeaways.every(text) && text(l.summary.formula), 'summary');
    check(l.sandbox === null, 'sandbox');
  }
}

const visualOk = v => v === undefined || (Array.isArray(v) ? v.every(visualOk) : VISUAL_KINDS.includes(v?.kind));

// Micro lessons for ages 7–11: one skill, a short concept, 3–6 hands-on questions, no reading-heavy cards.
function validateMicro(l, subject, check, questionIds) {
  check(topicById(subject, l.topicId), 'micro lesson topic');
  check(text(l.title) && LEVELS.some(level => level.id === l.level) && l.estimatedMinutes >= 2 && l.estimatedMinutes <= 4, 'micro metadata');
  check(text(l.intro?.hook) && text(l.intro.tutorLine) && visualOk(l.intro.visual), 'intro');
  check(l.intro.activityId == null || (l.intro.activityId === 'balance-workshop' && l.subject === 'math'), 'unknown intro activity');
  if (!l.book) validatePlay(l.play, check, 'opener', true);
  check(l.goal === undefined && l.definitions === undefined, 'micro lessons have no goal or key-word cards');
  check(range(l.concept, 1, 2) && l.concept.every(c => [c.title, c.body, c.alt, c.tutorLine].every(text) && c.alt !== c.body && visualOk(c.visual)), 'concept');
  check(range(l.examples ?? [], 0, 1) && (l.examples ?? []).every(e => text(e.title) && text(e.tutorLine) && range(e.steps, 2, 5) && visualOk(e.visual)), 'watch-me example');
  check(range(l.quiz, 3, 6), 'quiz length');
  const graded = l.quiz.filter(q => ['mcq', 'number', 'order', 'play'].includes(q.type));
  check(l.quiz.some(q => ['play', 'order', 'playground'].includes(q.type)), 'at least one drag question');
  check(graded.length >= 2, 'at least two graded questions');
  for (const q of l.quiz) {
    check(stable(q.id) && !questionIds.has(q.id), 'invalid or duplicate question id ' + q.id);
    questionIds.add(q.id);
    check(q.skillId === l.topicId && text(q.q) && visualOk(q.visual), 'skill, prompt or visual on ' + q.id);
    if (q.type === 'mcq') {
      check(range(q.options, 2, 4) && q.options.every(text) && new Set(q.options.map(o => o.trim().toLowerCase())).size === q.options.length, 'distinct options on ' + q.id);
      check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length && text(q.why), 'answer or why on ' + q.id);
    } else if (q.type === 'number') {
      check(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 1e6 && text(q.why), 'number answer on ' + q.id);
    } else if (q.type === 'order') {
      check(range(q.items, 2, 6) && q.items.every(text) && [...q.items].sort().join('|') === [...q.answer].sort().join('|') && q.items.join('|') !== q.answer.join('|') && text(q.why), 'order items on ' + q.id);
    } else if (q.type === 'play') {
      validatePlay(q.play, check, q.id);
      check(text(q.why), 'why on ' + q.id);
    } else if (q.type === 'playground') {
      check(PLAYGROUNDS.has(q.playground) && text(q.challenge?.id) && Array.isArray(q.challenge.tray), 'playground on ' + q.id);
    } else {
      check(q.type === 'explain' && text(q.model), 'unknown question type on ' + q.id);
    }
  }
  check(range(l.summary?.takeaways, 1, 3) && l.summary.takeaways.every(text), 'summary');
  check(l.playground === null || (PLAYGROUNDS.has(l.playground?.id) && text(l.playground.title)), 'playground');
}

/** Every module the app can load, and every stylesheet it links, must be stored for offline use at the same version. */
export async function checkOffline() {
  const root = new URL('../', import.meta.url);
  const worker = await readFile(new URL('sw.js', root), 'utf8');
  const page = await readFile(new URL('lumino-app/index.html', root), 'utf8');
  const seen = new Set();
  const visit = async url => {
    const path = url.href.slice(root.href.length);
    if (seen.has(path)) return;
    seen.add(path);
    assert.ok(worker.includes(`"./${path}"`), 'Missing offline file ' + path);
    if (url.pathname.endsWith('.css')) return;
    const code = await readFile(new URL(url.pathname, root), 'utf8');
    for (const [, spec] of code.matchAll(/(?:from|import)\s*\(?\s*['"](\.{1,2}\/[^'"]+\.mjs(?:\?v=\d+)?)['"]/g)) await visit(new URL(spec, url));
  };
  for (const [, href] of page.matchAll(/(?:href|src)="([^"]+\.(?:css|js)\?v=\d+)"/g)) await visit(new URL(href, new URL('lumino-app/', root)));
  const names = new Map();
  for (const path of seen) {
    const [file, version] = path.split('?v=');
    assert.ok(!names.has(file) || names.get(file) === version, `${file} is loaded at two versions`);
    names.set(file, version);
  }
  return seen.size;
}

export async function checkCatalogue() {
  validateLessons(stories);
  await checkOffline();
  const folder = new URL('../lumino-app/lessons/', import.meta.url);
  const worker = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const paths = [];
  for (const entry of await readdir(folder, { withFileTypes: true })) {
    if (entry.isDirectory()) for (const file of await readdir(new URL(entry.name + '/', folder))) {
      if (file.endsWith('.mjs')) paths.push(entry.name + '/' + file);
    }
  }
  assert.deepEqual(paths.sort(), stories.map(l => l.subject + '/' + l.id + '.mjs').sort());
  for (const file of ['index.mjs', ...paths]) assert.ok(worker.includes('"./lumino-app/lessons/' + file + '"'), 'Missing offline lesson file ' + file);
  for (const l of Object.values(starters)) assert.ok(stories.includes(l));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await checkCatalogue();
  console.log('Validated ' + stories.length + ' stories and their offline entries.');
}
