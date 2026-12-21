// Practise: prompt-first home and the live-tutor session screen.
// Pure helpers (storage, markup, titles) are exported separately so they can be unit tested.

import { subjectById, topicById } from './curriculum.mjs?v=85';
import { cleanQuestion, cleanReplies } from './tutor-client.mjs?v=106';
import { RUNGS, canRetry, hintLadder, nudgeFor } from './socratic.mjs?v=105';
import { optionsArt } from './option-art.mjs?v=107';
import { obj, OBJECTS } from './objects.mjs?v=107';
import { SCENES, renderScene, sceneThumb } from './scenes.mjs?v=105';

export const PRACTISE_KEY = 'lumino.practise.v1';
export const SESSION_GOAL = 5;
const MAX_SESSIONS = 8;
const MAX_MESSAGES = 80;
const TUTOR_IDS = ['linda', 'charles'];

const escapeText = value => String(value).replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

/* ---------- storage ---------- */

function cleanMessage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const role = raw.role === 'user' ? 'user' : raw.role === 'tutor' ? 'tutor' : null;
  if (!role || typeof raw.text !== 'string') return null;
  const message = { role, text: raw.text.slice(0, 2000) };
  if (role === 'tutor' && raw.question) {
    const question = cleanQuestion(raw.question);
    if (question) {
      message.question = question;
      if (Number.isInteger(raw.picked) && raw.picked >= 0 && raw.picked < question.options.length) message.picked = raw.picked;
      // A first wrong pick that was struck out before the retry.
      if (Number.isInteger(raw.tried) && raw.tried !== question.answer && raw.tried >= 0 && raw.tried < question.options.length) message.tried = raw.tried;
    }
  }
  const replies = role === 'tutor' ? cleanReplies(raw.replies) : null;
  if (replies) message.replies = replies;
  if (role === 'tutor' && typeof raw.scene === 'string' && Object.hasOwn(SCENES, raw.scene)) message.scene = raw.scene;
  return message;
}

export function sanitizeSessions(raw) {
  if (!Array.isArray(raw)) return [];
  const sessions = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    if (typeof item.id !== 'string' || !subjectById(item.subject) || !TUTOR_IDS.includes(item.tutor)) continue;
    const messages = (Array.isArray(item.messages) ? item.messages : []).map(cleanMessage).filter(Boolean).slice(-MAX_MESSAGES);
    if (!messages.length) continue;
    sessions.push({
      id: item.id.slice(0, 60), subject: item.subject, tutor: item.tutor,
      title: typeof item.title === 'string' ? item.title.slice(0, 80) : 'Practice',
      updated: Number.isFinite(item.updated) ? item.updated : 0, messages,
    });
  }
  return sessions.sort((a, b) => b.updated - a.updated).slice(0, MAX_SESSIONS);
}

export function loadSessions(storage) {
  try { return sanitizeSessions(JSON.parse(storage?.getItem(PRACTISE_KEY) ?? '[]')); } catch { return []; }
}

export function saveSessions(storage, sessions) {
  if (!storage) return false;
  try { storage.setItem(PRACTISE_KEY, JSON.stringify(sessions.slice(0, MAX_SESSIONS))); return true; } catch { return false; }
}

export function clearSessions(storage) {
  if (!storage) return true;
  try { storage.removeItem(PRACTISE_KEY); return true; } catch { return false; }
}

export function newSession({ subject, tutor, now = Date.now() }) {
  return { id: `p${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`, subject, tutor, title: 'New practice', updated: now, messages: [] };
}

export function sessionTitle(text) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  return clean.length > 48 ? `${clean.slice(0, 47).trimEnd()}…` : clean || 'Practice';
}

export function sessionProgress(session) {
  const asked = session.messages.filter(message => message.question);
  const answered = asked.filter(message => Number.isInteger(message.picked));
  const correct = answered.filter(message => message.picked === message.question.answer).length;
  return { answered: answered.length, correct, pct: Math.min(100, Math.round(answered.length / SESSION_GOAL * 100)) };
}

/* ---------- home ---------- */

export function suggestionsFor(subject) {
  const topics = subject.groups.flatMap(group => group.topics);
  const starter = topicById(subject, subject.starterTopic) ?? topics[0];
  const other = topics.find(topic => topic.id !== starter.id) ?? starter;
  return [`Quiz me on ${starter.name}`, `Explain ${other.name} simply`, 'Give me a hard question'];
}

const PROMPT_ICONS = [
  '<path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 1-1 1.7v.5"/><circle cx="12" cy="17" r=".6" fill="currentColor"/><circle cx="12" cy="12" r="9"/>',
  '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  '<path d="M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.6.7-2.7 1.5-3.5.2 1.5 1 2.3 2 2.5C11 8 11 5.5 12 3z"/><path d="M6 15a6 6 0 0 0 12 0"/>',
];
const svg = (paths, cls = 'pr-icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

/** A class card's picture: the objects its play activity uses, so every class has a bright thumbnail. */
export function classArt(lesson) {
  const play = lesson.play ?? {};
  const names = [...(lesson.book?.pages ?? []).map(page => page.art), play.obj, ...(play.items ?? []).map(item => item?.obj), ...(play.bins ?? []).map(bin => bin.obj),
    ...(play.pieces ?? []).map(piece => piece.obj), play.center, play.container];
  const picked = [...new Set(names.filter(name => name && OBJECTS.includes(name)))].slice(0, 3);
  if (!picked.length) picked.push({ math: 'coin', physics: 'cart', chemistry: 'beaker', biology: 'leaf', english: 'book' }[lesson.subject] ?? 'book');
  return picked.map(name => obj(name)).join('');
}

const STATUS = { new: 'Play first', ready: 'Ready', done: 'Done' };
const statusText = item => item.status === 'done' ? `Done, ${item.best} of ${item.of} right` : item.status === 'ready' ? 'Ready: you played this lesson' : 'Not played on Learn yet';
const chip = item => item.status === 'done' ? `<span class="pr-chip done">★ ${item.best}/${item.of}</span>` : `<span class="pr-chip ${item.status}">${STATUS[item.status]}</span>`;

/**
 * Practise is the classroom. The next class sits on top, every class follows in roadmap order, and the tutor,
 * mistakes and quick reviews sit beside them (below them on a phone).
 */
export function practiseHomeMarkup({ subject, tutor, bands, next, mistakes, reviews = [], sessions, suggestions }) {
  const recent = sessions.slice(0, 4);
  const nextPanel = next ? `<section class="pr-panel pr-next" aria-labelledby="pr-next-title">
      <span class="tag-label">${next.status === 'done' ? 'Take it again' : 'Next class'}</span>
      <div class="pr-next-body">
        <span class="pr-next-art${next.content.concept?.[0]?.scene ? ' has-scene' : ''}" aria-hidden="true">${next.content.concept?.[0]?.scene ? sceneThumb(next.content.concept[0].scene, 0.6) : classArt(next.content)}</span>
        <div><h2 id="pr-next-title">${escapeText(next.title)}</h2>
          <p>${escapeText(next.number)} · ${escapeText(next.band)}</p>${chip(next)}</div>
      </div>
      <button class="btn banana block" type="button" data-class="${escapeText(next.id)}">${next.status === 'new' ? 'See this class' : 'Start the class'}</button>
    </section>` : `<section class="pr-panel pr-next" aria-labelledby="pr-next-title">
      <span class="tag-label">Classroom</span><h2 id="pr-next-title">Every ${escapeText(subject.name)} class is done!</h2>
      <p class="muted">Take any class again below, or ask ${escapeText(tutor.name)} for a challenge.</p></section>`;
  return `
  <div class="practise-home classroom">
    <div class="pr-main">
      ${nextPanel}
      <section class="pr-classes" aria-labelledby="pr-classes-title">
        <h2 class="pr-heading" id="pr-classes-title">${escapeText(subject.name)} classes</h2>
        ${bands.map(band => `<section class="pr-band" aria-label="${escapeText(band.name)}">
          <h3>${escapeText(band.name)} <small>${escapeText(band.level)}</small></h3>
          <ul class="pr-class-grid">${band.classes.map(item => `<li><button class="pr-class" type="button" data-class="${escapeText(item.id)}" data-status="${item.status}"
              aria-label="${escapeText(item.number)} ${escapeText(item.title)}. ${statusText(item)}">
            <span class="pr-class-art" aria-hidden="true">${classArt(item.content)}</span>
            <span class="pr-class-text"><small>${escapeText(item.number)}</small><b>${escapeText(item.title)}</b>${chip(item)}</span>
          </button></li>`).join('')}</ul></section>`).join('')}
      </section>
    </div>
    <aside class="pr-side" aria-label="Help and review">
      <section class="pr-panel pr-ask" data-tutor="${tutor.id}" aria-labelledby="practice-title">
        <div class="pr-hero">
          <div class="pr-portrait" aria-hidden="true"></div>
          <div><h3 id="practice-title">Ask ${escapeText(tutor.name)}</h3>
            <p>Stuck on something? ${escapeText(tutor.name)} will help you think it through.</p></div>
        </div>
        <form class="pr-composer" data-compose>
          <label class="sr" for="pr-input">Message ${escapeText(tutor.name)}</label>
          <input id="pr-input" name="message" type="text" maxlength="500" autocomplete="off" enterkeyhint="send"
            placeholder="Ask ${escapeText(tutor.name)} anything…">
          <button class="pr-send" type="submit" aria-label="Send message" disabled>↑</button>
        </form>
        <div class="pr-suggest" role="group" aria-label="Suggested prompts">
          ${suggestions.map((text, i) => `<button class="pr-prompt" type="button" data-prompt="${escapeText(text)}">${svg(PROMPT_ICONS[i % PROMPT_ICONS.length])}<span>${escapeText(text)}</span><i aria-hidden="true">→</i></button>`).join('')}
        </div>
      </section>
      ${recent.length ? `<section class="pr-section" aria-labelledby="pr-jump">
        <h3 id="pr-jump">Jump back in</h3>
        <ul class="pr-jump" data-scroll-x>${recent.map(session => {
          const { answered, pct } = sessionProgress(session);
          const owner = subjectById(session.subject);
          return `<li><button class="choice pr-jump-card" type="button" data-resume="${escapeText(session.id)}"
            aria-label="Resume ${escapeText(session.title)}, ${answered} of ${SESSION_GOAL} questions answered">
            <span class="pr-ring" style="--pct:${pct}" aria-hidden="true"><span class="pr-ring-num">${pct}%</span></span>
            <span><b>${escapeText(session.title)}</b><small>${escapeText(owner?.name ?? '')} · ${answered} answered</small></span></button></li>`;
        }).join('')}</ul></section>` : ''}
      <section class="pr-panel pr-card" aria-labelledby="pr-mistakes">
        <header>${svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>', 'pr-card-icon pr-card-icon-coral')}
          <div><h3 id="pr-mistakes">Practise your mistakes</h3><p>${mistakes.length ? 'Pick one to try those questions again.' : 'Questions you miss collect here, so you can practise exactly what you need.'}</p></div></header>
        ${mistakes.length
          ? `<div class="practice-choices">${mistakes.map(item => `<button class="choice" type="button" data-mistake="${escapeText(item.id)}">
              <span><b>${escapeText(item.title)}</b><small>${item.misses} different questions missed</small></span></button>`).join('')}</div>`
          : '<p class="pr-empty">Nothing yet. Nice work!</p>'}
      </section>
      ${reviews.length ? `<section class="pr-panel pr-card" aria-labelledby="pr-reviews">
        <header>${svg('<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>', 'pr-card-icon')}
          <div><h3 id="pr-reviews">Quick reviews</h3><p>Three fresh questions each time. They work offline.</p></div></header>
        <div class="practice-choices">${reviews.map(item => `<button class="choice" type="button" data-review="${escapeText(item.id)}"><b>${escapeText(item.title)}</b></button>`).join('')}</div>
      </section>` : ''}
    </aside>
  </div>`;
}

export function bindPractiseHome(body, { onAsk, onResume, onMistake, onClass, onReview }) {
  const form = body.querySelector('[data-compose]');
  const input = form.querySelector('input');
  const send = form.querySelector('.pr-send');
  input.addEventListener('input', () => { send.disabled = !input.value.trim(); });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim();
    if (text) onAsk(text);
  });
  for (const button of body.querySelectorAll('[data-prompt]')) button.addEventListener('click', () => onAsk(button.dataset.prompt));
  for (const button of body.querySelectorAll('[data-resume]')) button.addEventListener('click', () => onResume(button.dataset.resume));
  for (const button of body.querySelectorAll('[data-mistake]')) button.addEventListener('click', () => onMistake(button.dataset.mistake));
  for (const button of body.querySelectorAll('[data-class]')) button.addEventListener('click', () => onClass(button.dataset.class));
  for (const button of body.querySelectorAll('[data-review]')) button.addEventListener('click', () => onReview(button.dataset.review));
}

/* ---------- session ---------- */

export function sessionMarkup({ tutor, subject }) {
  return `<section class="screen pr-session" data-tutor="${tutor.id}" aria-label="Practice with ${escapeText(tutor.name)}">
    <header class="pr-session-top">
      <button type="button" class="textbtn" data-exit>← Practise</button>
      <div class="pr-who"><span class="pr-avatar" aria-hidden="true"></span>
        <span><b>${escapeText(tutor.name)}</b><small>${escapeText(subject.name)} · AI preview</small></span></div>
      <span class="pr-count" data-count></span>
    </header>
    <div class="pr-log" role="log" aria-live="polite" aria-label="Conversation" data-log tabindex="0"></div>
    <div class="pr-quick" data-quick role="group" aria-label="Quick replies"></div>
    <form class="pr-composer" data-compose>
      <label class="sr" for="pr-session-input">Message ${escapeText(tutor.name)}</label>
      <input id="pr-session-input" name="message" type="text" maxlength="500" autocomplete="off" enterkeyhint="send" placeholder="Reply to ${escapeText(tutor.name)}…">
      <button class="pr-send" type="submit" aria-label="Send message" disabled>↑</button>
      <button class="pr-send pr-stop" type="button" aria-label="Stop reply" data-stop hidden>■</button>
    </form>
  </section>`;
}

const QUICK_REPLIES = ['Another question', 'Explain it differently', 'Make it harder'];

export function bindSession(node, { session, subject, tutor, client, reducedMotion, onChange, onAnswer, onExit, initialText }) {
  const log = node.querySelector('[data-log]');
  const quick = node.querySelector('[data-quick]');
  const form = node.querySelector('[data-compose]');
  const input = form.querySelector('input');
  const send = form.querySelector('button[type="submit"]');
  const stop = form.querySelector('[data-stop]');
  const count = node.querySelector('[data-count]');
  let controller = null;
  let busy = false;
  let disposed = false;

  const scrollDown = () => { log.scrollTop = log.scrollHeight; };

  function updateCount() {
    const { answered } = sessionProgress(session);
    count.textContent = `${answered} of ${SESSION_GOAL}`;
    count.setAttribute('aria-label', `${answered} of ${SESSION_GOAL} questions answered`);
  }

  function updateControls() {
    send.hidden = busy;
    stop.hidden = !busy;
    send.disabled = !input.value.trim();
    log.setAttribute('aria-busy', String(busy));
    renderQuick();
  }

  function renderQuick() {
    quick.replaceChildren();
    const last = session.messages.at(-1);
    const ready = !busy && last?.role === 'tutor' && (!last.question || Number.isInteger(last.picked));
    if (!ready) return;
    for (const label of last.replies ?? QUICK_REPLIES) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'chip';
      button.textContent = label;
      button.addEventListener('click', () => submit(label));
      quick.append(button);
    }
  }

  function showScene(el, name) {
    el.querySelector('.scene')?.remove();
    el.insertAdjacentHTML('afterbegin', renderScene({ name }));
    el.classList.add('has-scene');
  }

  function bubble(message) {
    const el = document.createElement('div');
    el.className = `pr-msg ${message.role}`;
    const text = document.createElement('p');
    text.className = 'pr-text';
    text.textContent = message.text;
    el.append(text);
    if (message.scene) showScene(el, message.scene);
    log.append(el);
    return { el, text };
  }

  function renderQuestion(parent, message) {
    const question = message.question;
    const asked = { type: 'mcq', options: question.options, answer: question.answer, nudges: question.nudges, hints: question.hints };
    const ladder = hintLadder(asked);
    let shown = 0;
    const wrap = document.createElement('div');
    wrap.className = 'pr-question';
    wrap.setAttribute('role', 'group');
    const stem = document.createElement('p');
    stem.className = 'pr-stem';
    stem.id = `pr-q-${Math.random().toString(36).slice(2, 8)}`;
    stem.textContent = question.stem;
    wrap.setAttribute('aria-labelledby', stem.id);
    const options = document.createElement('div');
    options.className = 'choices art-choices';
    const help = document.createElement('div');
    help.className = 'pr-help';
    const hintButton = document.createElement('button');
    hintButton.type = 'button';
    hintButton.className = 'hint-btn';
    const feedback = document.createElement('p');
    feedback.className = 'pr-explain';
    feedback.setAttribute('role', 'status');
    const done = () => Number.isInteger(message.picked);

    function updateHint() {
      hintButton.hidden = done() || shown >= Math.min(RUNGS, ladder.length);
      hintButton.textContent = shown ? `Another hint (${shown + 1} of ${Math.min(RUNGS, ladder.length)})` : 'Need a hint?';
    }
    hintButton.addEventListener('click', () => {
      const line = document.createElement('p');
      line.className = 'pr-hint';
      line.textContent = ladder[shown++];
      help.append(line);
      updateHint();
      scrollDown();
    });

    function ruleOut() {
      const button = options.children[message.tried];
      button.classList.add('ruled');
      button.disabled = true;
      button.setAttribute('aria-label', `${question.options[message.tried]}, ruled out`);
      const verdict = document.createElement('strong');
      verdict.textContent = 'Not yet. ';
      feedback.replaceChildren(verdict, document.createTextNode(nudgeFor(asked, message.tried)));
      feedback.dataset.result = 'nudge';
    }

    function reveal() {
      const right = message.picked === question.answer;
      options.querySelectorAll('button').forEach((button, index) => {
        button.disabled = true;
        if (index === question.answer) button.classList.add('right');
        else if (index === message.picked) button.classList.add('wrong');
      });
      const verdict = document.createElement('strong');
      verdict.textContent = right ? (Number.isInteger(message.tried) ? 'You worked it out. ' : 'That’s right. ') : 'Not quite. ';
      feedback.replaceChildren(verdict, document.createTextNode(question.explanation));
      feedback.dataset.result = right ? 'right' : 'retry';
      updateHint();
    }

    const art = optionsArt(question.options, subject.id);
    question.options.forEach((label, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice';
      const text = document.createElement('b');
      text.textContent = label;
      button.insertAdjacentHTML('beforeend', art[index]);
      button.append(text);
      button.addEventListener('click', () => {
        if (done() || index === message.tried) return;
        const first = !Number.isInteger(message.tried);
        const right = index === question.answer;
        // Only the first attempt counts towards mistakes, as in lessons.
        if (first) onAnswer({ questionId: question.id, topicId: question.topicId, subjectId: subject.id, right, given: label });
        if (first && !right && canRetry(asked)) {
          message.tried = index;
          ruleOut();
          onChange(session);
          scrollDown();
          return;
        }
        const before = sessionProgress(session).answered;
        message.picked = index;
        reveal();
        onChange(session);
        updateCount();
        if (before + 1 === SESSION_GOAL) addNote(`${SESSION_GOAL} questions answered. Keep going, or head back whenever you like.`);
        renderQuick();
        scrollDown();
        quick.querySelector('button')?.focus({ preventScroll: true });
      });
      options.append(button);
    });
    help.append(hintButton);
    wrap.append(stem, options, help, feedback);
    if (Number.isInteger(message.tried)) ruleOut();
    if (done()) reveal();
    updateHint();
    parent.append(wrap);
  }

  function addNote(text) {
    const note = document.createElement('p');
    note.className = 'pr-note';
    note.textContent = text;
    log.append(note);
  }

  function renderHistory() {
    for (const message of session.messages) {
      const { el } = bubble(message);
      if (message.question) renderQuestion(el, message);
    }
    scrollDown();
  }

  async function runTurn() {
    busy = true;
    controller = new AbortController();
    const history = session.messages.slice();
    const reply = { role: 'tutor', text: '' };
    const { el, text } = bubble(reply);
    const typing = document.createElement('span');
    typing.className = 'pr-typing';
    typing.setAttribute('aria-hidden', 'true');
    typing.innerHTML = '<i></i><i></i><i></i>';
    el.append(typing);
    updateControls();
    scrollDown();
    let pending = '';
    const flush = () => { if (pending) { reply.text += pending; text.textContent = reply.text; pending = ''; } };
    try {
      for await (const event of client.send({ tutorId: tutor.id, subjectId: subject.id, messages: history, signal: controller.signal })) {
        if (disposed) return;
        typing.remove();
        if (event.type === 'text') {
          pending += event.delta;
          if (!reducedMotion) { flush(); scrollDown(); }
        } else if (event.type === 'question') {
          flush();
          reply.question = event.question;
          renderQuestion(el, reply);
        } else if (event.type === 'scene') {
          reply.scene = event.name;
          showScene(el, event.name);
        } else if (event.type === 'done' && event.replies) {
          reply.replies = event.replies;
        }
      }
      flush();
    } catch (error) {
      flush();
      typing.remove();
      if (error?.name !== 'AbortError') {
        reply.text ||= 'I couldn’t answer that just now. Try again in a moment.';
        text.textContent = reply.text;
        el.classList.add('error');
      }
    } finally {
      typing.remove();
      busy = false;
      controller = null;
    }
    if (disposed) return;
    if (!reply.text && !reply.question) el.remove();
    else {
      if (!reply.text) text.remove();
      session.messages.push(reply);
      onChange(session);
    }
    updateControls();
    scrollDown();
  }

  function submit(raw) {
    const value = String(raw).trim();
    if (!value || busy) return;
    const message = { role: 'user', text: value.slice(0, 500) };
    session.messages.push(message);
    bubble(message);
    onChange(session);
    input.value = '';
    runTurn();
  }

  form.addEventListener('submit', event => { event.preventDefault(); submit(input.value); });
  input.addEventListener('input', () => { send.disabled = busy || !input.value.trim(); });
  stop.addEventListener('click', () => { controller?.abort(); input.focus(); });
  node.querySelector('[data-exit]').addEventListener('click', () => { controller?.abort(); onExit(); });

  updateCount();
  renderHistory();
  updateControls();
  if (initialText) submit(initialText);
  else if (session.messages.at(-1)?.role === 'user') runTurn();

  return () => { disposed = true; controller?.abort(); };
}
