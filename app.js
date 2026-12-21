import { mountOnboarding } from './lumino-app/onboarding.mjs?v=86';
import { adventureMarkup, mountAdventure } from './adventure/game.mjs?v=107';
import { mountStory, storySession } from './lumino-app/story-lesson.mjs?v=107';
import { bookSession, mountBook } from './lumino-app/book/book.mjs?v=107';
import { LESSONS, RIVALS, TROPHIES, TUTORS } from './lumino-app/content.mjs?v=106';
import { SUBJECTS, levelsFor, subjectById, topicById } from './lumino-app/curriculum.mjs?v=85';
import { hydrate, spr, uiIcon } from './lumino-app/pixel-art.mjs?v=81';
import { AVATARS, NAME_LIMIT, boostRemaining, clearProgress, completeClass, completeLesson, currentStreak, freshProgress, loadProgress, localDay, nextPuzzles, puzzleState, recordAnswer, saveBook, saveProgress, savePuzzles, startDailyBoost, weakSkills } from './lumino-app/progress.mjs?v=106';
import { displayName, escapeHTML, mountProfile } from './lumino-app/profile.mjs?v=106';
import { bindWorkshop, workshopMarkup } from './lumino-app/cart-workshop.mjs?v=34';
import { drawDistanceGraph, getPracticeSession, MOTION_SKILLS } from './lumino-app/physics-motion.mjs?v=106';
import { CART_ID, PLAYGROUNDS, centerCurrentLesson, currentLesson, drawRoadmap, mapMarkup, roadmapBands } from './lumino-app/roadmap.mjs?v=106';
import { bindPractiseHome, bindSession, clearSessions, loadSessions, newSession, practiseHomeMarkup, saveSessions, sessionMarkup, sessionTitle, suggestionsFor } from './lumino-app/practise.mjs?v=107';
import { createMockTutor } from './lumino-app/tutor-client.mjs?v=106';
import { tutorPose } from './lumino-app/tutor-poses.mjs?v=69';
import { mountNumberBalance } from './lumino-app/playground/number-balance.mjs?v=106';
import { LEVELS, puzzleBook } from './lumino-app/play/generate.mjs?v=107';
import { jingle, setSound, sfx } from './lumino-app/sound.mjs?v=89';
import { confetti } from './lumino-app/play/play.mjs?v=107';
import { byId } from './lumino-app/lessons/index.mjs';

const stage = document.querySelector('#stage');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

let storage;
try { storage = window.localStorage; } catch {}
let state = loadProgress(storage);
let practiseSessions = loadSessions(storage);
// Phase 2: swap for createLiveTutor({ endpoint }) once the Worker exists. Nothing else changes.
const tutorClient = createMockTutor();
let dispose;
let shortcut;
let dismissedReminderDay;

const tutor = () => TUTORS.find(item => item.id === state.tutor) || TUTORS[1];

function applyPreferences() {
  document.documentElement.classList.toggle('large-text', state.profile.largeText);
  document.documentElement.classList.toggle('reduce-motion', state.profile.reduceMotion);
  setSound({ sfx: state.profile.sfx, music: state.profile.music });
}

// A soft blip for every button press. Drag pieces, map stops and the sound toggle make their own sounds.
document.addEventListener('click', event => {
  const button = event.target.closest('button, [role=button], summary');
  if (!button || button.disabled || button.closest('[data-token], .map-node, .sound-toggle, .keypad')) return;
  sfx('tap');
}, true);
document.addEventListener('pointerdown', event => {
  if (event.target.closest('.keypad button')) sfx('tap');
}, true);

const reduceMotion = () => motion.matches || state.profile.reduceMotion;

function element(html) {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild;
}

function focusHeading(root) {
  const heading = root.querySelector('h1, h2, h3');
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
}

// A new version that arrived mid-lesson waits here until the learner is back on a home tab.
let heldUpdate = null;

function mount(html) {
  dispose?.();
  dispose = undefined;
  const node = typeof html === 'string' ? element(html) : html;
  node.classList.add('enter');
  stage.replaceChildren(node);
  hydrate(node);
  focusHeading(node);
  if (heldUpdate && node.matches('.home')) { const offer = heldUpdate; heldUpdate = null; offer(); }
  return node;
}

function persist() {
  if (saveProgress(storage, state)) return;
  const notice = document.querySelector('#storage-notice') || element('<p class="storage-notice" id="storage-notice" role="status"></p>');
  notice.textContent = 'Progress will only be available until you close this page.';
  if (!notice.isConnected) document.body.append(notice);
}

function click(root, selector, action) {
  root.querySelector(selector).addEventListener('click', action);
}

function dots(total, filled) {
  return `<div class="dots" aria-hidden="true">${Array.from({ length: total }, (_, index) =>
    `<i class="${index < filled ? 'on' : ''}"></i>`).join('')}</div>`;
}

function tutorDialogue(person, pose, title, body, heading = 'h3') {
  return `<div class="tutor-dialogue" data-tutor-dialogue="${person.id}" data-pose="${pose}">
    ${tutorPose(person.id, pose, 'tutor-dialogue-portrait')}
    <div class="tutor-dialogue-copy">
      <${heading} class="tutor-dialogue-title">${title}</${heading}>
      ${body}
    </div>
  </div>`;
}

function screen(title, body, { back, backLabel = 'Back', side = '' } = {}) {
  const node = mount(`<section class="screen${state.onboarded ? '' : ' onboarding'}">
    ${back || side ? `<div class="topline">${back ? `<button type="button" class="textbtn" data-back>← ${backLabel}</button>` : '<span></span>'}${side}</div>` : ''}
    <h2>${title}</h2>${body}
  </section>`);
  if (back) click(node, '[data-back]', back);
  return node;
}

// Results play like the welcome story: bars on top, tap right for next and left for back,
// hold to pause. Every slide is built once, so its art never reloads and nothing flashes.
function story(slides, { label, onDone, skipLabel = 'Skip', doneLabel = 'Continue', season = 'spring', className = '', alt }) {
  const node = mount(`<section class="story ${className}" aria-label="${label}" style="--park:url('../assets/parks/${season}.webp')">
    <div class="park-backdrop" aria-hidden="true"></div>
    <div class="story-top">
      <div class="bars" aria-hidden="true">${slides.map(() => '<i><b></b></i>').join('')}</div>
      <button class="textbtn story-skip" type="button" data-skip>${skipLabel}</button>
    </div>
    <div class="story-content">${slides.map((slide, i) => `<div class="story-slide" data-slide="${i}" hidden>${slide.html}${
      i === slides.length - 1 ? `<div class="story-actions">${alt ? `<button type="button" class="btn banana block story-alt" data-alt>${alt.label}</button>` : ''}<button type="button" class="btn block story-done${alt ? ' secondary' : ''}" data-done>${doneLabel}</button></div>` : ''}</div>`).join('')}</div>
    <div class="story-keys">
      <button class="textbtn" type="button" data-prev>Previous slide</button>
      <button class="textbtn" type="button" data-next>Next slide</button>
    </div>
    <p class="story-hint" aria-hidden="true"></p>
    <span class="sr" data-story-position aria-live="polite"></span>
    <div class="story-ground" aria-hidden="true"></div>
  </section>`);
  const content = node.querySelector('.story-content');
  const views = [...content.querySelectorAll('.story-slide')];
  const hint = node.querySelector('.story-hint');
  const position = node.querySelector('[data-story-position]');
  const fills = [...node.querySelectorAll('.bars b')];
  const last = slides.length - 1;
  let index = 0;
  let held = false;
  let gesture = null;
  let lastNav = 0;
  let elapsed = 0;
  let lastTime;
  let animation;
  let dead = false;

  for (const view of views) {
    [...view.children].forEach((child, i) => child.style.setProperty('--i', i));
    view.querySelectorAll('.week, .sample-league').forEach(list => [...list.children].forEach((row, i) => row.style.setProperty('--d', i)));
  }

  function paint() {
    fills.forEach((bar, i) => {
      const fill = i < index ? 1 : i > index ? 0 : reduceMotion() ? 1 : elapsed / slides[index].duration;
      bar.style.transform = `scaleX(${Math.min(1, fill)})`;
    });
  }

  function paintHint() {
    node.classList.toggle('is-held', held);
    hint.textContent = held ? 'Paused'
      : index === last ? (index ? 'Tap the left side to go back.' : '')
      : 'Tap right for next, left for back. Hold to pause.';
  }

  function countUp(view) {
    for (const number of view.querySelectorAll('[data-count]')) {
      const target = Number(number.dataset.count);
      const prefix = number.dataset.prefix ?? '';
      if (reduceMotion() || !target) {
        number.textContent = prefix + target;
        continue;
      }
      const begin = performance.now() + 220;
      number.textContent = prefix + 0;
      const step = now => {
        if (dead || view.hidden) return;
        const t = Math.max(0, Math.min(1, (now - begin) / 650));
        number.textContent = prefix + Math.round(target * (1 - (1 - t) ** 3));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  function show(moveFocus) {
    elapsed = 0;
    views.forEach((view, i) => { view.hidden = i !== index; });
    const view = views[index];
    content.scrollTop = 0;
    countUp(view);
    slides[index].onShow?.(view);
    position.textContent = `Slide ${index + 1} of ${slides.length}`;
    if (moveFocus) focusHeading(view);
    paintHint();
    paint();
  }

  function advance(offset) {
    if (dead || index + offset < 0) return;
    if (index + offset > last) {
      onDone();
      return;
    }
    const active = document.activeElement;
    index += offset;
    show(content.contains(active) || node.querySelector('.story-keys').contains(active));
  }

  function tick(time) {
    const delta = lastTime === undefined ? 0 : Math.min(100, time - lastTime);
    lastTime = time;
    const waiting = index === last && elapsed >= slides[index].duration;
    if (!reduceMotion() && !held && !document.hidden && !waiting) {
      elapsed = Math.min(slides[index].duration, elapsed + delta);
      // The last slide waits for Continue instead of leaving on its own.
      if (elapsed >= slides[index].duration && index < last) advance(1);
      else paint();
    }
    if (!dead) animation = requestAnimationFrame(tick);
  }

  const input = new AbortController();
  // The click that trails a navigation tap would land on whatever is under the finger next. Swallow it.
  node.addEventListener('click', event => {
    if (performance.now() - lastNav < 350) {
      event.stopPropagation();
      event.preventDefault();
    }
  }, true);
  node.addEventListener('contextmenu', event => {
    if (event.target.closest('.story-content')) event.preventDefault();
  });
  node.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('button, a, input, select, textarea, summary')) return;
    const timer = setTimeout(() => {
      if (gesture?.timer !== timer || gesture.moved) return;
      gesture.held = held = true;
      paintHint();
    }, 220);
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, held: false, moved: false, timer };
  });
  window.addEventListener('pointermove', event => {
    if (event.pointerId !== gesture?.id || gesture.moved) return;
    if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 10) {
      gesture.moved = true;
      clearTimeout(gesture.timer);
    }
  }, { signal: input.signal });
  function release(event) {
    if (event.pointerId !== gesture?.id) return;
    const done = gesture;
    gesture = null;
    clearTimeout(done.timer);
    if (done.held) {
      held = false;
      lastNav = performance.now();
      paintHint();
      return;
    }
    if (event.type !== 'pointerup' || done.moved) return;
    const bounds = content.getBoundingClientRect();
    lastNav = performance.now();
    advance((event.clientX - bounds.left) / bounds.width < 1 / 3 ? -1 : 1);
  }
  window.addEventListener('pointerup', release, { signal: input.signal });
  window.addEventListener('pointercancel', release, { signal: input.signal });
  click(node, '[data-prev]', () => advance(-1));
  click(node, '[data-next]', () => advance(1));
  click(node, '[data-skip]', onDone);
  click(node, '[data-done]', onDone);
  if (alt) click(node, '[data-alt]', alt.action);
  node.addEventListener('keydown', event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      advance(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  hydrate(content);
  dispose = () => {
    dead = true;
    input.abort();
    clearTimeout(gesture?.timer);
    cancelAnimationFrame(animation);
  };
  show(true);
  animation = requestAnimationFrame(tick);
}

const scene = (duration, html) => ({ duration, html });
const copy = (title, text = '') => `<div class="story-copy"><h2>${title}</h2>${text ? `<p class="muted">${text}</p>` : ''}</div>`;
function welcome() {
  const host = mount('<section aria-label="Welcome to Lumino"></section>');
  host.classList.remove('enter');
  const plan = state.plans[state.subject];
  dispose = mountOnboarding(host, {
    tutor: state.tutor,
    subject: state.subject,
    level: plan?.levels[plan.topicId],
    // Each subject's levels as school years, marking the years that have no lessons yet.
    levels: id => {
      const subject = subjectById(id);
      const bands = roadmapBands(subject);
      return levelsFor(subject).map(level => ({ ...level,
        available: bands.some(band => band.level.id === level.id && band.nodes.some(node => node.type === 'lesson')) }));
    },
    reduceMotion: state.profile.reduceMotion,
    name: state.profile.name,
    avatar: state.profile.avatar,
  }, {
    onTutor(id) { state.tutor = id; persist(); },
    onProfile({ name, avatar }) {
      state.profile.name = name.slice(0, NAME_LIMIT);
      state.profile.avatar = AVATARS.includes(avatar) ? avatar : state.profile.avatar;
      persist();
    },
    onSubject(id) { state.subject = id; persist(); },
    onLevel(level) {
      const subject = subjectById(state.subject);
      const topicId = subject.starterTopic;
      state.plans[state.subject] = {
        topicId, levels: { ...state.plans[state.subject]?.levels, [topicId]: level },
      };
      // Start at the first lesson written for the learner's stage, or the nearest one below it.
      const order = levelsFor(subject).map(item => item.id);
      const bands = roadmapBands(subject).filter(band => order.indexOf(band.level.id) <= order.indexOf(level));
      const first = bands.find(band => band.level.id === level) ?? bands.at(-1);
      const start = first?.nodes.find(node => node.type === 'lesson');
      if (start) state.roadmapStarts[state.subject] = start.id;
      persist();
    },
    onFinish(action) {
      if (action === 'start') {
        lesson(state.subject, { content: nextLesson(selectedSubject())?.content, fromOffer: true, welcomeReward: !state.rechargeGiven });
      } else {
        state.profile.since ??= localDay();
        state.onboarded = true;
        persist();
        home('learn');
      }
    },
  });
}

function tutorChoices(selected, style = 'pick') {
  return `<div class="choices" role="group" aria-label="Tutor">${TUTORS.map(person =>
    `<button type="button" class="${style}" data-tutor="${person.id}" aria-pressed="${person.id === selected}">
      ${spr(person.id, 3)}<span><b>${person.name}</b><small class="muted">${person.tag}</small></span>
    </button>`).join('')}</div>`;
}

function bindTutorChoices(node, onChoose) {
  const choices = [...node.querySelectorAll('[data-tutor]')];
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      for (const item of choices) item.setAttribute('aria-pressed', String(item === choice));
      onChoose(choice.dataset.tutor);
    });
  }
}

function chooseTopic(subject, returnTab, focusedTopic) {
  const plan = state.plans[subject.id];
  const liveTopics = new Set(roadmapBands(subject).map(band => band.id));
  const openTopic = focusedTopic ?? plan?.topicId ?? subject.starterTopic;
  const node = screen('Choose your topic', `<p class="muted">${subject.name}</p>
    <div class="topic-groups">${subject.groups.map(group => {
      const open = group.topics.some(topic => topic.id === openTopic);
      return `<details class="topic-group"${open ? ' open' : ''}>
        <summary>${group.name}</summary>
        <div class="choices">${group.topics.map(topic => {
          const level = levelsFor(subject).find(item => item.id === plan?.levels[topic.id]);
          const label = level?.name ?? (liveTopics.has(topic.id) ? 'Introduction available' : '');
          return `<button type="button" class="choice" data-topic="${topic.id}">
            <span><b>${topic.name}</b>${label ? `<small>${label}</small>` : ''}</span></button>`;
        }).join('')}</div>
      </details>`;
    }).join('')}</div>`,
  { back: () => home(returnTab),
    backLabel: returnTab === 'you' ? 'Back to You' : returnTab ? 'Back to Learn' : 'Change subject' });
  for (const button of node.querySelectorAll('[data-topic]')) {
    button.addEventListener('click', () => chooseLevel(subject, topicById(subject, button.dataset.topic), returnTab));
  }
}

function levelAvailability(subject, topic, level) {
  return roadmapBands(subject).some(band => band.id === topic.id && band.level.id === level.id)
    ? 'Introduction available' : 'Lesson coming soon';
}

function chooseLevel(subject, topic, returnTab, recommendation) {
  const saved = state.plans[subject.id]?.levels[topic.id];
  const node = screen('Choose your starting level', `<div class="level-context">
    <p class="muted">${subject.name} · ${topic.name}</p>
    <button type="button" class="textbtn" data-help-level>Help me choose</button>
    </div>
    <div class="choices" role="group" aria-label="Starting level">${levelsFor(subject).map(level => {
      const recommended = recommendation === level.id;
      const note = recommended ? ' · Recommended' : saved === level.id ? ' · Your current level' : '';
      const availability = levelAvailability(subject, topic, level);
      return `<button type="button" class="choice level-choice${recommended ? ' level-recommended' : ''}" data-level="${level.id}">
        <span><b>${level.name}</b><small>${level.description}</small>
          <span class="level-goal">${topic.goals[level.id]}</span>
          <small class="level-status">${availability}${note}</small>
        </span></button>`;
    }).join('')}
    </div>`,
  { back: () => chooseTopic(subject, returnTab, topic.id), backLabel: 'Change topic' });
  for (const button of node.querySelectorAll('[data-level]')) {
    const level = levelsFor(subject).find(item => item.id === button.dataset.level);
    button.addEventListener('click', () => reviewPlan(subject, topic, level, returnTab, recommendation));
  }
  click(node, '[data-help-level]', () => confidenceCheck(subject, topic, returnTab));
}

function confidenceCheck(subject, topic, returnTab) {
  let index = 0;
  let recommendation;
  const node = screen('Help me choose', `<div data-dots></div>
    ${tutorDialogue(tutor(), 'thinking', tutor().name, `<p>Think about ${topic.name}. Could you do this on your own?</p>`)}
    <div class="qcard" data-question aria-live="polite"></div>
    <div class="answers">
      <button type="button" class="ans yes" data-confidence="yes">Yes</button>
      <button type="button" class="ans maybe" data-confidence="maybe">Maybe</button>
      <button type="button" class="ans" data-confidence="not-yet">Not yet</button>
    </div>`, {
    back: () => chooseLevel(subject, topic, returnTab),
    backLabel: 'Back to levels',
    side: '<span class="muted" data-count></span>',
  });
  function draw() {
    node.querySelector('[data-question]').textContent = topic.goals[levelsFor(subject)[index].id];
    node.querySelector('[data-count]').textContent = `Question ${index + 1} of ${levelsFor(subject).length}`;
    node.querySelector('[data-dots]').innerHTML = dots(levelsFor(subject).length, index);
  }
  const buttons = [...node.querySelectorAll('[data-confidence]')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.dataset.confidence !== 'yes') recommendation ??= levelsFor(subject)[index].id;
      index++;
      if (index === levelsFor(subject).length) {
        chooseLevel(subject, topic, returnTab, recommendation ?? 'advanced');
      } else {
        draw();
      }
    });
  }
  node.addEventListener('keydown', event => {
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || !/^[123]$/.test(event.key)) return;
    buttons[Number(event.key) - 1].click();
  });
  draw();
}

function topicPlanCard(subject, topic, level) {
  return `<article class="card topic-plan">
    <span class="tag-label">${level?.name ?? 'Starting level to choose'}</span>
    <h3>${topic.name}</h3>
    ${level ? `<p>${topic.goals[level.id]}</p>
      <span class="tag">${levelAvailability(subject, topic, level)}</span>` : ''}
  </article>`;
}

function reviewPlan(subject, topic, level, returnTab, recommendation) {
  const node = screen('Your learning plan', `
    ${topicPlanCard(subject, topic, level)}
    <button type="button" class="btn block" data-continue>Confirm my plan</button>`, {
    back: () => chooseLevel(subject, topic, returnTab, recommendation),
    backLabel: 'Change level',
    side: `<span class="muted">${subject.name}</span>`,
  });
  click(node, '[data-continue]', () => {
    const levels = { ...state.plans[subject.id]?.levels, [topic.id]: level.id };
    state.plans[subject.id] = { topicId: topic.id, levels };
    state.subject = subject.id;
    persist();
    home(returnTab);
  });
}

function openTrail(id, { onBack = () => home('learn'), onWorkshop } = {}) {
  const page = mount(`<div class="trail-page">${adventureMarkup(id, onWorkshop ? 'Back to lesson' : 'Back to Learn')}</div>`);
  dispose = mountAdventure(page, id, { onBack, onWorkshop, reducedMotion: reduceMotion() });
}

// Learn opens a lesson's activity book ('play'); Practise teaches its class ('class') or reviews its questions ('review').
function lesson(sid, options = {}) {
  const { fromOffer, welcomeReward, mode = 'play', returnTab = mode === 'play' ? 'learn' : 'practise' } = options;
  const practice = options.practice ?? mode === 'review';
  const subject = subjectById(sid);
  const content = options.content ?? LESSONS[sid];
  let multiplier = 1;
  const firstTime = mode === 'play' ? !state.lessonResults[content.id] : mode === 'class' && !state.classResults[content.id];
  if (!practice && firstTime) {
    if (startDailyBoost(state)) persist();
    multiplier = boostRemaining(state) ? 2 : 1;
  }
  const book = mode === 'play';
  const session = book ? bookSession(content, state.books[content.id]) : storySession(content, { mode, questions: options.questions });
  if (book && options.view) Object.assign(session, { view: options.view, step: options.step ?? session.step });
  if (!book && options.at) session.position = Math.min(options.at, session.cards.length - 1);
  let finished = false;
  function show() {
    const node = mount(`<section class="screen lesson-story${book ? ' book-screen' : ''}" aria-label="${book ? 'Activity book' : 'Class'}"></section>`);
    dispose = (book ? mountBook : mountStory)(node, content, session, {
      person: tutor(), dialogue: tutorDialogue, profile: state.profile, drawGraph: drawDistanceGraph,
      toggleSound,
      playground: (host, item, onSolved, start) => mountNumberBalance(host, { challenges: [item.challenge], compact: true, tutor: tutor().id, onSolved, start,
        solved: new Set(start ? [item.challenge.id] : []) }),
      exit: fromOffer ? welcome : () => home(returnTab),
      activity(id) {
        if (id === CART_ID) launchWorkshop(show, 'Back to lesson');
        else if (PLAYGROUNDS.has(id)) openPlayground(id, show);
        else openTrail(id, { onBack: show, onWorkshop: show });
      },
      answer(question, givenAnswer, right) {
        // Book pages practise the skill their lesson teaches.
        const skill = question.skillId ?? content.quiz[0]?.skillId ?? content.topicId;
        recordAnswer(state, {
          questionId: question.id, subject: sid, topicId: content.topicId ?? subject.starterTopic,
          subtopicId: skill, skillTag: skill, givenAnswer, right,
        });
        persist();
      },
      save(saved) {
        const pages = Object.values(saved.pages).filter(how => how === 'solved').length;
        saveBook(state, content.id, saved, { correct: pages + (saved.final ? 1 : 0), questionCount: session.book.pages.length + (session.book.final ? 1 : 0) });
        persist();
      },
      finish(correct, questionCount) {
        if (finished) return;
        finished = true;
        const season = roadmapBands(subject).find(band => band.nodes.some(node => node.id === content.id))?.scene;
        if (mode === 'class') {
          const result = completeClass(state, content.id, correct, questionCount, localDay(), { multiplier });
          persist();
          results({ ...result, questionCount, returnTab, season, title: content.title, kind: 'class' });
          return;
        }
        const result = completeLesson(state, sid, correct, welcomeReward, localDay(), {
          lessonId: content.id, multiplier, practice, questionCount,
        });
        persist();
        // After playing a lesson on Learn, its class in Practise is the natural next step.
        const next = mode === 'play' && !practice && byId.has(content.id) ? () => openClass(subject, content) : null;
        results({ ...result, questionCount, returnTab, season, title: content.title, kind: practice ? 'practice' : book ? 'book' : 'lesson', next });
      },
    });
  }
  show();
}

function openClass(subject, content, options = {}) {
  lesson(subject.id, { content, mode: 'class', returnTab: 'practise', ...options });
}

function toggleSound() {
  const on = !state.profile.sfx;
  state.profile.sfx = state.profile.music = on;
  applyPreferences();
  persist();
  return on;
}

// Endless puzzle books: fresh pages at three levels, solved as often as you like.
function openPuzzles(id, { view } = {}) {
  const puzzles = puzzleState(state, id), { level } = puzzles, content = puzzleBook(id, level, puzzles.numbers[level]);
  const session = bookSession(content, { pages: puzzles.pages });
  if (view) session.view = view;
  const reopen = () => { persist(); openPuzzles(id); };
  const node = mount('<section class="screen lesson-story book-screen" aria-label="Puzzle book"></section>');
  dispose = mountBook(node, content, session, {
    person: tutor(), dialogue: tutorDialogue, profile: state.profile, toggleSound, exit: () => home('learn'),
    save({ pages }) { savePuzzles(state, id, pages); persist(); },
    endless: { levels: LEVELS, level, pick(next) { puzzles.level = next; reopen(); }, fresh() { nextPuzzles(state, id); reopen(); } },
  });
}

// A class whose lesson hasn't been played yet suggests playing it first, without locking anything.
function classIntro(subject, content) {
  const node = screen(content.title, `<p class="muted">${subject.name} · Class</p>
    ${tutorDialogue(tutor(), 'pointing-down', tutor().name, `<p>This class makes more sense once you have played the lesson. Want to play it first?</p>`)}
    <div class="footer-cta">
      <button type="button" class="btn banana block" data-play-first>Play it on Learn first</button>
      <button type="button" class="btn secondary block" data-class-anyway>Start the class anyway</button>
    </div>`, { back: () => home('practise'), backLabel: 'Back to Practise' });
  click(node, '[data-play-first]', () => lesson(subject.id, { content, returnTab: 'practise' }));
  click(node, '[data-class-anyway]', () => openClass(subject, content));
}

// Hands-on playgrounds. Solved challenges are remembered on this device.
function openPlayground(id, onBack = () => home('learn')) {
  const node = mount('<section class="screen playground-screen" aria-label="Playground"></section>');
  const solved = new Set(state.playgrounds[id] ?? []);
  const stop = mountNumberBalance(node, {
    tutor: tutor().id, solved, onBack,
    onSolved() {
      state.playgrounds[id] = [...solved];
      state.gameResults[id] = 'completed';
      persist();
    },
  });
  dispose = stop;
}

function weekRow() {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const practiced = state.days.includes(localDay(date));
    const label = date.toLocaleDateString(undefined, { weekday: 'short' });
    return `<li class="${index === 6 ? 'today' : ''}" aria-label="${label}: ${practiced ? 'Lesson completed' : 'No lesson recorded'}">
      ${spr('flame', 3, practiced ? '' : 'off')}<span aria-hidden="true">${label}</span></li>`;
  });
  return `<ol class="week" aria-label="Last seven days">${days.join('')}</ol>`;
}

function ranksTable(xp) {
  const rows = RIVALS.map(([name, score]) => ({ name, score, learner: false }));
  if (state.profile.league) {
    const name = escapeHTML(state.profile.name.trim() ? displayName(state.profile) : 'You');
    rows.push({ name, score: xp, learner: true });
  }
  rows.sort((a, b) => b.score - a.score || Number(a.learner) - Number(b.learner));
  return `<ol class="sample-league">${rows.map(({ name, score, learner }, index) =>
    `<li class="${learner ? 'me' : ''}"><span class="rank">${index + 1}</span><span class="rank-name">${name}${learner ? '' : ' <small>Example</small>'}</span><span class="rank-xp">${score} ⭐</span></li>`).join('')}</ol>`;
}

// Minimal and celebratory: what you finished, your stars, one line of numbers. Then your streak.
function results({ correct, gain, firstEver, claimed, questionCount, returnTab, season, title, kind = 'lesson', next }) {
  const earned = 1 + Math.floor(correct * 2 / questionCount);
  const stars = [1, 2, 3].map(index => spr('star', 7, index <= earned ? '' : 'off')).join('');
  const streak = currentStreak(state);
  const cheer = ['Good try!', 'Great job!', 'Superstar!'][earned - 1];
  const celebrate = view => {
    confetti(view.querySelector('.results-hero'), 40);
    jingle('complete');
    for (let i = 0; i < earned; i++) setTimeout(() => sfx('star', i), 380 + i * 260);
  };
  story([
    { duration: 6000, onShow: celebrate, html: `<div class="results-hero">
        <p class="results-kicker">${{ class: 'Class complete', practice: 'Practice complete', lesson: 'Lesson complete', book: 'Book complete' }[kind]} <span aria-hidden="true">✓</span></p>
        <h2 class="results-title">${escapeHTML(title ?? cheer)}</h2>
        <div class="stars results-stars" style="--earned:${earned}" role="img" aria-label="${earned} of 3 stars">${stars}</div>
        <p class="results-cheer">${cheer}</p>
        <p class="results-line"><b data-count="${gain}" data-prefix="+">+${gain}</b> stars <span aria-hidden="true">·</span> ${correct} of ${questionCount} ${kind === 'book' ? 'puzzles' : 'right'}</p>
        ${claimed ? '<p class="results-note">+ a streak shield!</p>' : ''}</div>` },
    { duration: 5000, onShow: () => sfx('node'), html: `<div class="results-hero">${spr('flame', 9, '', 'results-flame')}
        <h2 class="results-title"><span data-count="${streak}">${streak}</span>-day streak</h2>${weekRow()}</div>` },
    ...(state.profile.league ? [scene(6500, copy('Sample league', 'See how your stars compare with example players.') + ranksTable(state.xp))] : []),
  ], {
    label: 'Your results',
    season,
    className: 'results-story',
    alt: next ? { label: 'Your class is ready →', action: next } : undefined,
    onDone: () => {
      if (firstEver && !state.commit) chooseGoal(true);
      else home(returnTab);
    },
  });
}

function chooseGoal(first) {
  let selected = state.commit || TROPHIES[0].d;
  const node = screen(first ? 'Commit to a streak' : 'Streak goal', `<p class="muted">Choose a goal and earn a trophy when you reach it.</p>
    <div class="trophies" role="group" aria-label="Streak goal">${TROPHIES.map(trophy =>
      `<button class="pick" type="button" data-days="${trophy.d}" aria-pressed="${trophy.d === selected}">
        ${spr('trophy', 4, trophy.tone)}<b>${trophy.d} days</b><span class="t">${trophy.name} trophy</span></button>`).join('')}</div>
    <div class="footer-cta">
      <button type="button" class="btn banana block" data-commit>Save goal</button>
      <button type="button" class="textbtn" data-skip>${first ? 'Not now' : 'Cancel'}</button>
    </div>`);
  const choices = [...node.querySelectorAll('[data-days]')];
  for (const button of choices) {
    button.addEventListener('click', () => {
      selected = Number(button.dataset.days);
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
    });
  }
  const next = () => home(first ? 'learn' : 'ranks');
  click(node, '[data-skip]', next);
  click(node, '[data-commit]', () => {
    state.commit = selected;
    persist();
    next();
  });
}

/** Where the sections stand in a side rail (app.css): the rail never collapses. */
const RAIL = '(min-width:64rem), (orientation:landscape) and (max-height:32rem)';

function bindDock(node, scrollport, content) {
  const dock = node.querySelector('.dock');
  const rail = window.matchMedia?.(RAIL);
  const tabs = node.querySelector('#section-tabs');
  const expand = node.querySelector('[data-expand-dock]');
  const current = tabs.querySelector('[aria-current="page"]');
  const input = new AbortController();
  const threshold = 12;
  let lastTop = scrollport.scrollTop;
  let lastRange = -1;
  let travel = 0;

  function setCompact(compact) {
    if (compact === tabs.hidden) return;
    const focused = document.activeElement;
    dock.classList.toggle('is-compact', compact);
    tabs.hidden = compact;
    expand.hidden = !compact;
    expand.setAttribute('aria-expanded', String(!compact));
    if (compact && tabs.contains(focused)) expand.focus({ preventScroll: true });
    if (!compact && focused === expand) current.focus({ preventScroll: true });
  }

  function trackScroll() {
    if (rail?.matches) return setCompact(false);
    const range = scrollport.scrollHeight - scrollport.clientHeight;
    const top = Math.max(0, Math.min(range, scrollport.scrollTop));
    const delta = top - lastTop;
    lastTop = top;
    if (range !== lastRange || top <= 1) {
      lastRange = range;
      travel = 0;
      if (range < threshold || top <= 1) setCompact(false);
      return;
    }
    if (!delta) return;
    travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
    if (Math.abs(travel) < threshold) return;
    if (travel < 0 || !tabs.querySelector(':focus-visible')) setCompact(travel > 0);
    travel = 0;
  }

  expand.addEventListener('click', () => {
    travel = 0;
    setCompact(false);
    if (document.activeElement !== current) current.focus({ preventScroll: true });
  }, { signal: input.signal });
  scrollport.addEventListener('scroll', trackScroll, { passive: true, signal: input.signal });
  rail?.addEventListener?.('change', trackScroll, { signal: input.signal });
  let resize;
  if ('ResizeObserver' in window) {
    resize = new ResizeObserver(trackScroll);
    resize.observe(scrollport);
    resize.observe(content);
  }
  trackScroll();
  return () => {
    input.abort();
    resize?.disconnect();
  };
}

function renderShortcut() {
  if (!shortcut) return;
  if (!stage.querySelector('.shortcut-offer')) {
    stage.querySelector('.home .roadmap')?.insertAdjacentHTML('afterend', shortcut.offer);
  }
  if (!stage.querySelector('.shortcut-help')) {
    stage.querySelector('.profile-actions')?.insertAdjacentHTML('afterbegin', shortcut.help);
  }
  shortcut.refresh();
  // The sheet only appears on Learn; shortcut.mjs decides if and when.
  if (stage.querySelector('.has-roadmap')) shortcut.suggest({ progress: Object.keys(state.lessonResults).length });
}

function bindLearningReminder(body) {
  const { goal, remind, reminderTime } = state.profile;
  if (!remind) return;
  const [hours, minutes] = reminderTime.split(':').map(Number);
  const notice = element(`<aside class="learning-reminder" hidden>
    <p><b>${tutor().name}’s reminder</b> Set aside ${goal} minutes for today’s practice.</p>
    <button type="button" class="textbtn" aria-label="Dismiss today’s reminder">Dismiss</button>
  </aside>`);
  body.prepend(notice);

  function refresh() {
    const now = new Date();
    const today = localDay(now);
    const due = now.getHours() * 60 + now.getMinutes() >= hours * 60 + minutes;
    notice.hidden = !due || today === state.lastDay || today === dismissedReminderDay;
  }

  click(notice, 'button', () => {
    dismissedReminderDay = localDay();
    refresh();
    focusHeading(body);
  });
  refresh();
  const timer = setInterval(refresh, 30_000);
  return () => clearInterval(timer);
}

function home(tab) {
  const sections = [
    ['learn', 'Learn'], ['practise', 'Practise', 'bolt'], ['ranks', 'Ranks', 'trophy'], ['you', 'You', `avatar-${state.profile.avatar}`],
  ];
  const [, label, icon = tab] = sections.find(([id]) => id === tab);
  const node = mount(`<div class="home${tab === 'learn' ? ' has-roadmap' : ''}">
    <header class="topbar"><div class="header-start"><a class="brand" href="../" aria-label="Lumino"><img class="mark sm" src="../assets/lumino-icon-192.png?v=46" alt=""><span>Lumino</span></a>
      ${(tab === 'learn' || tab === 'practise') ? subjectPicker(selectedSubject()) : ''}</div>
      <div class="stats" aria-label="Your stats">
        <button class="stat stat-link" type="button" data-open-streak title="Open your streak in Ranks">${spr('flame', 2)}${currentStreak(state)}<span class="sr"> day streak</span></button>
        <span class="stat" title="Streak shields">${spr('bolt', 2)}${state.recharges}<span class="sr"> streak shields</span></span>
        <span class="stat" title="Stars">${spr('star', 2)}${state.xp}<span class="sr"> stars</span></span>
        <button class="stat boost-chip" type="button" data-boost hidden aria-expanded="false" aria-controls="boost-info"><span class="sr">Double stars, </span><b>×2</b><span data-boost-time></span></button>
        <div class="boost-info" id="boost-info" role="status" hidden><strong>Double stars!</strong>
          <p>Every star you earn counts twice for the next <b data-boost-left></b>.</p>
          <p>Start your daily lesson each day to switch it on again.</p></div>
      </div>
    </header>
    <div class="body"><div class="home-content"></div></div>
    <div class="dock">
      <nav class="dock-menu" aria-label="Sections">
      <div class="tabs" id="section-tabs">${sections.map(([id, name, tabIcon = id]) =>
        `<button type="button" class="tab" data-tab="${id}" ${id === tab ? 'aria-current="page"' : ''}>${uiIcon(tabIcon)}${name}</button>`).join('')}</div>
      <button type="button" class="dock-expand" data-expand-dock aria-controls="section-tabs" aria-expanded="true" aria-label="${label}. Show all sections" hidden>
        ${uiIcon(icon)}${label}<span class="dock-chevron" aria-hidden="true"></span>
      </button>
      </nav>
      ${tab === 'learn' ? `<div class="daily-lesson"><button type="button" class="btn banana" data-daily
        aria-labelledby="daily-lesson-label" aria-describedby="daily-lesson-detail"><b id="daily-lesson-label" data-daily-label></b>
        <small id="daily-lesson-detail" data-daily-detail></small></button></div>` : ''}
    </div>
    </div>`);
  const scrollport = node.querySelector('.body');
  const body = scrollport.querySelector('.home-content');
  const disposeTab = ({ learn: learnTab, ranks: ranksTab, practise: practiseTab, you: youTab })[tab](body);
  hydrate(body);
  renderShortcut();

  const disposePicker = bindSubjectPicker(node, tab);
  focusHeading(body);
  const disposeReminder = tab === 'learn' ? bindLearningReminder(body) : undefined;
  if (tab === 'learn') centerCurrentLesson(scrollport);
  const disposeDock = bindDock(node, scrollport, body);
  const disposeBoost = bindBoost(node, tab === 'learn');
  dispose = () => {
    disposeDock();
    disposePicker?.();
    disposeReminder?.();
    disposeBoost();
    if (typeof disposeTab === 'function') disposeTab();
  };

  click(node, '[data-open-streak]', () => {
    if (tab !== 'ranks') home('ranks');
    const heading = stage.querySelector('#ranks-streak');
    heading.focus();
    heading.scrollIntoView({ block: 'nearest' });
  });
  for (const button of node.querySelectorAll('[data-tab]')) {
    button.addEventListener('click', () => {
      if (button.dataset.tab !== tab) home(button.dataset.tab);
    });
  }
}

const selectedSubject = () => subjectById(state.subject) || SUBJECTS[0];

function subjectPicker(subject) {
  return `<details class="subject-picker"><summary aria-label="Choose subject, current subject: ${subject.name}">
    ${uiIcon(subject.id)}<span class="picker-name">${subject.name}</span><i aria-hidden="true"></i></summary>
    <div class="subject-options" role="group" aria-label="Subjects">${SUBJECTS.map(item =>
      `<button type="button" data-subject="${item.id}" aria-pressed="${item.id === subject.id}">
        ${uiIcon(item.id)}${item.name}</button>`).join('')}</div></details>`;
}

function bindSubjectPicker(node, tab) {
  const picker = node.querySelector('.subject-picker');
  if (!picker) return;
  const trigger = picker.querySelector('summary');
  const options = [...picker.querySelectorAll('[data-subject]')];
  function closeOutside(event) {
    if (!picker.contains(event.target)) picker.open = false;
  }
  document.addEventListener('pointerdown', closeOutside);
  // Close when keyboard focus moves somewhere else. Safari (all of iOS) never focuses a tapped <button>, so tapping
  // an option blurs the summary with no relatedTarget; closing then would hide the option before its click lands.
  // Taps outside are handled by closeOutside instead.
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false;
  });
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      trigger.focus();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      picker.open = true;
      const index = options.indexOf(event.target);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = index < 0 ? options.find(button => button.getAttribute('aria-pressed') === 'true')
        : options[(index + step + options.length) % options.length];
      next.focus();
    }
  });
  picker.addEventListener('click', event => {
    const option = event.target.closest('[data-subject]');
    if (!option) return;
    picker.open = false;
    if (state.subject !== option.dataset.subject) {
      state.subject = option.dataset.subject;
      persist();
      home(tab);
    }
    stage.querySelector('.subject-picker summary').focus({ preventScroll: true });
  });
  return () => document.removeEventListener('pointerdown', closeOutside);
}

function nextLesson(subject) {
  return currentLesson(roadmapBands(subject), state.lessonResults, state.roadmapStarts[subject.id]);
}

function bindBoost(node, isLearn) {
  const boost = node.querySelector('[data-boost]');
  const info = node.querySelector('#boost-info');
  // Tapping the ×2 chip explains it; a tap anywhere else or Escape closes it.
  function showInfo(open) {
    info.hidden = !open;
    boost.setAttribute('aria-expanded', String(open));
  }
  boost.onclick = event => { event.stopPropagation(); showInfo(info.hidden); };
  const close = event => { if (event.type === 'keydown' ? event.key === 'Escape' : !info.contains(event.target)) showInfo(false); };
  document.addEventListener('click', close);
  document.addEventListener('keydown', close);
  const countdown = node.querySelector('[data-daily-detail]');
  const daily = node.querySelector('[data-daily]');
  const next = isLearn ? nextLesson(selectedSubject()) : null;

  function refresh() {
    const remaining = boostRemaining(state);
    boost.hidden = !remaining;
    if (remaining) {
      const seconds = Math.ceil(remaining / 1_000);
      const clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      boost.querySelector('[data-boost-time]').textContent = clock;
      const minutes = Math.ceil(seconds / 60);
      info.querySelector('[data-boost-left]').textContent = minutes > 1 ? `${minutes} minutes` : `${seconds} seconds`;
    } else showInfo(false);
    if (!daily) return;
    const today = localDay();
    const offer = Boolean(next && !remaining && (state.boostDay === null || state.boostDay < today));
    daily.querySelector('[data-daily-label]').textContent = next ? 'Start today’s lesson' : 'Review a lesson';
    daily.classList.toggle('xp-offer', offer);
    countdown.textContent = next && remaining ? 'Double stars are on!'
      : offer ? 'Start a lesson for 30 minutes of double stars' : '';
    countdown.hidden = !countdown.textContent;
  }

  if (daily) daily.onclick = () => {
    const subject = selectedSubject();
    if (next) lesson(subject.id, { content: next.content });
    else if (subject.id === 'physics') startPractice(MOTION_SKILLS[1], 'learn');
    else lesson(subject.id, { practice: true });
  };
  refresh();
  const timer = setInterval(refresh, 1_000);
  return () => {
    clearInterval(timer);
    document.removeEventListener('click', close);
    document.removeEventListener('keydown', close);
  };
}

function launchWorkshop(back = () => home('learn'), backLabel = 'Back to the roadmap') {
  const workshop = screen('Cart Workshop', workshopMarkup(), { back, backLabel });
  bindWorkshop(workshop, {
    reducedMotion: reduceMotion,
    onComplete: () => {
      state.gameResults[CART_ID] = 'completed';
      persist();
      back();
    },
    onSkip: () => {
      state.gameResults[CART_ID] ??= 'skipped';
      persist();
      back();
    },
  });
}

function learnTab(body) {
  const subject = selectedSubject();
  const bands = roadmapBands(subject);
  const current = currentLesson(bands, state.lessonResults, state.roadmapStarts[subject.id]);
  body.innerHTML = `${mapMarkup(subject, bands, state, current)}<div class="map-toast" role="status"></div>`;
  const nodes = new Map(bands.flatMap(band => band.nodes).map(node => [node.id, node]));
  const map = body.querySelector('.roadmap');
  const toast = body.querySelector('.map-toast');
  let timer;
  map.addEventListener('click', event => {
    const item = nodes.get(event.target.closest('[data-map-node]')?.dataset.mapNode);
    if (!item?.id) return;
    sfx('node');
    if (item.type === 'lesson') lesson(subject.id, { content: item.content });
    else if (item.id === CART_ID) launchWorkshop();
    else if (item.type === 'playground') openPlayground(item.id);
    else if (item.type === 'puzzles') openPuzzles(item.id);
    else if (item.type === 'game') openTrail(item.id.slice('trail-'.length));
    else {
      clearTimeout(timer);
      toast.textContent = item.type === 'end' ? 'More topics are on the way.' : `${item.title} is coming soon.`;
      timer = setTimeout(() => { toast.textContent = ''; }, 2000);
    }
  });
  const disconnect = drawRoadmap(map);
  return () => { disconnect(); clearTimeout(timer); };
}

function startPractice(skill, returnTab = 'practise') {
  const session = getPracticeSession(skill, state.practiceSerial);
  state.practiceSerial++;
  persist();
  const quiz = session.questions.map(q => ({
    type: 'mcq', id: q.id, skillId: skill.id, q: q.q, options: q.o, answer: q.a, why: q.why,
  }));
  lesson('physics', { content: { ...session, quiz }, mode: 'review', returnTab });
}

function persistSessions(session) {
  session.updated = Date.now();
  const firstAsk = session.messages.find(message => message.role === 'user');
  if (firstAsk) session.title = sessionTitle(firstAsk.text);
  if (!practiseSessions.includes(session)) practiseSessions.unshift(session);
  practiseSessions = practiseSessions.sort((a, b) => b.updated - a.updated).slice(0, 8);
  saveSessions(storage, practiseSessions);
}

function practiseSession(subject, { text, resume } = {}) {
  const existing = resume ? practiseSessions.find(item => item.id === resume) : undefined;
  const session = existing ?? newSession({ subject: subject.id, tutor: state.tutor });
  const owner = subjectById(session.subject) || subject;
  const person = TUTORS.find(item => item.id === session.tutor) || tutor();
  if (existing && state.subject !== owner.id) {
    state.subject = owner.id;
    persist();
  }
  const node = mount(sessionMarkup({ tutor: person, subject: owner }));
  dispose = bindSession(node, {
    session, subject: owner, tutor: person, client: tutorClient, reducedMotion: reduceMotion(), initialText: text,
    onChange: persistSessions,
    onAnswer: ({ questionId, topicId, subjectId, right, given }) => {
      recordAnswer(state, {
        questionId, subject: subjectId, topicId, subtopicId: topicId, skillTag: topicId, givenAnswer: given, right,
      });
      persist();
    },
    onExit: () => home('practise'),
  });
}

// Practise is the classroom: every lesson's class in roadmap order, the next one on top.
function classroom(subject) {
  const bands = roadmapBands(subject).map(band => ({
    id: band.id, name: band.name, level: band.level.name,
    classes: band.nodes.filter(node => node.type === 'lesson').map(node => {
      const taken = state.classResults[node.id];
      return { id: node.id, number: node.number, title: node.title, content: node.content, band: band.name,
        status: taken ? 'done' : state.lessonResults[node.id] ? 'ready' : 'new', best: taken?.best, of: taken?.of };
    }),
  })).filter(band => band.classes.length);
  const all = bands.flatMap(band => band.classes);
  const playing = nextLesson(subject);
  const next = all.find(item => item.status === 'ready') ?? all.find(item => item.id === playing?.id)
    ?? all.find(item => item.status === 'new') ?? null;
  return { bands, all, next };
}

function practiseTab(body) {
  const subject = selectedSubject();
  const { bands, all, next } = classroom(subject);
  const mistakes = weakSkills(state, subject.id).map(({ id, misses }) => ({
    id, misses, title: MOTION_SKILLS.find(skill => skill.id === id)?.title ?? topicById(subject, id)?.name,
  })).filter(item => item.title);
  body.innerHTML = practiseHomeMarkup({
    subject, tutor: tutor(), bands, next, mistakes, sessions: practiseSessions,
    suggestions: suggestionsFor(subject),
    reviews: subject.id === 'physics' ? MOTION_SKILLS.map(skill => ({ id: skill.id, title: skill.title })) : [],
  });
  bindPractiseHome(body, {
    onAsk: text => practiseSession(subject, { text }),
    onResume: id => practiseSession(subject, { resume: id }),
    onClass: id => {
      const item = all.find(entry => entry.id === id);
      if (item.status === 'new') classIntro(subject, item.content);
      else openClass(subject, item.content);
    },
    onReview: id => startPractice(MOTION_SKILLS.find(skill => skill.id === id)),
    onMistake: id => {
      const skill = MOTION_SKILLS.find(item => item.id === id);
      if (skill) return startPractice(skill);
      // Review the questions missed on this skill, in the class they come from.
      const missed = new Set(state.answerHistory.filter(entry => entry.subject === subject.id && entry.subtopicId === id && !entry.right)
        .map(entry => entry.questionId));
      const owner = all.find(item => item.content.quiz.some(q => missed.has(q.id))) ?? all.find(item => item.content.quiz.some(q => q.skillId === id));
      if (owner) {
        const questions = owner.content.quiz.filter(q => missed.has(q.id) || q.skillId === id).map(q => q.id);
        lesson(subject.id, { content: owner.content, mode: 'review', questions });
      } else practiseSession(subject, { text: `I keep getting ${topicById(subject, id)?.name ?? 'this'} wrong. Can we practise it?` });
    },
  });
}

function ranksTab(body) {
  const goal = state.commit;
  const active = currentStreak(state);
  body.innerHTML = `<div class="ranks-page"><section aria-labelledby="ranks-streak">
    <h2 class="section-title" id="ranks-streak" tabindex="-1">Your streak</h2>
    <div class="streak-count">${spr('flame', 8, active ? '' : 'off')}
      <div><div class="big">${active}</div><span class="muted">${active === 1 ? 'Day streak' : 'Days in a row'}</span></div>
    </div>${weekRow()}
    <div class="empty streak-goal">
      <b>${goal ? `Goal of ${goal} days` : 'No streak goal yet'}</b>
      ${goal ? `<progress value="${Math.min(state.bestStreak, goal)}" max="${goal}" aria-label="Best streak toward your goal"></progress>
        <span class="muted">Best streak: ${state.bestStreak} days</span>` : '<span class="muted">Pick a goal to earn a trophy.</span>'}
      <span class="muted">${state.recharges} streak shield${state.recharges === 1 ? '' : 's'} ready</span>
      <button class="textbtn" type="button" data-goal>${goal ? 'Change streak goal' : 'Set a streak goal'}</button>
    </div>
    <h3 class="section-title">Trophies</h3><div class="trophies">${TROPHIES.map(trophy => {
      const earned = state.bestStreak >= trophy.d;
      return `<div class="pick trophy">${spr('trophy', 4, earned ? trophy.tone : 'off')}<b>${trophy.d} days</b>
        <span class="t">${trophy.name}${earned ? ' · Earned' : ''}</span></div>`;
    }).join('')}</div></section>
    ${state.profile.league ? `<section aria-labelledby="ranks-league"><h2 id="ranks-league" class="section-title">Sample league</h2>
      <p class="muted section-description">See how your stars compare with example players. Your stars are saved on this device.</p>
      ${ranksTable(state.xp)}</section>` : ''}</div>`;
  click(body, '[data-goal]', () => chooseGoal(false));
}

function youTab(body) {
  mountProfile(body, {
    state, tutor, tutorChoices, bindTutorChoices, persist, applyPreferences, renderShortcut,
    onAvatarChange: src => {
      for (const icon of stage.querySelectorAll('[data-tab="you"] img, [data-expand-dock] img')) {
        icon.src = src;
      }
    },
    openSubject: subject => chooseTopic(subject, 'you'),
    reset: status => {
      if (!window.confirm('Erase your Lumino progress and profile preferences on this device, including prior achievements?')) return;
      if (!clearProgress(storage)) {
        status.textContent = 'Progress could not be cleared. Please try again.';
        return;
      }
      clearSessions(storage);
      practiseSessions = [];
      state = freshProgress();
      dismissedReminderDay = undefined;
      applyPreferences();
      welcome();
    },
  });
}

// Offer a refresh when a new version has downloaded, instead of swapping code mid-lesson.
// Refresh asks whichever worker is waiting *now* to take over, then reloads. It never relies on the worker that
// first raised the toast (a later deploy or another tab can retire it) and reloads anyway if no takeover comes.
function watchForUpdates() {
  if (!('serviceWorker' in navigator)) return;
  let refreshing = false;
  const reload = () => { if (refreshing) return; refreshing = true; location.reload(); };
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (refreshing === 'pending') { refreshing = false; reload(); } });
  navigator.serviceWorker.ready.then(registration => {
    const offer = () => {
      if (!navigator.serviceWorker.controller || document.querySelector('.update-toast')) return;
      // Never cover a lesson, class or activity (the toast sits over its Exit button): offer it back home.
      if (!stage.querySelector(':scope > .home')) { heldUpdate = offer; return; }
      const bar = element(`<div class="update-toast" role="status"><span>New things are ready in Lumino!</span><button type="button" class="btn banana">Refresh</button><button type="button" class="iconbtn" aria-label="Later">×</button></div>`);
      const button = bar.querySelector('.btn');
      button.onclick = () => {
        if (refreshing) return;
        button.disabled = true;
        button.textContent = 'Updating…';
        const waiting = registration.waiting;
        if (!waiting) return reload();
        refreshing = 'pending';
        waiting.postMessage('SKIP_WAITING');
        setTimeout(() => { refreshing = false; reload(); }, 3000);
      };
      bar.querySelector('.iconbtn').onclick = () => bar.remove();
      document.body.append(bar);
    };
    if (registration.waiting) offer();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => { if (worker.state === 'installed') offer(); });
    });
  }).catch(() => {});
}

// Swarm layout testing (scripts/swarm.mjs) opens screens directly. Only with ?swarm in the address;
// ?swarm=fresh starts as a brand-new learner. Nothing is exposed without the parameter.
const swarm = new URLSearchParams(location.search).get('swarm');
if (swarm !== null) {
  state = freshProgress();
  if (swarm !== 'fresh') {
    Object.assign(state, { onboarded: true, xp: 128, recharges: 2, commit: 30, streak: 3, bestStreak: 4, tutor: 'linda' });
    Object.assign(state.profile, { name: 'Amani', since: localDay() - 9, league: true });
    state.days = [1, 2, 3].map(back => localDay() - back);
    state.lastDay = state.days[0];
  }
  window.__lumino = {
    home, welcome, lesson, results, chooseGoal, launchWorkshop, openPlayground, byId, classIntro,
    openClass: (id, options) => openClass(subjectById(byId.get(id).subject), byId.get(id), options),
    // `saved` sets what the learner has already done in the book.
    book(id, { saved, ...options } = {}) { if (saved) state.books[id] = saved; lesson(byId.get(id).subject, { content: byId.get(id), ...options }); },
    puzzles(id, { level = 0, number = 1, solved = {}, ...options } = {}) { state.puzzles[id] = { level, numbers: [1, 1, 1].fill(number, level, level + 1), pages: solved, solved: 0 }; openPuzzles(id, options); },
    subject(id) { state.subject = id; },
    chat: (id, text) => practiseSession(subjectById(id), { text }),
    topics: id => chooseTopic(subjectById(id), 'learn'),
    played(ids) { for (const id of ids) state.lessonResults[id] = { attempts: 1, best: 1 }; },
  };
}

applyPreferences();
const launchTab = new URLSearchParams(location.search).get('tab');
if (state.onboarded) home(['learn', 'practise', 'ranks', 'you'].includes(launchTab) ? launchTab : 'learn');
else welcome();
window.__luminoMounted = true;
watchForUpdates();

import('./lumino-app/shortcut.mjs?v=68')
  .then(({ setupShortcut }) => {
    shortcut = setupShortcut(stage, storage);
    renderShortcut();
  })
  .catch(error => console.warn('Lumino shortcut unavailable.', error));
