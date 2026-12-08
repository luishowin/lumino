import { say, hush } from './speech.mjs?v=1';
import { tutorPose } from './tutor-poses.mjs?v=69';

// A short, tap-to-continue welcome for 7–11 year olds. Nothing advances on its own,
// every screen has one clear action, and the tutor reads each line aloud.

const ICON = name => `../assets/ui-icons/${name}.webp`;
const TUTORS = {
  charles: { name: 'Charles', like: 'Loves building things', hi: 'Yay! Let’s build some big ideas together!' },
  linda: { name: 'Linda', like: 'Loves solving puzzles', hi: 'Great pick! Let’s crack some puzzles together!' },
};
const AVATARS = ['mint', 'banana', 'coral', 'sky'];
const SUBJECTS = [
  { id: 'math', name: 'Maths', ready: true },
  { id: 'physics', name: 'Physics' },
  { id: 'chemistry', name: 'Chemistry' },
  { id: 'biology', name: 'Biology' },
  { id: 'english', name: 'English' },
];
const LEVELS = ['beginner', 'beginner-plus', 'intermediate', 'advanced'];

const stars = (rows, cols) => `<div class="star-grid" style="--cols:${cols}" aria-label="${rows} rows of ${cols} stars">${
  `<img src="${ICON('star')}" alt="">`.repeat(rows * cols)}</div>`;
const bar = (filled, parts) => `<span class="frac-bar" style="--parts:${parts}" aria-hidden="true">${
  Array.from({ length: parts }, (_, i) => `<i class="${i < filled ? 'on' : ''}"></i>`).join('')}</span>`;

// Each puzzle is one step up the Cambridge Primary stages (3 → 6).
export const WARMUP = [
  { q: 'How many stars?', visual: stars(3, 4), options: ['10', '12', '14'], answer: 1, reveal: '3 rows of 4 make 12.' },
  { q: 'What is 46 + 30?', options: ['76', '49', '86'], answer: 0, reveal: '46 + 30 = 76. Add 3 tens.' },
  { q: 'Which bar shows three quarters?', options: [bar(2, 4), bar(3, 4), bar(1, 3)], labels: ['two quarters', 'three quarters', 'one third'], answer: 1, reveal: '3 of the 4 parts are full.' },
  { q: '0.5 is the same as…', options: ['½', '⅕', '5'], answer: 0, reveal: '0.5 is one half.' },
];

/** Level from the warm-up: how many puzzles in a row the learner got right. */
export const placement = streak => LEVELS[Math.max(0, Math.min(LEVELS.length - 1, streak - 1))];

const STEPS = ['hello', 'buddy', 'you', 'subject', 'warmup', 'ready'];

export function mountOnboarding(host, preferences, { onTutor, onSubject, onLevel, onProfile = () => {}, onFinish }) {
  const controller = new AbortController();
  const { signal } = controller;
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<link rel="stylesheet" href="./onboarding.css?v=69">
    <div class="welcome" role="region" aria-label="Welcome to Lumino">
      <div class="specks" aria-hidden="true"></div>
      <header class="top">
        <button type="button" class="round" data-act="back" aria-label="Back">←</button>
        <div class="dots" aria-hidden="true">${STEPS.map(() => '<i></i>').join('')}</div>
        <button type="button" class="round" data-act="sound" aria-pressed="true" aria-label="Read aloud"></button>
      </header>
      <main class="body" id="body"></main>
      <div class="ground" aria-hidden="true"></div>
    </div>
    <div class="sr" id="live" aria-live="polite"></div>`;
  const $ = s => root.querySelector(s);
  const body = $('#body');
  const live = $('#live');
  const soundButton = $('[data-act=sound]');
  const canSpeak = 'speechSynthesis' in window;
  if (!canSpeak) soundButton.hidden = true;
  if (preferences.reduceMotion) $('.welcome').classList.add('calm');

  const S = {
    step: 'hello',
    tutor: preferences.tutor || 'charles',
    name: preferences.name || '',
    avatar: AVATARS.includes(preferences.avatar) ? preferences.avatar : 'mint',
    subject: preferences.subject || null,
    level: preferences.level || null,
    puzzle: 0, streak: 0, picked: null,
    sound: canSpeak, gesture: false,
  };
  if (S.level && S.subject) S.step = 'ready';
  else if (S.subject) S.step = S.subject === 'math' ? 'warmup' : 'ready';
  else if (preferences.tutor) S.step = 'subject';

  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const tutorName = () => TUTORS[S.tutor].name;
  const speak = line => { if (S.sound && S.gesture) say(line.replace(/[👋⭐🎉]/gu, '')); };

  function bubble(line, pose, who = S.tutor) {
    return `<div class="bubble">${tutorPose(who, pose, 'portrait')}
      <div class="panel"><span class="who">${TUTORS[who].name}</span><p>${esc(line)}</p>
      ${canSpeak ? '<button type="button" class="again" data-act="again" aria-label="Hear it again">🔊</button>' : ''}</div></div>`;
  }

  let line = '', shown = '';
  function show(html, spoken, label) {
    line = spoken;
    const key = S.step + S.puzzle;
    body.classList.toggle('still', key === shown);
    shown = key;
    body.innerHTML = html;
    body.scrollTop = 0;
    const index = STEPS.indexOf(S.step);
    root.querySelectorAll('.dots i').forEach((dot, i) => dot.className = i < index ? 'done' : i === index ? 'now' : '');
    $('[data-act=back]').style.visibility = index > 0 && S.step !== 'ready' ? 'visible' : 'hidden';
    live.textContent = label;
    speak(spoken);
    body.querySelector('h1')?.focus({ preventScroll: true });
  }

  const screens = {
    hello() {
      show(`<h1 class="hd" tabindex="-1">Hi there! 👋</h1>
        <p class="lead">We’re Charles and Linda.<br>Let’s go on a learning adventure!</p>
        <div class="duo">${tutorPose('charles', 'greeting', 'duo-pose')}${tutorPose('linda', 'greeting', 'duo-pose')}</div>
        <button type="button" class="cta big" data-act="next">Hi!</button>`,
      'Hi there! We are Charles and Linda. Let’s go on a learning adventure!', 'Hi there! We’re Charles and Linda.');
    },
    buddy() {
      show(`<h1 class="hd" tabindex="-1">Who do you want to learn with?</h1>
        <div class="buddies" role="group" aria-label="Pick your buddy">${Object.entries(TUTORS).map(([id, t]) => `
          <button type="button" class="buddy" data-tutor="${id}" aria-pressed="${S.tutor === id}">
            ${tutorPose(id, S.tutor === id ? 'encouraging' : 'greeting', 'buddy-pose')}
            <b>${t.name}</b><small>${t.like}</small></button>`).join('')}</div>
        <button type="button" class="cta big" data-act="next">Learn with ${tutorName()}!</button>`,
      'Who do you want to learn with? Tap one of us!', 'Who do you want to learn with?');
    },
    you() {
      show(`<h1 class="hd" tabindex="-1">What should we call you?</h1>
        <input class="name" id="name" type="text" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Your name" value="${esc(S.name)}" aria-label="Your name">
        <p class="label">Pick your look</p>
        <div class="avatars" role="group" aria-label="Pick your look">${AVATARS.map(a => `
          <button type="button" class="avatar" data-avatar="${a}" aria-pressed="${S.avatar === a}" aria-label="${a} hoodie"><img src="${ICON('avatar-' + a)}" alt=""></button>`).join('')}</div>
        <button type="button" class="cta big" data-act="next">That’s me!</button>`,
      'What should we call you? Type your name, and pick your look.', 'What should we call you?');
    },
    subject() {
      const [maths, ...rest] = SUBJECTS;
      show(`<h1 class="hd" tabindex="-1">What do you want to explore first?</h1>
        <button type="button" class="subject hero" data-subject="${maths.id}">
          <img src="${ICON(maths.id)}" alt=""><span><b>${maths.name}</b><small>Ready to play!</small></span><em class="sticker">New</em></button>
        <p class="label">Sneak peeks</p>
        <div class="peeks">${rest.map(s => `<button type="button" class="subject" data-subject="${s.id}">
          <img src="${ICON(s.id)}" alt=""><b>${s.name}</b></button>`).join('')}</div>`,
      'What do you want to explore first? Maths is ready to play!', 'What do you want to explore first?');
    },
    warmup() {
      const p = WARMUP[S.puzzle];
      const done = S.picked !== null;
      const right = S.picked === p.answer;
      const feedback = !done ? '' : right ? `<p class="feedback yes">Yes! ⭐ ${esc(p.reveal)}</p>` : `<p class="feedback">Good try! ${esc(p.reveal)}</p>`;
      show(`<p class="kicker">Warm-up · ${S.puzzle + 1} of ${WARMUP.length}</p>
        <h1 class="hd" tabindex="-1">${esc(p.q)}</h1>${p.visual ?? ''}
        <div class="answers${p.labels ? ' pictures' : ''}">${p.options.map((o, i) => `
          <button type="button" class="answer${done && i === p.answer ? ' right' : ''}${done && i === S.picked && !right ? ' wrong' : ''}" data-answer="${i}" ${done ? 'disabled' : ''}
            ${p.labels ? `aria-label="${p.labels[i]}"` : ''}>${o}</button>`).join('')}</div>
        ${feedback}
        ${done ? '<button type="button" class="cta big" data-act="next">Next</button>' : '<button type="button" class="skip" data-act="skip-warmup">Skip the warm-up</button>'}
        ${bubble(done ? (right ? 'You got it!' : 'That’s OK. Now I know where to start.') : S.puzzle === 0 ? 'Just a quick warm-up so I know where to start. No pressure!' : 'Have a go!', done ? (right ? 'celebrating' : 'encouraging') : 'thinking')}`,
      done ? (right ? `Yes! ${p.reveal}` : `Good try! ${p.reveal}`) : `${S.puzzle === 0 ? 'Quick warm-up! ' : ''}${p.q}`, p.q);
    },
    ready() {
      const who = S.name.trim() ? `, ${esc(S.name.trim())}` : '';
      const subject = SUBJECTS.find(s => s.id === S.subject) ?? SUBJECTS[0];
      show(`<div class="burst" aria-hidden="true">${'<img src="' + ICON('star') + '" alt="">'.repeat(3)}</div>
        <h1 class="hd" tabindex="-1">You’re all set${who}!</h1>
        <div class="me"><img src="${ICON('avatar-' + S.avatar)}" alt=""><span><b>${subject.name}</b><small>with ${tutorName()}</small></span></div>
        ${bubble('Your first adventure is ready. Let’s go!', 'celebrating')}
        <button type="button" class="cta big banana" data-act="start">Start my first adventure!</button>
        <button type="button" class="skip" data-act="skip">Look around first</button>`,
      `You’re all set${S.name.trim() ? ', ' + S.name.trim() : ''}! Your first adventure is ready. Let’s go!`, 'You’re all set!');
    },
  };

  const render = () => screens[S.step]();
  function goTo(step) { S.step = step; render(); }

  function saveName() {
    const field = body.querySelector('#name');
    if (!field) return;
    S.name = field.value.trim().slice(0, 16);
    onProfile({ name: S.name, avatar: S.avatar });
  }

  function next() {
    switch (S.step) {
      case 'hello': goTo('buddy'); break;
      case 'buddy': onTutor(S.tutor); goTo('you'); break;
      case 'you': saveName(); goTo('subject'); break;
      case 'warmup':
        if (S.picked === WARMUP[S.puzzle].answer && S.puzzle < WARMUP.length - 1) { S.puzzle++; S.picked = null; render(); }
        else finishWarmup();
        break;
    }
  }
  function back() {
    hush();
    const steps = { buddy: 'hello', you: 'buddy', subject: 'you', warmup: 'subject' };
    if (S.step === 'you') saveName();
    if (S.step === 'warmup') { S.puzzle = 0; S.streak = 0; S.picked = null; }
    if (steps[S.step]) goTo(steps[S.step]);
  }
  function finishWarmup(level = placement(S.streak)) {
    S.level = level;
    onLevel(level);
    goTo('ready');
  }

  root.addEventListener('pointerdown', () => { S.gesture = true; }, { signal, capture: true });
  root.addEventListener('keydown', () => { S.gesture = true; }, { signal, capture: true });
  root.addEventListener('click', e => {
    const target = e.target.closest('button');
    if (!target) return;
    S.gesture = true;
    if (target.dataset.tutor) {
      S.tutor = target.dataset.tutor;
      render();
      speak(TUTORS[S.tutor].hi);
      return;
    }
    if (target.dataset.avatar) {
      S.avatar = target.dataset.avatar;
      body.querySelectorAll('[data-avatar]').forEach(b => b.setAttribute('aria-pressed', String(b === target)));
      return;
    }
    if (target.dataset.subject) {
      S.subject = target.dataset.subject;
      onSubject(S.subject);
      S.puzzle = 0; S.streak = 0; S.picked = null;
      if (S.subject === 'math') goTo('warmup');
      else finishWarmup('beginner');
      return;
    }
    if (target.dataset.answer !== undefined && S.picked === null) {
      S.picked = Number(target.dataset.answer);
      if (S.picked === WARMUP[S.puzzle].answer) S.streak++;
      navigator.vibrate?.(S.picked === WARMUP[S.puzzle].answer ? 12 : [8, 40, 8]);
      render();
      body.querySelector('[data-act=next]')?.focus({ preventScroll: true });
      return;
    }
    switch (target.dataset.act) {
      case 'next': next(); break;
      case 'back': back(); break;
      case 'again': S.gesture = true; if (S.sound) say(line); break;
      case 'sound':
        S.sound = !S.sound;
        soundButton.setAttribute('aria-pressed', String(S.sound));
        if (S.sound) say(line); else hush();
        break;
      case 'skip-warmup': finishWarmup('beginner'); break;
      case 'start': case 'skip': hush(); onFinish(target.dataset.act); break;
    }
  }, { signal });
  root.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.id === 'name') { e.preventDefault(); next(); }
  }, { signal });

  render();
  return () => { hush(); controller.abort(); };
}
