import { escapeHTML as esc } from './profile.mjs?v=106';
import { createDictation, recognitionSupported, say, hush } from './speech.mjs?v=1';
import { renderVisual } from './visuals.mjs?v=107';
import { optionsHTML } from './option-art.mjs?v=107';
import { dragArea, buzz } from './playground/core.mjs?v=106';
import { mountPlay } from './play/play.mjs?v=107';
import { accepts as playAccepts, check as checkPlay, describe as describePlay, initial as initialPlay,
  solution as playSolution, tokens as playTokens } from './play/rules.mjs?v=107';
import { sfx } from './sound.mjs?v=89';
import { RUNGS, canRetry, hintLadder, nudgeFor } from './socratic.mjs?v=105';

// Practise's side of a lesson file. Learn's side is the activity book, in the book folder.
//   class  the formal class: goals, key words, concepts, worked examples, questions, summary
//   review questions and summary only, for refreshers and mistakes
// Each section has a name for older learners and one for the Stage 3–6 micro lessons ('' hides it).
export const SECTIONS = {
  goal: ['Goals', ''], words: ['Key words', ''],
  concept: ['Concept', 'Learn'], examples: ['Examples', 'Watch me'], test: ['Questions', 'Your turn'],
  summary: ['Summary', 'Stars'],
};
export const MODES = ['class', 'review'];
export const GRADED = new Set(['mcq', 'number', 'order', 'play']);
const HANDS_ON = new Set(['play', 'playground']);

/** The questions a class asks. Hands-on ones belong to Learn, unless the lesson has its own book of puzzles there. */
export function classQuestions(lesson) {
  return lesson.book ? lesson.quiz : lesson.quiz.filter(q => !HANDS_ON.has(q.type));
}

export function storySession(lesson, { mode = 'class', questions } = {}) {
  const micro = lesson.kind === 'micro';
  let groups;
  if (mode === 'class') {
    groups = [
      ['goal', micro || !lesson.goal ? [] : [lesson.goal]],
      ['words', micro || !lesson.definitions ? [] : [lesson.definitions]],
      ['concept', lesson.concept],
      ['examples', lesson.examples ?? []],
      ['test', classQuestions(lesson)],
      ['summary', [lesson.summary]],
    ];
  } else {
    const ids = questions && new Set(questions);
    const asked = lesson.quiz.filter(q => q.type !== 'playground' && (!ids || ids.has(q.id)));
    groups = [['test', asked.length ? asked : lesson.quiz.filter(q => q.type !== 'playground')], ['summary', [lesson.summary]]];
  }
  const cards = groups.flatMap(([section, items]) => items.map((item, index) => ({ item, section, index, count: items.length })));
  const used = groups.filter(([, items]) => items.length).map(([section]) => section);
  return {
    mode, cards, used, position: 0, answers: new Map(), drafts: new Map(), alternate: new Set(),
    // Socratic help: hint rungs shown per question, the first wrong answer per question, options struck out.
    hints: new Map(), missed: new Map(), ruled: new Map(), nudgedAt: new Map(),
  };
}

function forwardLocked(session, card) {
  return card.section === 'test' && !session.answers.has(card.item.id);
}

/** How full each section's progress bar is. */
export function fills({ section, index, count }, used) {
  const at = used.indexOf(section);
  return used.map((_, i) => i < at ? 1 : i > at ? 0 : (index + 1) / count);
}

export function isCorrect(q, value) {
  if (q.type === 'mcq') return value === q.answer;
  if (q.type === 'number') return value !== '' && Number(value) === q.answer;
  if (q.type === 'order') return Array.isArray(value) && value.map(i => q.items[i]).join('|') === q.answer.join('|');
  if (q.type === 'play') return Boolean(value?.zones || value?.value !== undefined) && checkPlay(q.play, value).solved;
  return false;
}

/** Human-readable answer, for review history and feedback. */
export function answerText(q, value) {
  if (q.type === 'mcq') return q.options[value];
  if (q.type === 'order') return value.map(i => q.items[i]).join(', ');
  if (q.type === 'play') return describePlay(q.play, value);
  return String(value);
}

/** How many pieces of a drag answer sit in the wrong place (0 when the kind has no single right place). */
export function misplaced(q, value) {
  if (q.type === 'order') return value.filter((chip, i) => q.items[chip] !== q.answer[i]).length;
  if (q.type !== 'play' || !value?.zones || !['sort', 'order', 'slots'].includes(q.play.kind)) return 0;
  const all = playTokens(q.play);
  return Object.entries(value.zones).reduce((n, [zone, ids]) => n + ids.filter(id => !playAccepts(q.play, all[id], zone)).length, 0);
}

/**
 * Mark an answer. A first wrong answer on a question that allows it becomes a retry: the learner gets a guiding
 * question and one more go. Returns { result: 'right' | 'retry' | 'wrong', first } where `first` says whether this
 * was the first attempt (only first attempts are logged, so a first miss still reaches the mistakes review).
 */
export function submit(session, q, value) {
  if (session.answers.has(q.id)) return null;
  const first = !session.missed.has(q.id);
  const right = isCorrect(q, value);
  if (!right && first && canRetry(q)) {
    session.missed.set(q.id, value);
    session.nudgedAt.set(q.id, session.hints.get(q.id) ?? 0);
    if (q.type === 'mcq') session.ruled.set(q.id, new Set([value]));
    if (q.type === 'number') session.drafts.delete(q.id);
    return { result: 'retry', first };
  }
  session.answers.set(q.id, value);
  return { result: right ? 'right' : 'wrong', first };
}

export function move(session, direction) {
  const card = session.cards[session.position];
  if (direction > 0 && forwardLocked(session, card)) return 'locked';
  if (session.position + direction >= session.cards.length) return 'finished';
  session.position = Math.max(0, session.position + direction);
  return 'moved';
}

const list = (items, tag = 'ul') => `<${tag}>${items.map(s => `<li>${esc(s)}</li>`).join('')}</${tag}>`;
const formula = s => s ? `<div class="ex">${esc(s)}</div>` : '';
const button = (action, label, cls = 'textbtn') => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`;
const SPEAKER = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>';
const SPEAKER_ON = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPEAKER}<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const SPEAKER_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPEAKER}<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const BULB = '<svg class="hint-bulb" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
const keypad = () => `<div class="keypad" role="group" aria-label="Number pad">${KEYS.map(k =>
  `<button type="button" data-key="${k}" class="${k === 'ok' ? 'key-ok' : k === 'del' ? 'key-del' : ''}" aria-label="${k === 'del' ? 'Delete' : k === 'ok' ? 'Check' : k}">${k === 'del' ? '⌫' : k === 'ok' ? '✓' : k}</button>`).join('')}</div>`;

export function mountStory(node, lesson, session, { person, dialogue, profile, answer, activity, exit, finish, drawGraph, playground, toggleSound }) {
  const micro = lesson.kind === 'micro';
  const mode = session.mode ?? 'class';
  const used = session.used;
  const label = section => SECTIONS[section][micro ? 1 : 0];
  node.classList.toggle('kid', micro);
  node.dataset.mode = mode;
  const soundButton = on => `<button type="button" class="sound-toggle" data-action="sound" aria-pressed="${on}" aria-label="Sound">${on ? SPEAKER_ON : SPEAKER_OFF}</button>`;
  node.innerHTML = `<header class="topline">${button('exit', '× Leave class')}<span data-position></span>${toggleSound ? soundButton(profile.sfx !== false) : ''}</header>
    <div class="bars" aria-hidden="true">${used.map(() => '<i><b></b></i>').join('')}</div>
    <article class="lesson-card story-page" data-page></article><div class="story-guide" data-guide></div>
    <div class="story-nav"><button class="btn secondary" data-action="back">Back</button><button class="btn" data-action="next">Next</button></div>
    <p class="story-status" role="status" aria-live="polite"></p><span class="sr" data-announcement aria-live="polite"></span>`;
  const page = node.querySelector('[data-page]');
  const status = node.querySelector('[role=status]');
  const announcement = node.querySelector('[data-announcement]');
  const next = node.querySelector('[data-action=next]');
  const current = () => session.cards[session.position];
  const graded = session.cards.filter(card => card.section === 'test' && GRADED.has(card.item.type)).map(card => card.item);
  const score = () => graded.filter(q => session.answers.has(q.id) && isCorrect(q, session.answers.get(q.id))).length;
  let cleanupCard = null;
  const layouts = new Map();
  const speech = profile.read && window.speechSynthesis;
  const canDictate = recognitionSupported();
  let base = '';
  const dictation = canDictate ? createDictation({
    onText(finalText, interim) {
      const field = page.querySelector('textarea[data-draft]');
      if (!field) return;
      field.value = [base, finalText, interim].filter(Boolean).join(' ');
      session.drafts.set(current().item.id, field.value);
    },
    onState(state, message) {
      const mic = page.querySelector('[data-action=speak]');
      if (mic) {
        mic.setAttribute('aria-pressed', String(state === 'starting' || state === 'listening'));
        mic.dataset.state = state;
        mic.querySelector('span').textContent = state === 'listening' ? 'Stop' : state === 'starting' ? 'Wait…' : 'Speak';
      }
      const text = state === 'starting' ? 'Getting the mic ready…' : state === 'listening' ? 'Listening… say your answer.' : message;
      const near = page.querySelector('.mic-status');
      if (near) near.textContent = text; else status.textContent = text;
    },
  }) : null;
  const stopMic = () => dictation?.abort();

  // The help that belongs to the card on screen.
  const helpTarget = item => GRADED.has(item.type) || item.type === 'explain' ? item : null;
  const rungs = item => session.hints.get(item.id) ?? 0;
  function hintButton(item) {
    const target = helpTarget(item);
    if (!target) return '';
    const shown = rungs(item);
    if (shown >= RUNGS) return '';
    return `<button type="button" class="hint-btn" data-action="hint">${BULB}<span>${shown ? `Another hint <small>${shown + 1} of ${RUNGS}</small>` : 'Need a hint?'}</span></button>`;
  }

  const graphCanvas = () => '<canvas class="distance-graph" width="400" height="220" role="img" aria-label="Distance rises from zero to 6 metres at 2 seconds, to 18 metres at 5 seconds, then stays there until 7 seconds."></canvas>';

  function feedback(item, value, right) {
    const retried = session.missed.has(item.id);
    const reveal = item.type === 'mcq' ? item.options[item.answer] : item.type === 'order' ? item.answer.join(', ')
      : item.type === 'play' ? item.reveal ?? describePlay(item.play, playSolution(item.play)) : item.answer + (item.unit ? ' ' + item.unit : '');
    const verdict = right
      ? (retried ? (micro ? 'You worked it out! ⭐' : 'Correct on your second try.') : (micro ? 'Yes! ⭐' : 'Correct.'))
      : (micro ? 'Good try! The answer is ' : 'The answer: ') + esc(reveal) + '.';
    return `<p class="story-feedback${right ? ' yes' : ''}">${verdict} ${esc(item.why)}</p>`;
  }

  function questionBody(item, done, value) {
    let body = renderVisual(item.visual);
    const right = done && isCorrect(item, value);
    if (item.type === 'mcq') {
      const ruled = session.ruled.get(item.id) ?? new Set();
      body += `<div class="choices art-choices${micro ? ' kid-choices' : ''}" style="--n:${item.options.length}">${optionsHTML(item.options, esc, lesson.subject).map((art, i) => {
        const state = done && i === item.answer ? 'right' : done && i === value ? 'wrong' : ruled.has(i) ? 'ruled' : '';
        return `<button class="choice ${state}" data-option="${i}" ${done || ruled.has(i) ? 'disabled' : ''}${ruled.has(i) && !done ? ' aria-label="Ruled out: ' + esc(item.options[i]) + '"' : ''}>${art}</button>`;
      }).join('')}</div>`;
    } else if (item.type === 'number') {
      const draft = done ? String(value) : session.drafts.get(item.id) ?? '';
      const tried = !done && session.missed.has(item.id) ? `<p class="tried">You tried ${esc(session.missed.get(item.id))}. Have another go.</p>` : '';
      body += `${tried}<div class="number-answer"><output class="number-entry${done ? (right ? ' right' : ' wrong') : ''}" data-entry aria-live="polite">${esc(draft) || '?'}</output>${item.unit ? `<span class="unit">${esc(item.unit)}</span>` : ''}</div>${done ? '' : keypad()}`;
    } else if (item.type === 'order') {
      const slots = done ? value : session.drafts.get(item.id) ?? item.answer.map(() => null);
      const placed = new Set(slots.filter(i => i !== null));
      body += `<div class="order-area no-tapnav"><ol class="order-slots">${slots.map((chip, i) => `<li class="order-slot drop-zone${done ? (item.items[chip] === item.answer[i] ? ' right' : ' wrong') : ''}" data-slot="${i}">${chip === null ? '<span class="slot-hint">' + (i + 1) + '</span>' : `<button type="button" class="chip order-chip" data-chip="${chip}" ${done ? 'disabled' : ''}>${esc(item.items[chip])}</button>`}</li>`).join('')}</ol>
        ${done ? '' : `<div class="order-tray drop-zone" data-slot="tray">${item.items.map((text, i) => placed.has(i) ? '' : `<button type="button" class="chip order-chip" data-chip="${i}">${esc(text)}</button>`).join('')}</div>
        <button type="button" class="btn" data-action="check-order" ${slots.includes(null) ? 'disabled' : ''}>Check</button>`}</div>`;
    } else if (item.type === 'play') {
      body += `<div class="no-tapnav" data-play></div>${done ? '' : '<button type="button" class="btn play-check" data-action="check-play">Check</button>'}`;
    } else if (item.type === 'playground') {
      body += `<div class="pg-embed no-tapnav" data-playground></div>${done ? '' : '<button type="button" class="textbtn skip-play" data-action="skip-play">Skip for now</button>'}`;
    } else {
      body = `<label>Your explanation<textarea data-draft ${done ? 'readonly' : ''}>${esc(value ?? session.drafts.get(item.id) ?? '')}</textarea></label>`;
      if (done) body += `<p class="story-feedback"><b>A model answer</b><br>${esc(item.model)}</p>`;
      else body += `<div class="answer-tools">${canDictate ? '<button type="button" class="mic" data-action="speak" aria-pressed="false" aria-label="Speak your answer"><i aria-hidden="true"></i><span>Speak</span></button>' : '<p class="muted">Type your answer in the box.</p>'}<button type="button" class="btn" data-action="submit">Submit</button></div><p class="mic-status" role="status" aria-live="polite"></p>`;
    }
    if (done && GRADED.has(item.type)) body += feedback(item, value, right);
    else if (done && item.type === 'playground') {
      body += `<p class="story-feedback${value === 'solved' ? ' yes' : ''}">${value === 'solved' ? 'You did it! ⭐ ' + esc(item.why ?? '') : 'No problem. You can play any time from the map.'}</p>`;
    }
    if (!done) body += hintButton(item);
    return body;
  }

  function render(read = true) {
    const { section, item, index, count } = current();
    const value = session.answers.get(item.id);
    const done = session.answers.has(item.id);
    const alt = session.alternate.has(session.position);
    cleanupCard?.();
    cleanupCard = null;
    const right = done && isCorrect(item, value);
    // Learners who asked for hints before answering see the first one straight away.
    if (profile.hints && !done && helpTarget(item) && !rungs(item)) session.hints.set(item.id, 1);
    let title, body;
    switch (section) {
      case 'goal': title = 'By the end you can…'; body = list(item) + `<p class="muted">About ${lesson.estimatedMinutes} minutes</p>`; break;
      case 'words': title = 'Key words'; body = `<dl>${item.map(d => `<dt>${esc(d.term)}</dt><dd>${esc(d.meaning)}</dd>`).join('')}</dl>`; break;
      case 'concept':
        title = item.title;
        body = `${item.scene ? renderVisual({ kind: 'scene', name: item.scene }) : ''}<p>${esc(alt ? item.alt : item.body)}</p>${formula(item.math)}${typeof item.visual === 'object' ? renderVisual(item.visual) : ''}${item.visual === 'distance-graph' ? graphCanvas() : ''}${button('alt', alt ? 'Show original' : 'Explain it another way')}`;
        break;
      case 'examples':
        title = item.title;
        body = (item.scene ? renderVisual({ kind: 'scene', name: item.scene, steps: item.steps?.length }) : '')
          + (item.steps ? list(item.steps, 'ol') : '') + (item.body ? `<p>${esc(item.body)}</p>` : '') + renderVisual(item.visual) + (item.activityId ? button('activity', 'Try it →') : '');
        break;
      case 'test': title = item.q; body = questionBody(item, done, value); break;
      case 'summary':
        title = micro ? `You got ${score()} of ${graded.length} stars!` : `You scored ${score()} / ${graded.length}`;
        body = (micro ? `<div class="star-row" aria-hidden="true">${graded.map((_, i) => `<i class="${i < score() ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</div>` : '')
          + list(item.takeaways) + formula(item.formula);
        break;
    }
    const tag = section === 'examples' && !micro ? ({ problem: 'Worked problem', 'real-world': 'Real world', activity: 'Optional activity' })[item.kind] ?? label(section)
      : label(section);
    page.innerHTML = `<span class="tag-label">${tag}${count > 1 ? ' · ' + (index + 1) + ' of ' + count : ''}</span><h2 tabindex="-1">${esc(title)}</h2>${body}`;
    page.dataset.section = section;
    const graph = page.querySelector('canvas');
    if (graph) drawGraph(graph);
    guide();
    node.querySelector('[data-position]').textContent = micro ? `${session.position + 1} of ${session.cards.length}` : `${label(section)} · ${session.position + 1} of ${session.cards.length}`;
    const widths = fills(current(), used);
    node.querySelectorAll('.bars b').forEach((b, i) => { b.style.transform = `scaleX(${widths[i]})`; });
    node.querySelector('[data-action=back]').disabled = session.position === 0;
    next.textContent = session.position === session.cards.length - 1 ? 'Finish' : 'Next';
    next.setAttribute('aria-disabled', String(forwardLocked(session, current())));
    if (section === 'test' && !done && item.type === 'order') bindOrder(item);
    if (section === 'test' && item.type === 'play') {
      const control = mountPlay(page.querySelector('[data-play]'), item.play, {
        graded: true, locked: done, start: done ? value : session.drafts.get(item.id),
        onChange: state => session.drafts.set(item.id, state),
      });
      cleanupCard = () => control.destroy();
    }
    if (section === 'test' && item.type === 'playground') {
      cleanupCard = playground?.(page.querySelector('[data-playground]'), item, (id, layout) => {
        if (session.answers.has(item.id)) return;
        session.answers.set(item.id, 'solved');
        layouts.set(item.id, layout);
        buzz(15);
        setTimeout(() => { if (current().item === item) render(false); }, 1400);
      }, layouts.get(item.id));
    }
    status.textContent = '';
    announcement.textContent = '';
    page.scrollTop = 0;
    if (read) {
      page.querySelector('h2').focus({ preventScroll: true });
      if (speech) {
        const copy = page.cloneNode(true);
        copy.querySelectorAll('button,canvas,textarea').forEach(el => el.remove());
        say(copy.textContent.replace(/\s+/g, ' ').trim());
      }
    } else if (done) {
      const shown = page.querySelector('.story-feedback');
      if (!shown) return;
      page.classList.remove('cheer', 'shake'); void page.offsetWidth;
      if (micro) page.classList.add(right || value === 'solved' ? 'cheer' : GRADED.has(item.type) ? 'shake' : 'cheer');
      shown.scrollIntoView({ block: 'nearest' });
      next.focus({ preventScroll: true });
      announcement.textContent = shown.innerText;
    }
  }

  // What the tutor says under the card. A guiding question after a miss, or the latest hint, comes first.
  function guide() {
    const { section, item } = current();
    const done = session.answers.has(item.id);
    const right = done && isCorrect(item, session.answers.get(item.id));
    const value = session.answers.get(item.id);
    const target = helpTarget(item);
    const shown = rungs(item);
    // The newest help wins: a hint asked for after a miss replaces the guiding question about that miss.
    const missed = !done && session.missed.has(item.id) && shown <= (session.nudgedAt.get(item.id) ?? 0);
    let line, pose;
    if (target && !done && missed) {
      line = nudgeFor(item, session.missed.get(item.id), { misplaced: misplaced(item, session.missed.get(item.id)) });
      pose = 'thinking';
    } else if (target && !done && shown) {
      line = hintLadder(target)[shown - 1];
      pose = 'thinking';
    } else {
      const lines = micro
        ? { concept: 'Here’s the big idea.', examples: 'Watch how I do it.', test: done ? 'Nice work. On to the next one!' : 'You can do this!', summary: 'Look at all those stars!' }
        : { goal: 'Keep these targets in mind.', words: 'Try saying each term out loud.',
          concept: 'Picture what happens at each step.', examples: 'Follow the example one step at a time.',
          test: done ? 'Compare your reasoning with the explanation.' : 'Take a moment to think it through.', summary: 'Which idea will you remember tomorrow?' };
      line = section === 'test' && done && micro ? (right || value === 'solved' ? 'Brilliant!' : 'That’s OK. Mistakes help us learn.') : item.tutorLine ?? lines[section];
      pose = section === 'test' ? (done ? (right || value === 'solved' || item.type === 'explain' ? 'celebrating' : 'oops') : 'thinking')
        : section === 'summary' ? 'celebrating' : section === 'examples' ? 'pointing-down' : 'explaining';
    }
    node.querySelector('[data-guide]').innerHTML = dialogue(person, pose, person.name, `<p>${esc(line)}</p>`);
  }

  function showHint() {
    const { item } = current();
    const target = helpTarget(item);
    if (!target) return;
    const shown = Math.min(RUNGS, rungs(item) + 1);
    session.hints.set(item.id, shown);
    const help = page.querySelector('[data-action=hint]');
    const replacement = document.createElement('div');
    replacement.innerHTML = hintButton(item);
    if (help) help.replaceWith(...replacement.childNodes);
    const line = hintLadder(target)[shown - 1];
    node.querySelector('[data-guide]').innerHTML = dialogue(person, 'thinking', person.name, `<p>${esc(line)}</p>`);
    announcement.textContent = `${person.name}: ${line}`;
    sfx('pick');
    page.querySelector('[data-action=hint]')?.focus({ preventScroll: true });
  }

  function submitAnswer(item, value) {
    const outcome = submit(session, item, value);
    if (!outcome) return;
    const ok = outcome.result === 'right';
    if (outcome.first) answer(item, answerText(item, value), ok);
    sfx(ok ? 'right' : 'wrong');
    buzz(ok ? 12 : [8, 40, 8]);
    hush();
    if (outcome.result === 'retry') {
      render(false);
      page.classList.remove('shake'); void page.offsetWidth; page.classList.add('shake');
      const line = node.querySelector('[data-guide] p')?.textContent ?? '';
      announcement.textContent = `Not quite. ${person.name} asks: ${line}`;
      page.querySelector('.choice:not([disabled]), [data-key], [data-action=check-order], [data-action=check-play]')?.focus({ preventScroll: true });
      return;
    }
    render(false);
  }

  function bindOrder(item) {
    let picked = null;
    const slots = () => session.drafts.get(item.id) ?? item.answer.map(() => null);
    const place = (chip, slot) => {
      const next = slots().map(c => c === chip ? null : c);
      if (slot !== 'tray') next[Number(slot)] = chip;
      session.drafts.set(item.id, next);
      buzz(6);
      render(false);
    };
    cleanupCard = dragArea(page.querySelector('.order-area'), {
      itemSelector: '[data-chip]', zoneSelector: '[data-slot]',
      onDrop: (chip, zone) => place(Number(chip.dataset.chip), zone ? zone.dataset.slot : 'tray'),
      onPick(chip, zone) {
        if (chip) { picked = Number(chip.dataset.chip); page.querySelectorAll('[data-chip]').forEach(c => c.classList.toggle('picked', c === chip)); return; }
        if (zone && picked !== null) place(picked, zone.dataset.slot);
      },
    });
  }

  function typeDigit(key) {
    const item = current().item;
    if (item.type !== 'number' || session.answers.has(item.id)) return;
    let draft = session.drafts.get(item.id) ?? '';
    if (key === 'ok') {
      if (!draft) { status.textContent = 'Tap the numbers to type your answer.'; return; }
      submitAnswer(item, draft); return;
    }
    draft = key === 'del' ? draft.slice(0, -1) : (draft + key).replace(/^0+(?=\d)/, '').slice(0, 6);
    session.drafts.set(item.id, draft);
    const entry = page.querySelector('[data-entry]');
    entry.textContent = draft || '?';
    entry.classList.remove('bump'); void entry.offsetWidth; entry.classList.add('bump');
  }

  function go(direction) {
    const result = move(session, direction);
    if (result === 'locked') {
      const { item } = current();
      status.textContent = { mcq: 'Pick an answer to continue.', number: 'Type your answer and tap ✓.', order: 'Put them in order, then tap Check.', play: 'Move the pieces, then tap Check.', playground: 'Solve it, or tap Skip for now.' }[item.type] ?? 'Submit your explanation to continue.';
      return;
    }
    stopMic();
    next.classList.remove('ready');
    if (result === 'finished') finish(score(), graded.length);
    else { sfx('swish'); render(); }
  }
  function listen() {
    if (!dictation) return;
    if (dictation.active) { dictation.stop(); return; }
    base = page.querySelector('textarea[data-draft]')?.value.trim() ?? '';
    dictation.start();
  }
  node.oninput = e => {
    if (!e.target.matches('[data-draft]')) return;
    if (dictation?.active) dictation.abort(); // typing takes over from the mic
    session.drafts.set(current().item.id, e.target.value);
  };
  node.onclick = e => {
    const target = e.target.closest('button');
    const item = current().item;
    if (!target) {
      // Steps under a scene jump the scene to their stage (scenes.mjs), so they are not page turns.
      if (!page.contains(e.target) || e.target.closest('textarea,input,label,a,select,.no-tapnav,.vis,.scene,.scene + ol,.keypad') || window.getSelection()?.toString()) return;
      const rect = page.getBoundingClientRect();
      go(e.clientX - rect.left < rect.width * .35 ? -1 : 1);
    } else if (target.hasAttribute('data-option') && !session.answers.has(item.id)) {
      submitAnswer(item, Number(target.dataset.option));
    } else if (target.dataset.key) {
      typeDigit(target.dataset.key);
    } else if (target.closest('[data-playground],.order-area,.scene') && !target.dataset.action) {
      // handled by the playground, the order question or the scene
    } else switch (target.dataset.action) {
      case 'exit': exit(); break;
      case 'next': go(1); break;
      case 'back': go(-1); break;
      case 'activity': activity(item.activityId); break;
      case 'alt':
        if (session.alternate.has(session.position)) session.alternate.delete(session.position);
        else session.alternate.add(session.position);
        render(); break;
      case 'hint': showHint(); break;
      case 'check-order': submitAnswer(item, session.drafts.get(item.id)); break;
      case 'check-play': {
        const state = session.drafts.get(item.id) ?? initialPlay(item.play);
        if (!checkPlay(item.play, state).progress && !(item.play.kind === 'hop' || item.play.kind === 'track')) { status.textContent = 'Drag the pieces first, then tap Check.'; break; }
        submitAnswer(item, state); break;
      }
      case 'sound': {
        const on = toggleSound?.();
        target.setAttribute('aria-pressed', String(on));
        target.innerHTML = on ? SPEAKER_ON : SPEAKER_OFF;
        if (on) sfx('unlock');
        break;
      }
      case 'skip-play': session.answers.set(item.id, 'skipped'); render(false); break;
      case 'speak': listen(); break;
      case 'submit': {
        const send = async () => {
          if (dictation?.active) { target.disabled = true; await dictation.stop(); target.disabled = false; }
          if (current().item !== item) return;
          const value = page.querySelector('textarea').value.trim();
          if (!value) { const near = page.querySelector('.mic-status'); (near ?? status).textContent = 'Say or type your answer first.'; return; }
          session.answers.set(item.id, value);
          render(false);
        };
        send(); break;
      }
    }
  };
  function key(e) {
    if (e.target.closest('textarea,input,select,[contenteditable=true],[data-play] [role=spinbutton]') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (['ArrowLeft', 'ArrowRight'].includes(e.key)) { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); return; }
    if (current().item.type === 'number') {
      if (/^\d$/.test(e.key)) { e.preventDefault(); typeDigit(e.key); }
      else if (e.key === 'Backspace') { e.preventDefault(); typeDigit('del'); }
      else if (e.key === 'Enter') { e.preventDefault(); typeDigit('ok'); }
    }
  }
  document.addEventListener('keydown', key);
  render();
  return () => { stopMic(); hush(); cleanupCard?.(); document.removeEventListener('keydown', key); };
}
