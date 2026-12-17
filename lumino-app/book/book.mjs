// Learn's activity book. A lesson is a spread of puzzle pages solved in any order, with nothing to read but the
// instruction. Maths books hide a six-letter word: every solved page turns one letter over, four are enough for the
// tutor to fill in the rest, and the word opens a final challenge that joins two or three games. Other subjects use the
// same screen with the two or three hands-on pages their lesson already has.
import { balanceMarkup, bindBalanceWorkshop, challengeComplete, createTrial } from '../balance-workshop.mjs?v=106';
import { obj } from '../objects.mjs?v=106';
import { describe as describePlay, solution } from '../play/rules.mjs?v=106';
import { mountPlay, setScene } from '../play/play.mjs?v=106';
import { escapeHTML as esc } from '../profile.mjs?v=106';
import { RUNGS, hintLadder } from '../socratic.mjs?v=105';
import { sfx } from '../sound.mjs?v=89';
import { hush, say } from '../speech.mjs?v=1';

/** How many solved pages open the final challenge. */
export const NEEDED = 4;
// The second page of the same kind gets the other name.
const AGAIN = { collect: 'Build the total', sort: 'Which pile?', slots: 'Fill the gaps', order: 'First to last', track: 'Find the spot' };
const TITLES = { collect: 'Fill it up', share: 'Share it out', sort: 'Sort the cards', order: 'Put it in order', slots: 'Build it', hop: 'Hop along', track: 'Slide to the spot', balance: 'Level the pans' };
const ART = { collect: 'basket', share: 'plate', sort: 'box', order: 'tile', slots: 'gear', hop: 'frog', track: 'ruler', balance: 'scale' };

/** The book for a lesson: its own, or one made from the hands-on activities it already has. */
export function bookOf(lesson) {
  if (lesson.book) return lesson.book;
  const page = (id, play, rest) => ({ id, title: TITLES[play.kind], play, ...rest,
    art: play.obj ?? play.center ?? (play.container && play.container !== 'basket' ? play.container : null) ?? play.items?.find(item => item.obj)?.obj ?? play.pieces?.find(item => item.obj)?.obj ?? ART[play.kind] });
  const pages = [
    page(lesson.id + '-play', lesson.play, { prompt: lesson.play.prompt ?? lesson.intro.hook, hints: lesson.play.hints, why: lesson.play.why }),
    ...lesson.quiz.filter(q => q.type === 'play').map(q => page(q.id, q.play, { prompt: q.q, hints: q.hints, why: q.why, skillId: q.skillId })),
  ];
  pages.forEach((entry, i) => { if (pages.slice(0, i).some(other => other.title === entry.title)) entry.title = AGAIN[entry.play.kind] ?? entry.title; });
  return { pages };
}

/** `saved` is what progress.mjs keeps: { pages: { id: 'solved' | 'shown' }, step, final }. */
export function bookSession(lesson, saved = {}) {
  const book = bookOf(lesson), known = new Set(book.pages.map(page => page.id));
  return {
    book, view: 'spread', final: Boolean(book.final && saved.final), step: Math.min(saved.step ?? 0, (book.final?.steps.length ?? 1) - 1),
    pages: Object.fromEntries(Object.entries(saved.pages ?? {}).filter(([id]) => known.has(id))),
    plays: new Map(), hints: new Map(), shown: new Set(), steps: new Set(),
  };
}
export const savedBook = ({ pages, step, final }) => ({ pages: { ...pages }, step, final });
/** Being shown a page still turns its letter, so nobody gets stuck; only pages you solve earn a star. */
export const turned = session => session.book.pages.filter(page => session.pages[page.id]).length;
export const finalOpen = session => Boolean(session.book.final) && (session.final || turned(session) >= Math.min(NEEDED, session.book.pages.length));
export const bookDone = session => session.book.final ? session.final : turned(session) === session.book.pages.length;
export function bookScore(session) {
  const solved = session.book.pages.filter(page => session.pages[page.id] === 'solved').length;
  return { correct: solved + (session.final ? 1 : 0), questionCount: session.book.pages.length + (session.book.final ? 1 : 0) };
}
/** The code strip: each letter, and whether the learner turned it or the tutor filled it in. */
export function letters(session) {
  return [...(session.book.word ?? '')].map((letter, i) => ({ letter, by: session.pages[session.book.pages[i]?.id] ? 'you' : finalOpen(session) ? 'tutor' : null }));
}
export function mark(session, id, how) {
  if (session.pages[id] !== 'solved') session.pages[id] = how;
}
const nextPage = (session, from = -1) => {
  const { pages } = session.book;
  return [...pages.slice(from + 1), ...pages.slice(0, from + 1)].find(page => !session.pages[page.id]);
};

const BULB = '<svg class="hint-bulb" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SPEAKER = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>';
const speaker = on => `<svg viewBox="0 0 24 24" aria-hidden="true">${SPEAKER}${on ? '<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' : '<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}</svg>`;

/**
 * Show the book in `node`.
 *   save(saved)           a page or a step was finished
 *   answer(page, text, right)   the first result of a page, for the review history
 *   finish(correct, of)   the book is complete
 *   endless               { levels, level, pick(level), fresh() } for a book that never runs out: choose a level, ask for new pages
 */
export function mountBook(node, lesson, session, { person, dialogue, profile, answer, save, exit, finish, playground, toggleSound, endless }) {
  const { book } = session, micro = lesson.kind === 'micro', speech = profile.read && globalThis.speechSynthesis;
  node.classList.toggle('kid', micro);
  node.innerHTML = `<header class="topline"><button type="button" class="textbtn" data-action="exit"></button><span data-position></span>${
    toggleSound ? `<button type="button" class="sound-toggle" data-action="sound" aria-pressed="${profile.sfx !== false}" aria-label="Sound">${speaker(profile.sfx !== false)}</button>` : ''}</header>
    <div class="bars" aria-hidden="true"></div><article class="lesson-card story-page" data-page></article><div class="story-guide" data-guide></div>
    <div class="story-nav" data-nav></div><p class="story-status" role="status" aria-live="polite"></p><span class="sr" data-announcement aria-live="polite"></span>`;
  const $ = selector => node.querySelector(selector), page = $('[data-page]'), nav = $('[data-nav]'), announce = $('[data-announcement]');
  let stop = null, timers = [], misses = 0;

  const guide = (line, pose) => { $('[data-guide]').innerHTML = dialogue(person, pose, person.name, `<p>${esc(line)}</p>`); };
  const read = () => {
    if (!speech) return;
    const copy = page.cloneNode(true);
    copy.querySelectorAll('button, svg, [data-play], [data-playground]').forEach(el => el.remove());
    say(copy.textContent.replace(/\s+/g, ' ').trim());
  };
  function clear() { stop?.(); stop = null; timers.forEach(clearTimeout); timers = []; hush(); }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  /* ---------- what is on the table: a page, or a step of the final ---------- */
  const item = () => session.view === 'final' ? { ...book.final.steps[session.step], id: `final-${session.step}`, title: book.final.title }
    : book.pages.find(entry => entry.id === session.view);
  const isDone = it => session.view === 'final' ? session.steps.has(session.step) : session.shown.has(it.id);
  const lastStep = () => session.step === book.final.steps.length - 1;

  function show(view, focus = true) {
    clear();
    session.view = view;
    misses = 0;
    node.dataset.view = view === 'spread' ? 'spread' : 'page';
    $('[data-action=exit]').textContent = view === 'spread' ? '× Exit' : '← Book';
    if (view === 'spread') spread(); else puzzle();
    page.scrollTop = 0;
    if (focus) { page.querySelector('h2')?.focus({ preventScroll: true }); read(); }
  }

  /* ---------- the spread ---------- */
  function spread() {
    const strip = letters(session), open = finalOpen(session), left = Math.min(NEEDED, book.pages.length) - turned(session), done = bookDone(session);
    const { correct, questionCount } = bookScore(session);
    $('[data-position]').textContent = `${correct} of ${questionCount} ⭐`;
    $('.bars').innerHTML = '';
    page.innerHTML = `<div class="bk-head"><h2 tabindex="-1">${esc(lesson.title)}</h2>${strip.length ? `<ol class="bk-code" aria-label="Secret word: ${strip.map(s => s.by ? s.letter : 'hidden').join(', ')}">${
        strip.map(({ letter, by }, i) => `<li class="${by ? 'up by-' + by : ''}" style="--i:${i}" aria-hidden="true">${by ? letter : '?'}</li>`).join('')}</ol>` : ''}${endless ? `<div class="bk-levels" role="group" aria-label="Level">${
        endless.levels.map((name, i) => `<button type="button" data-level="${i}" aria-pressed="${i === endless.level}">${esc(name)}</button>`).join('')}</div>` : ''}</div>
      <ol class="bk-pages" style="--n:${book.pages.length}">${book.pages.map((entry, i) => {
        const how = session.pages[entry.id];
        return `<li><button type="button" class="bk-page${how ? ' ' + how : ''}" data-open="${entry.id}" data-scene="${entry.scene ?? book.scene ?? ''}" aria-label="Page ${i + 1}: ${esc(entry.title)}${how === 'solved' ? ', solved' : how ? ', shown' : ''}">
          <span class="bk-n">${i + 1}</span><span class="bk-art">${obj(entry.art)}</span><b>${esc(entry.title)}</b>${how ? `<span class="bk-stamp" aria-hidden="true">${how === 'solved' ? obj('star') : '✓'}</span>` : ''}</button></li>`;
      }).join('')}</ol>
      ${book.final ? `<button type="button" class="bk-final${open ? ' open' : ''}${session.final ? ' solved' : ''}" data-open="final" ${open ? '' : 'aria-disabled="true"'}>
        <span class="bk-art">${obj(open ? book.final.art : 'padlock')}</span><span><small>Final challenge</small><b>${esc(book.final.title)}</b></span>
        <em>${session.final ? 'Solved! Play again' : open ? 'Open it!' : `Solve ${left} more page${left === 1 ? '' : 's'}`}</em></button>` : ''}`;
    for (const card of page.querySelectorAll('[data-scene]')) { card.classList.add('play-scene'); setScene(card, card.dataset.scene); }
    const none = !turned(session);
    const harder = endless?.levels[endless.level + 1];
    guide(endless && done ? `The whole book is done! ${harder ? `Get fresh pages, or try ${harder}.` : 'Ready for fresh pages?'}`
      : done ? (correct === questionCount ? 'Every page is solved. What a star!' : 'The book is done! Any pages left are yours to play.')
      : open ? `I filled in the rest: ${book.word}! The final challenge is open.` : none ? (micro ? 'Pick any page you like!' : 'Start with any page.') : 'Which page next?',
    done || open ? 'celebrating' : none ? 'greeting' : 'pointing-down');
    const next = nextPage(session);
    nav.innerHTML = endless ? `${next ? `<button type="button" class="btn" data-open="${next.id}">${none ? 'Start page 1' : 'Next puzzle'}</button>` : ''}<button type="button" class="btn ${done ? 'banana ready' : 'secondary'}" data-action="fresh">Fresh pages</button>`
      : done && !book.final ? '<button type="button" class="btn banana" data-action="finish">Finish</button>'
      : open && !session.final ? '<button type="button" class="btn banana ready" data-open="final">Open the final challenge</button>'
      : next ? `<button type="button" class="btn" data-open="${next.id}">${none ? 'Start page 1' : 'Next puzzle'}</button>` : '';
  }

  /* ---------- one puzzle ---------- */
  function puzzle() {
    const it = item(), final = session.view === 'final', at = book.pages.findIndex(entry => entry.id === it.id);
    const steps = book.final?.steps.length;
    $('[data-position]').textContent = final ? `Step ${session.step + 1} of ${steps}` : `Page ${at + 1} of ${book.pages.length}`;
    $('.bars').innerHTML = final ? book.final.steps.map((_, i) => `<i><b style="transform:scaleX(${i < session.step || session.steps.has(i) ? 1 : 0})"></b></i>`).join('') : '';
    page.innerHTML = `<h2 tabindex="-1">${esc(it.title)}</h2><p class="play-prompt">${esc(it.prompt)}</p>
      ${it.play.kind === 'balance' ? '<div class="pg-embed" data-playground></div>' : it.play.kind === 'workshop' ? balanceMarkup(true) : '<div data-play></div>'}<div data-after></div>`;
    begin(it);
    after();
    const hint = session.hints.get(it.id);
    if (profile.hints && !hint && !isDone(it)) session.hints.set(it.id, 1);
    talk(it);
  }
  function begin(it, locked = false) {
    const scene = it.scene ?? (session.view === 'final' ? book.final.scene : null) ?? book.scene;
    const solved = () => complete(it, 'solved');
    if (it.play.kind === 'balance') {
      stop = playground?.(page.querySelector('[data-playground]'), { challenge: it.play.challenge }, (_, layout) => { session.plays.set(it.id, layout); solved(); }, isDone(it) ? session.plays.get(it.id) : undefined);
    } else if (it.play.kind === 'workshop') {
      const trial = createTrial();
      let told = false;
      bindBalanceWorkshop(page.querySelector('[data-balance-workshop]'), trial, { challenge: true, onProgress() { if (!told && challengeComplete(trial)) { told = true; sfx('right'); solved(); } } });
    } else {
      const control = mountPlay(page.querySelector('[data-play]'), it.play, {
        scene, locked, start: locked ? solution(it.play) : session.plays.get(it.id),
        onChange: state => session.plays.set(it.id, state),
        onSolved: solved,
        // Stuck? The tutor asks a guiding question before anybody gives up.
        onMiss() {
          misses++;
          if (misses === 2 && !session.hints.get(it.id)) help();
          if (misses === 6) after(true);
        },
      });
      stop = () => control.destroy();
    }
  }
  const rungs = it => session.hints.get(it.id) ?? 0;
  function talk(it) {
    const n = rungs(it);
    if (isDone(it)) guide(session.view === 'final' ? (lastStep() ? 'You opened it! Brilliant work.' : 'Keep that answer. You need it next!') : session.pages[it.id] === 'solved' ? (micro ? 'Yes! That’s it!' : 'Solved. Nicely worked out.') : 'Have a look at how it fits together.', 'celebrating');
    else if (n) guide(hintLadder(it)[n - 1], 'thinking');
    else guide(session.view === 'final' && !session.step ? 'This joins it all together!' : misses ? 'Try another way.' : micro ? 'You can do this!' : 'Take your time.', 'pointing-down');
  }
  function help() {
    const it = item(), n = Math.min(RUNGS, rungs(it) + 1);
    session.hints.set(it.id, n);
    const line = hintLadder(it)[n - 1];
    guide(line, 'thinking');
    announce.textContent = `${person.name}: ${line}`;
    sfx('pick');
    after();
  }

  /** Under the puzzle: why it works, and where to go next. */
  function after(stuck = false) {
    const it = item(), final = session.view === 'final', done = isDone(it), n = rungs(it);
    const box = page.querySelector('[data-after]'), why = final ? (lastStep() ? book.final.why : null) : it.why;
    box.innerHTML = done && why ? `<p class="story-feedback yes">${esc(why)}</p>` : '';
    if (!done) {
      nav.innerHTML = `${n < RUNGS ? `<button type="button" class="hint-btn" data-action="hint">${BULB}<span>${n ? `Another hint <small>${n + 1} of ${RUNGS}</small>` : 'Need a hint?'}</span></button>` : ''}
        ${n >= RUNGS || stuck || misses >= 6 ? '<button type="button" class="btn secondary" data-action="show">Show me</button>' : ''}`;
      return;
    }
    if (final) { nav.innerHTML = `<button type="button" class="btn banana ready" data-action="${lastStep() ? 'finish' : 'step'}">${lastStep() ? 'Finish' : 'Next step'}</button>`; return; }
    const open = finalOpen(session) && !session.final, next = nextPage(session, book.pages.indexOf(book.pages.find(entry => entry.id === it.id)));
    const finished = bookDone(session) && !book.final;
    nav.innerHTML = `<button type="button" class="btn secondary" data-action="book">Book</button>${finished ? `<button type="button" class="btn banana ready" data-action="${endless ? 'fresh' : 'finish'}">${endless ? 'Fresh pages' : 'Finish'}</button>`
      : open ? '<button type="button" class="btn banana ready" data-action="book-final">See the code</button>'
      : next ? `<button type="button" class="btn ready" data-open="${next.id}">Next puzzle</button>` : ''}`;
  }
  function complete(it, how) {
    if (isDone(it)) return;
    const final = session.view === 'final', first = !final && !session.pages[it.id];
    if (final) {
      session.steps.add(session.step);
      if (lastStep()) session.final = true;
    } else {
      session.shown.add(it.id);
      mark(session, it.id, how);
      if (first) answer?.(it, how === 'solved' ? safely(() => describePlay(it.play, session.plays.get(it.id))) : 'Shown', how === 'solved');
    }
    save(savedBook(session));
    // Let the confetti and the jingle play first.
    later(() => {
      after();
      talk(it);
      if (final) $('.bars').children[session.step].firstChild.style.transform = 'scaleX(1)';
      const told = page.querySelector('.story-feedback');
      told?.scrollIntoView({ block: 'nearest' });
      announce.textContent = told?.textContent ?? '';
      nav.querySelector('.ready')?.focus({ preventScroll: true });
    }, how === 'solved' ? 1000 : 0);
  }
  const safely = fn => { try { return String(fn() ?? ''); } catch { return ''; } };
  function showMe() {
    const it = item();
    const table = page.querySelector('[data-play]');
    if (table) {
      stop?.();
      const fresh = document.createElement('div');
      fresh.setAttribute('data-play', '');
      table.replaceWith(fresh);
      begin(it, true);
    }
    complete(it, 'shown');
  }

  node.onclick = event => {
    const target = event.target.closest('button');
    if (!target || target.closest('[data-play], [data-playground], [data-balance-workshop]')) return;
    const { open, action, level } = target.dataset;
    if (level) { sfx('swish'); endless.pick(Number(level)); return; }
    if (open) {
      if (open === 'final') {
        if (!finalOpen(session)) { $('.story-status').textContent = `Solve ${Math.min(NEEDED, book.pages.length) - turned(session)} more to open the final challenge.`; sfx('wrong'); return; }
        if (session.final) { session.step = 0; session.steps.clear(); session.plays.forEach((_, id) => id.startsWith('final-') && session.plays.delete(id)); }
      } else { session.plays.delete(open); session.shown.delete(open); }
      $('.story-status').textContent = '';
      sfx('swish');
      show(open);
      return;
    }
    switch (action) {
      case 'exit': if (session.view === 'spread') exit(); else { sfx('swish'); show('spread'); } break;
      case 'book': case 'book-final': sfx('swish'); show('spread'); break;
      case 'hint': help(); break;
      case 'show': showMe(); break;
      case 'step': session.step++; save(savedBook(session)); sfx('swish'); show('final'); break;
      case 'fresh': sfx('swish'); endless.fresh(); break;
      case 'finish': { const { correct, questionCount } = bookScore(session); finish(correct, questionCount); break; }
      case 'sound': { const on = toggleSound(); target.setAttribute('aria-pressed', String(on)); target.innerHTML = speaker(on); if (on) sfx('unlock'); break; }
    }
  };
  const key = event => { if (event.key === 'Escape' && session.view !== 'spread') { event.preventDefault(); show('spread'); } };
  document.addEventListener('keydown', key);
  show(session.view);
  return () => { clear(); document.removeEventListener('keydown', key); };
}
