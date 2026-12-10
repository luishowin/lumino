import { balanceMarkup, bindBalanceWorkshop, challengeComplete, createTrial } from './balance-workshop.mjs?v=78';
import { escapeHTML as esc } from './profile.mjs?v=89';
import { createDictation, recognitionSupported, say, hush } from './speech.mjs?v=1';
import { renderVisual } from './visuals.mjs?v=90';
import { optionsHTML } from './option-art.mjs?v=91';
import { dragArea, buzz } from './playground/core.mjs?v=89';
import { mountPlay } from './play/play.mjs?v=90';
import { check as checkPlay, describe as describePlay, initial as initialPlay, solution as playSolution } from './play/rules.mjs?v=89';
import { sfx } from './sound.mjs?v=89';

export const sections = ['Play', 'Goal', 'Definitions', 'Concept', 'Examples', 'Test', 'Summary', 'Sandbox'];
// Micro lessons (ages 7–11) skip goals and key words, and only end in a playground when they have one.
const KID_SECTIONS = ['Let’s play', '', '', 'Learn', 'Watch me', 'Your turn', 'Stars', 'Play'];
export const GRADED = new Set(['mcq', 'number', 'order', 'play']);
const ALL = sections.map((_, i) => i);

export function storySession(lesson) {
  const micro = lesson.kind === 'micro';
  const hasBalance = lesson.intro.activityId === 'balance-workshop';
  // Every lesson opens with something to do: a hands-on play activity (or the balance workshop), then the teaching.
  const intro = hasBalance ? [{ balanceMode: 'play' }, { balanceMode: 'challenge' }]
    : lesson.play ? [{ id: lesson.id + '-play', opener: lesson.play, hook: lesson.intro.hook, tutorLine: lesson.intro.tutorLine }] : [lesson.intro];
  const groups = micro
    ? [intro, [], [], lesson.concept, lesson.examples ?? [], lesson.quiz, [lesson.summary], lesson.playground ? [lesson.playground] : []]
    : [intro, [lesson.goal], [lesson.definitions], lesson.concept, lesson.examples, lesson.quiz, [lesson.summary], [hasBalance ? { balanceMode: 'play' } : {}]];
  const cards = groups.flatMap((items, section) => items.map((item, index) => ({ item, section, index, count: items.length })));
  const used = groups.flatMap((items, section) => items.length ? [section] : []);
  const balance = hasBalance ? { play: createTrial(), challenge: createTrial() } : null;
  return { cards, used, position: 0, answers: new Map(), drafts: new Map(), alternate: new Set(), balance, played: new Map(), plays: new Map() };
}

function forwardLocked(session, card) {
  return (card.section === 5 && !session.answers.has(card.item.id))
    || (card.item.opener && !session.played?.has(card.item.id))
    || (card.item.balanceMode === 'challenge' && !challengeComplete(session.balance.challenge));
}

export function fills({ section, index, count }, used = ALL) {
  return used.map(i => i < section ? 1 : i > section ? 0 : (index + 1) / count);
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

export function move(session, direction) {
  const card = session.cards[session.position];
  if (direction > 0 && forwardLocked(session, card)) return 'locked';
  if (session.position + direction >= session.cards.length) return 'finished';
  session.position = Math.max(0, session.position + direction);
  return 'moved';
}

const list = (items, tag = 'ul') => `<${tag}>${items.map(s => `<li>${esc(s)}</li>`).join('')}</${tag}>`;
const formula = s => s ? `<div class="ex">${esc(s)}</div>` : '';
const button = (action, label) => `<button type="button" class="textbtn" data-action="${action}">${label}</button>`;
const SPEAKER = '<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/>';
const SPEAKER_ON = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPEAKER}<path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const SPEAKER_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true">${SPEAKER}<path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
const keypad = () => `<div class="keypad" role="group" aria-label="Number pad">${KEYS.map(k =>
  `<button type="button" data-key="${k}" class="${k === 'ok' ? 'key-ok' : k === 'del' ? 'key-del' : ''}" aria-label="${k === 'del' ? 'Delete' : k === 'ok' ? 'Check' : k}">${k === 'del' ? '⌫' : k === 'ok' ? '✓' : k}</button>`).join('')}</div>`;

export function mountStory(node, lesson, session, { person, dialogue, profile, hint, answer, activity, exit, finish, drawGraph, playground, toggleSound }) {
  const micro = lesson.kind === 'micro';
  const names = micro ? KID_SECTIONS : sections;
  const used = session.used ?? ALL;
  node.classList.toggle('kid', micro);
  const soundButton = on => `<button type="button" class="sound-toggle" data-action="sound" aria-pressed="${on}" aria-label="Sound">${on ? SPEAKER_ON : SPEAKER_OFF}</button>`;
  node.innerHTML = `<header class="topline">${button('exit', micro ? '× Exit' : '× Exit lesson')}<span data-position></span>${toggleSound ? soundButton(profile.sfx !== false) : ''}</header>
    <div class="bars" aria-hidden="true">${used.map(() => '<i><b></b></i>').join('')}</div>
    <article class="lesson-card story-page" data-page></article><div data-guide></div>
    <div class="story-nav"><button class="btn secondary" data-action="back">Back</button><button class="btn" data-action="next">Next</button></div>
    <p class="story-status" role="status" aria-live="polite"></p><span class="sr" data-announcement aria-live="polite"></span>`;
  const page = node.querySelector('[data-page]');
  const status = node.querySelector('[role=status]');
  const announcement = node.querySelector('[data-announcement]');
  const next = node.querySelector('[data-action=next]');
  const current = () => session.cards[session.position];
  const graded = lesson.quiz.filter(q => GRADED.has(q.type));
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

  function render(read = true) {
    const { section, item, index, count } = current();
    const value = session.answers.get(item.id);
    const done = session.answers.has(item.id);
    const alt = session.alternate.has(session.position);
    cleanupCard?.();
    cleanupCard = null;
    const right = done && isCorrect(item, value);
    const lines = ['Let’s start with a puzzle.', 'Keep these targets in mind.', 'Try saying each term out loud.',
      'Picture what happens at each step.', 'Follow the example one step at a time.',
      done ? 'Compare your reasoning with the explanation.' : 'Take a moment to think it through.',
      'Which idea will you remember tomorrow?', 'Finish here to save your result.'];
    const balanceMode = item.balanceMode;
    let title, body;
    if (balanceMode) {
      title = balanceMode === 'challenge' ? 'Keep the balance level' : 'Balance Workshop';
      const prompt = balanceMode === 'challenge'
        ? 'Predict what happens if you take one unit off the left pan. Then isolate the crate.'
        : 'Add or remove a unit. What happens to the balance?';
      body = `<p>${prompt}</p>${balanceMarkup(balanceMode === 'challenge')}`;
    } else if (item.opener) {
      const played = session.played.get(item.id);
      title = lesson.title;
      body = `<p class="play-prompt">${esc(item.opener.prompt ?? item.hook)}</p>${item.opener.kind === 'balance' ? '<div class="pg-embed no-tapnav" data-playground></div>' : '<div class="no-tapnav" data-play></div>'}`;
      if (played) body += `<p class="story-feedback${played === 'solved' ? ' yes' : ''}">${played === 'solved' ? (micro ? 'You did it! ⭐ ' : 'Solved. ') + esc(item.opener.why ?? '') : 'No problem. Let’s learn how it works.'}</p>`;
      else body += '<button type="button" class="textbtn play-skip" data-action="skip-opener" hidden>Skip for now</button>';
    } else switch (section) {
      case 0: title = lesson.title; body = `<p>${esc(item.hook)}</p>${renderVisual(item.visual)}`; break;
      case 1: title = 'By the end you can…'; body = list(item) + `<p class="muted">About ${lesson.estimatedMinutes} minutes</p>`; break;
      case 2: title = 'Key words'; body = `<dl>${item.map(d => `<dt>${esc(d.term)}</dt><dd>${esc(d.meaning)}</dd>`).join('')}</dl>`; break;
      case 3:
        title = item.title;
        body = `<p>${esc(alt ? item.alt : item.body)}</p>${formula(item.math)}${typeof item.visual === 'object' ? renderVisual(item.visual) : ''}${item.visual === 'distance-graph' ? '<canvas class="distance-graph" width="400" height="220" role="img" aria-label="Distance rises from zero to 6 metres at 2 seconds, to 18 metres at 5 seconds, then stays there until 7 seconds."></canvas>' : ''}${button('alt', alt ? 'Show original' : 'Explain it another way')}`;
        break;
      case 4:
        title = item.title;
        body = (item.steps ? list(item.steps, 'ol') : '') + (item.body ? `<p>${esc(item.body)}</p>` : '') + renderVisual(item.visual) + (item.activityId ? button('activity', 'Try it →') : '');
        break;
      case 5:
        title = item.q;
        body = renderVisual(item.visual);
        if (item.type === 'mcq') {
          body += `<div class="choices art-choices${micro ? ' kid-choices' : ''}" style="--n:${item.options.length}">${optionsHTML(item.options, esc, lesson.subject).map((art, i) => `<button class="choice ${done && i === item.answer ? 'right' : done && i === value ? 'wrong' : ''}" data-option="${i}" ${done ? 'disabled' : ''}>${art}</button>`).join('')}</div>`;
        } else if (item.type === 'number') {
          const draft = done ? String(value) : session.drafts.get(item.id) ?? '';
          body += `<div class="number-answer"><output class="number-entry${done ? (right ? ' right' : ' wrong') : ''}" data-entry aria-live="polite">${esc(draft) || '?'}</output>${item.unit ? `<span class="unit">${esc(item.unit)}</span>` : ''}</div>${done ? '' : keypad()}`;
        } else if (item.type === 'order') {
          const slots = done ? value : session.drafts.get(item.id) ?? item.answer.map(() => null);
          const used = new Set(slots.filter(i => i !== null));
          body += `<div class="order-area no-tapnav"><ol class="order-slots">${slots.map((chip, i) => `<li class="order-slot drop-zone${done ? (item.items[chip] === item.answer[i] ? ' right' : ' wrong') : ''}" data-slot="${i}">${chip === null ? '<span class="slot-hint">' + (i + 1) + '</span>' : `<button type="button" class="chip order-chip" data-chip="${chip}" ${done ? 'disabled' : ''}>${esc(item.items[chip])}</button>`}</li>`).join('')}</ol>
            ${done ? '' : `<div class="order-tray drop-zone" data-slot="tray">${item.items.map((label, i) => used.has(i) ? '' : `<button type="button" class="chip order-chip" data-chip="${i}">${esc(label)}</button>`).join('')}</div>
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
        if (done && GRADED.has(item.type)) {
          const reveal = item.type === 'mcq' ? item.options[item.answer] : item.type === 'order' ? item.answer.join(', ')
            : item.type === 'play' ? item.reveal ?? describePlay(item.play, playSolution(item.play)) : item.answer + (item.unit ? ' ' + item.unit : '');
          body += `<p class="story-feedback${right ? ' yes' : ''}">${right ? (micro ? 'Yes! ⭐' : 'Correct.') : (micro ? 'Good try! The answer is ' : 'Correct answer: ') + esc(reveal) + '.'} ${esc(item.why)}</p>`;
        } else if (done && item.type === 'playground') {
          body += `<p class="story-feedback${value === 'solved' ? ' yes' : ''}">${value === 'solved' ? 'You did it! ⭐ ' + esc(item.why ?? '') : 'No problem. You can play any time from the map.'}</p>`;
        }
        if (!done && item.type !== 'playground') body += profile.hints ? `<p class="muted">${esc(item.hint ?? hint)}</p>` : button('hint', 'Give me a hint');
        break;
      case 6:
        title = micro ? `You got ${score()} of ${graded.length} stars!` : `You scored ${score()} / ${graded.length}`;
        body = (micro ? `<div class="star-row" aria-hidden="true">${graded.map((_, i) => `<i class="${i < score() ? 'on' : ''}" style="--i:${i}"></i>`).join('')}</div>` : '') + list(item.takeaways) + formula(item.formula);
        break;
      case 7:
        title = micro ? `Play: ${item.title}` : 'Sandbox';
        body = micro ? `<p>${esc(item.body ?? 'Try it yourself in the playground.')}</p><button class="btn" data-action="open-playground">Open ${esc(item.title)}</button>` : '<button class="btn" disabled>Coming soon</button>';
        break;
    }
    const tag = item.opener ? (micro ? 'Let’s play' : 'Play first') : balanceMode && section === 0 ? (balanceMode === 'challenge' ? 'Challenge' : 'Playground') : section === 5 ? (micro ? 'Your turn' : 'Test your understanding') : section === 4 ? (micro ? 'Watch me' : ({ problem: 'Worked problem', 'real-world': 'Real world', activity: 'Optional activity' })[item.kind]) : names[section];
    page.innerHTML = `<span class="tag-label">${tag}${count > 1 ? ' · ' + (index + 1) + ' of ' + count : ''}</span><h2 tabindex="-1">${esc(title)}</h2>${body}`;
    const graph = page.querySelector('canvas');
    if (graph) drawGraph(graph);
    if (micro) lines.splice(0, lines.length, 'Let’s go!', '', '', 'Here’s the big idea.', 'Watch how I do it.',
      done ? 'Nice work. On to the next one!' : 'You can do this!', 'Look at all those stars!', 'Let’s play!');
    const line = balanceMode === 'challenge' ? 'Try a move on both sides once the beam is level.'
      : balanceMode === 'play' ? 'Try changing one pan first. What do you notice?'
      : item.opener ? (session.played.get(item.id) === 'solved' ? item.opener.bridge ?? 'You did it! Now let’s see why it works.' : item.opener.tutorLine ?? item.tutorLine ?? 'Drag the pieces to solve it!')
      : section === 5 && done && micro ? (right || value === 'solved' ? 'Brilliant!' : 'That’s OK. Mistakes help us learn.') : item.tutorLine ?? lines[section];
    const pose = item.opener ? (session.played.get(item.id) === 'solved' ? 'celebrating' : 'pointing-down') : section === 5 ? (done ? (right || value === 'solved' || item.type === 'explain' ? 'celebrating' : 'oops') : 'thinking')
      : section === 0 ? 'greeting' : section >= 6 ? 'celebrating' : section === 4 ? 'pointing-down' : 'explaining';
    node.querySelector('[data-guide]').innerHTML = dialogue(person, pose, person.name, `<p>${esc(line)}</p>`);
    node.querySelector('[data-position]').textContent = micro ? `${session.position + 1} of ${session.cards.length}` : `${balanceMode ? tag : sections[section]} · ${session.position + 1} of ${session.cards.length}`;
    const widths = fills(current(), used);
    node.querySelectorAll('.bars b').forEach((b, i) => { b.style.transform = `scaleX(${widths[i]})`; });
    node.querySelector('[data-action=back]').disabled = session.position === 0;
    next.textContent = session.position === session.cards.length - 1 ? 'Finish' : 'Next';
    const updateNext = () => next.setAttribute('aria-disabled', String(forwardLocked(session, current())));
    updateNext();
    if (balanceMode) {
      bindBalanceWorkshop(page.querySelector('[data-balance-workshop]'), session.balance[balanceMode], {
        challenge: balanceMode === 'challenge',
        onProgress: updateNext,
      });
    }
    if (section === 5 && !done && item.type === 'order') bindOrder(item);
    if (item.opener) bindOpener(item);
    if (section === 5 && item.type === 'play') {
      const control = mountPlay(page.querySelector('[data-play]'), item.play, {
        graded: true, locked: done, start: done ? value : session.drafts.get(item.id),
        onChange: state => session.drafts.set(item.id, state),
      });
      cleanupCard = () => control.destroy();
    }
    if (section === 5 && item.type === 'playground') {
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
      const feedback = page.querySelector('.story-feedback');
      if (!feedback) return;
      page.classList.remove('cheer', 'shake'); void page.offsetWidth;
      if (micro) page.classList.add(right || value === 'solved' ? 'cheer' : GRADED.has(item.type) ? 'shake' : 'cheer');
      feedback.scrollIntoView({ block: 'nearest' });
      next.focus({ preventScroll: true });
      announcement.textContent = feedback.innerText;
    }
  }

  function bindOpener(item) {
    const id = item.id;
    const solvedNow = () => {
      if (session.played.has(id)) return;
      session.played.set(id, 'solved');
      next.setAttribute('aria-disabled', 'false');
      next.classList.add('ready');
      // Let the confetti and jingle play, then show the explanation.
      setTimeout(() => { if (current().item === item) { render(false); next.classList.add('ready'); } }, 1200);
    };
    let misses = 0, timer = 0;
    const skip = page.querySelector('[data-action=skip-opener]');
    const offerSkip = () => { if (skip) skip.hidden = false; };
    if (item.opener.kind === 'balance') {
      cleanupCard = playground?.(page.querySelector('[data-playground]'), { challenge: item.opener.challenge }, (_, layout) => {
        layouts.set(id, layout);
        solvedNow();
      }, layouts.get(id));
    } else {
      const done = session.played.has(id);
      const control = mountPlay(page.querySelector('[data-play]'), item.opener, {
        locked: done, start: session.plays.get(id),
        onChange: state => session.plays.set(id, state),
        onSolved: solvedNow,
        onMiss: () => { if (++misses >= 3) offerSkip(); },
      });
      cleanupCard = () => control.destroy();
    }
    if (!session.played.has(id)) {
      timer = setTimeout(offerSkip, 25000);
      const stop = cleanupCard;
      cleanupCard = () => { clearTimeout(timer); stop?.(); };
    }
  }

  function submitAnswer(item, value) {
    if (session.answers.has(item.id)) return;
    session.answers.set(item.id, value);
    const ok = isCorrect(item, value);
    sfx(ok ? 'right' : 'wrong');
    answer(item, answerText(item, value), ok);
    buzz(ok ? 12 : [8, 40, 8]);
    hush();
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
      status.textContent = item.balanceMode === 'challenge' ? 'Isolate the crate while keeping the beam level.'
        : item.opener ? 'Finish the activity first, or tap Skip for now.'
        : { mcq: 'Pick an answer to continue.', number: 'Type your answer and tap ✓.', order: 'Put them in order, then tap Check.', play: 'Move the pieces, then tap Check.', playground: 'Solve it, or tap Skip for now.' }[item.type] ?? 'Submit your explanation to continue.';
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
    if (e.target.closest('[data-balance-workshop]')) return;
    const target = e.target.closest('button');
    const item = current().item;
    if (!target) {
      if (!page.contains(e.target) || e.target.closest('textarea,input,label,a,select,.no-tapnav,.vis,.keypad') || window.getSelection()?.toString()) return;
      const rect = page.getBoundingClientRect();
      go(e.clientX - rect.left < rect.width * .35 ? -1 : 1);
    } else if (target.hasAttribute('data-option') && !session.answers.has(item.id)) {
      submitAnswer(item, Number(target.dataset.option));
    } else if (target.dataset.key) {
      typeDigit(target.dataset.key);
    } else if (target.closest('[data-playground],.order-area') && !target.dataset.action) {
      // handled by the playground or the order question
    } else switch (target.dataset.action) {
      case 'exit': exit(); break;
      case 'next': go(1); break;
      case 'back': go(-1); break;
      case 'activity': activity(item.activityId); break;
      case 'alt':
        if (session.alternate.has(session.position)) session.alternate.delete(session.position);
        else session.alternate.add(session.position);
        render(); break;
      case 'hint': status.textContent = item.hint ?? hint; break;
      case 'check-order': submitAnswer(item, session.drafts.get(item.id)); break;
      case 'check-play': {
        const state = session.drafts.get(item.id) ?? initialPlay(item.play);
        if (!checkPlay(item.play, state).progress && !(item.play.kind === 'hop' || item.play.kind === 'track')) { status.textContent = 'Drag the pieces first, then tap Check.'; break; }
        submitAnswer(item, state); break;
      }
      case 'skip-opener': session.played.set(item.id, 'skipped'); render(false); break;
      case 'sound': {
        const on = toggleSound?.();
        target.setAttribute('aria-pressed', String(on));
        target.innerHTML = on ? SPEAKER_ON : SPEAKER_OFF;
        if (on) sfx('unlock');
        break;
      }
      case 'skip-play': session.answers.set(item.id, 'skipped'); render(false); break;
      case 'open-playground': activity(item.id); break;
      case 'speak': listen(); break;
      case 'submit': {
        const submit = async () => {
          if (dictation?.active) { target.disabled = true; await dictation.stop(); target.disabled = false; }
          if (current().item !== item) return;
          const value = page.querySelector('textarea').value.trim();
          if (!value) { const near = page.querySelector('.mic-status'); (near ?? status).textContent = 'Say or type your answer first.'; return; }
          session.answers.set(item.id, value);
          render(false);
        };
        submit(); break;
      }
    }
  };
  function key(e) {
    if (e.target.closest('textarea,input,select,[contenteditable=true],[data-balance-workshop]') || e.altKey || e.ctrlKey || e.metaKey) return;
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
