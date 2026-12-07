import { inZone, sceneDescription, solved, startScene } from './maths-scenes.mjs';
import { escapeHTML as esc } from './profile.mjs?v=66';

function layout(scene, state) {
  const bench = { id: 'bench', label: 'Bench', x: 3, y: 72, w: 94, h: 25 };
  if (scene.kind === 'balance' && state.phase === 'weigh') return [
    { id: 'left', label: 'Left pan', x: 4, y: 31, w: 42, h: 29 },
    { id: 'right', label: 'Right pan', x: 54, y: 31, w: 42, h: 29 }, bench,
  ];
  if (scene.kind === 'balance') return [
    ...Array.from({ length: scene.bags }, (_, i) => ({
      id: 'bag' + i, label: 'Refill ' + (i + 1), x: 3 + i * (96 / scene.bags), y: 26, w: 90 / scene.bags, h: 37,
    })), bench,
  ];
  return [{ id: 'target', label: { fractions: scene.cake ? 'Plate' : 'Chocolate wrapper',
    pattern: scene.practice ? 'Fourth shelf' : 'Fourth doorstep', patio: 'Patio frame' }[scene.kind],
  x: 8, y: 13, w: 84, h: 51 }, bench];
}

const rect = ({ x, y, w, h }) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
const button = (action, title, style = 'textbtn') =>
  `<button type="button" class="${style}" data-command="${action}">${title}</button>`;

function background(scene, state) {
  if (scene.kind === 'balance') {
    if (state.phase === 'share') return '';
    return `<div class="math-lever" aria-hidden="true"></div><div class="math-stand" aria-hidden="true"></div>
      <div class="math-cases" aria-label="${scene.bags} sealed ${esc(scene.object.toLowerCase())}">${'<span>x</span>'.repeat(scene.bags)}</div>`;
  }
  if (scene.kind === 'fractions') {
    if (!scene.cake) return '<div class="math-bar" aria-hidden="true">' + '<i></i>'.repeat(6) + '<b></b><b></b></div>';
    const placed = inZone(state, 'target');
    const size = placed.filter(piece => piece.kind !== 'small').reduce((sum, piece) => sum + piece.size, 0);
    return `<div class="math-cake ${placed.some(piece => piece.kind === 'small') ? 'has-small' : ''}" style="--fill:${270 + size * 45}deg" aria-hidden="true"></div>`;
  }
  if (scene.kind === 'pattern') {
    return `<div class="math-pattern" aria-label="First three examples">${[1, 2, 3].map(n =>
      `<div aria-label="${scene.end + n * scene.step} ${scene.practice ? 'jars' : 'tiles'}">${'<i class="math-end"></i>'.repeat(scene.end === 2 ? 1 : 0)}${'<i class="math-motif"></i>'.repeat(n)}<i class="math-end"></i></div>`).join('')}</div>`;
  }
  return `<div class="math-grid" style="--wide:${state.width + 1};--tall:${state.width}" aria-hidden="true"></div>`;
}

export function sceneHint(scene, state) {
  if (scene.kind === 'balance' && state.phase === 'share')
    return 'Would each refill weigh the same as a sealed bag? Compare the counts.';
  if (scene.kind === 'balance')
    return inZone(state, 'left').length === inZone(state, 'right').length - scene.bags * scene.answer
      ? 'What could you lift from the left and match on the right?'
      : 'Compare the pans. Can you restore the balance while leaving the removed piece on the bench?';
  if (scene.kind === 'fractions') return scene.cake
    ? 'Compare the missing space to the pieces from the same cake.' : 'Look at how many equal squares fit in the wrapper.';
  if (scene.kind === 'pattern') return 'Which pieces stay the same in each row? What gets added?';
  return 'Look for stones left over or empty spaces. Try changing the width by one.';
}

export const playgroundSession = lesson => ({ phase: 0, states: lesson.scenes.map(startScene), history: [[], []], hints: ['', ''] });

export function mountMaths(node, lesson, content, session, actions) {
  const phase = session.phase;
  const practice = phase === 2;
  const index = Number(practice);
  const scene = lesson.scenes[index];
  const state = () => session.states[index];
  const history = session.history[index];
  const locked = phase === 1 || (practice && session.passed);
  let selected, drag, frame;
  const points = new Map();
  let angle = 0, angularVelocity = 0, time, lag = 0;


  node.innerHTML = `<header class="topline">${button('exit', '× Exit lesson')}<span>${['Playground', 'What worked', 'Practise'][phase]}</span></header>
    <article class="math-card lesson-card">
      <div class="math-heading"><h2>${esc(content.title)}</h2>${button('structured', 'Work it through')}</div>
      <p>${phase === 1 ? esc(session.explanation ?? lesson.explanation) : scene.prompt}</p>
      <div class="math-world math-${scene.kind}" role="group" aria-label="Interactive playground"></div>
      <p class="math-reading" role="status"></p>
      <div class="math-tools"></div>
      <div class="math-next"></div>
    </article>
    ${phase === 1 ? '' : `<details class="math-tutor"><summary>${esc(actions.tutorName)} · Ask for a hint</summary>
      <form><label>Your question <input name="question" maxlength="250" placeholder="What changed?"></label><button class="btn secondary">Ask</button></form>
      <p role="status">${esc(session.hints[index])}</p><small>Local playground hints</small></details>`}`;
  const world = node.querySelector('.math-world');
  const reading = node.querySelector('.math-reading');
  const tools = node.querySelector('.math-tools');
  const next = node.querySelector('.math-next');

  function render() {
    const current = state();
    const focused = document.activeElement;
    const pieceId = focused?.dataset.piece;
    const dropId = focused?.dataset.zone;
    const widthFocused = focused?.matches('[data-width]');
    const toolId = tools.contains(focused) && focused.dataset.command;
    const zones = layout(scene, current);
    const complete = solved(scene, current);
    world.innerHTML = zones.map(zone => `<button class="math-zone" type="button" data-zone="${zone.id}" style="${rect(zone)}" ${locked ? 'disabled' : ''}>${zone.label}</button>`).join('') +
      background(scene, current) + zones.map(zone => {
        const tokens = inZone(current, zone.id);
        return tokens.map((piece, i) => {
          let cols = zone.id === 'bench' ? 10 : scene.kind === 'patio' ? current.width + 1 : scene.kind === 'pattern' ? 7 : 6;
          const rows = Math.max(1, Math.ceil(tokens.length / cols));
          let x = zone.x + zone.w * ((i % cols + .5) / cols);
          let y = zone.y + zone.h * (.3 + .65 * (Math.floor(i / cols) + .5) / rows);
          if (zone.id === 'target' && scene.kind === 'patio') {
            x = 25 + 50 * (i % cols + .5) / cols;
            y = 20 + 40 * (Math.floor(i / cols) + .5) / current.width;
          }
          if (zone.id === 'target' && scene.kind === 'fractions') {
            x = scene.cake ? 68 + i * 9 : 37 + i * 14;
            y = 49;
          }
          const point = points.get(piece.id) ?? { x, y, vx: 0, vy: 0 };
          Object.assign(point, { targetX: x, targetY: y, zone: zone.id });
          points.set(piece.id, point);
          return `<button type="button" class="math-piece math-${piece.kind}" data-piece="${piece.id}" data-size="${piece.size ?? 1}"
            aria-label="${esc(piece.label)} ${i + 1}, ${zone.label}" aria-pressed="${selected === piece.id}"
            style="left:${point.x}%;top:${point.y}%" ${locked ? 'disabled' : ''}></button>`;
        }).join('');
      }).join('');
    world.classList.toggle('is-solved', complete);
    reading.textContent = phase === 1 ? lesson.equation : sceneDescription(scene, current);
    tools.innerHTML = locked ? '' : [
      scene.kind === 'patio' ? `<label>Width <input data-width type="range" min="1" max="5" value="${current.width}"></label>` : '',
      scene.kind === 'patio' ? button('row', 'Lay a row') : '',
      scene.kind === 'balance' && current.phase === 'weigh' ? button('pair', 'Lift one from each pan') : '',
      scene.kind === 'balance' && scene.bags > 1 && current.phase === 'weigh' &&
        !inZone(current, 'left').length && inZone(current, 'right').length === scene.bags * scene.answer
        ? button('share', 'Pack the refills', 'btn secondary') : '',
      button('undo', 'Undo'), button('reset', 'Reset'),
    ].join('');
    tools.querySelector('[data-command=undo]')?.toggleAttribute('disabled', !history.length);
    tools.querySelector('[data-command=pair]')?.toggleAttribute('disabled', !inZone(current, 'left').length || !inZone(current, 'right').length);
    tools.querySelector('[data-command=row]')?.toggleAttribute('disabled', !inZone(current, 'bench').length || inZone(current, 'target').length >= current.width * (current.width + 1));
    next.innerHTML = phase === 1 ? button('practice', 'Practise', 'btn block')
      : practice && (complete || session.passed) ? `<fieldset><legend>${lesson.check[0]}</legend>
        ${lesson.check[1].map((choice, i) => `<button class="choice" data-check="${i}" ${session.passed ? 'disabled' : ''}>${choice}</button>`).join('')}</fieldset>
        <p role="status">${session.passed ? 'Correct!' : session.tried ? 'Try again. Check your playground.' : ''}</p>
        ${session.passed ? button('finish', 'Finish lesson', 'btn block') : ''}`
        : complete ? button('explain', 'See what worked', 'btn block') : '';
    if (pieceId) world.querySelector(`[data-piece="${pieceId}"]`)?.focus({ preventScroll: true });
    if (dropId) world.querySelector(`[data-zone="${dropId}"]`)?.focus({ preventScroll: true });
    if (widthFocused) tools.querySelector('[data-width]')?.focus({ preventScroll: true });
    if (toolId) {
      const replacement = tools.querySelector(`[data-command="${toolId}"]:enabled`);
      (replacement ?? tools.querySelector('[data-command=share]') ?? world.querySelector('[data-piece]:enabled'))?.focus({ preventScroll: true });
    }
  }

  function update(change) {
    history.push(structuredClone(state()));
    change(state());
    selected = undefined;
    render();
  }

  function place(id, target) {
    const piece = state().pieces.find(item => item.id === id);
    if (!piece || !target || target === piece.zone) return;
    const placed = inZone(state(), target);
    if (target === 'target' && (scene.kind === 'patio'
      ? placed.length >= state().width * (state().width + 1)
      : scene.kind === 'fractions' && placed.reduce((n, p) => n + p.size, 0) + piece.size > 2)) {
      reading.textContent = 'That space is full. Lift a piece out first.';
      return;
    }
    const zones = layout(scene, state());
    const from = zones.find(zone => zone.id === piece.zone).label;
    const to = zones.find(zone => zone.id === target).label;
    update(current => {
      piece.zone = target;
      current.lastMove = `You moved a ${piece.label.toLowerCase()} from ${from.toLowerCase()} to ${to.toLowerCase()}.`;
    });
  }

  function tick(now) {
    const reduced = actions.reduceMotion();
    lag += Math.min(.05, (now - (time ?? now)) / 1000);
    time = now;
    const dt = 1 / 120;
    const torque = scene.kind === 'balance' && state().phase === 'weigh'
      ? Math.max(-5, Math.min(5, scene.bags * scene.answer + inZone(state(), 'left').length - inZone(state(), 'right').length)) : 0;
    while (lag >= dt) {
      angularVelocity += (torque * 85 - angle * 42 - angularVelocity * 9) * dt;
      angle += angularVelocity * dt;
      for (const [id, point] of points) {
        if (drag?.moving && drag.id === id) continue;
        point.vx += ((point.targetX - point.x) * 130 - point.vx * 17) * dt;
        point.vy += ((point.targetY - point.y) * 150 - point.vy * 15) * dt;
        point.x += point.vx * dt;
        point.y += point.vy * dt;
        if (point.y > 96) { point.y = 96; point.vy *= -.25; }
      }
      lag -= dt;
    }
    const tilt = reduced ? torque * 2 : angle;
    world.style.setProperty('--angle', -tilt + 'deg');
    world.style.setProperty('--pan-offset', tilt * .85 + 'px');
    for (const element of world.querySelectorAll('[data-piece]')) {
      const point = points.get(element.dataset.piece);
      const snap = reduced && !(drag?.moving && drag.id === element.dataset.piece);
      element.style.left = (snap ? point.targetX : point.x) + '%';
      element.style.top = (snap ? point.targetY : point.y) + '%';
      element.style.marginTop = (point.zone === 'left' ? tilt * .85 : point.zone === 'right' ? -tilt * .85 : 0) + 'px';
    }
    frame = requestAnimationFrame(tick);
  }

  world.onpointerdown = event => {
    const token = event.target.closest('[data-piece]');
    if (locked || !token || drag || event.button !== 0) return;
    drag = { id: token.dataset.piece, pointer: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
    world.setPointerCapture(event.pointerId);
  };
  world.onpointermove = event => {
    if (drag?.pointer !== event.pointerId) return;
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) > 5) drag.moving = true;
    if (!drag.moving) return;
    const bounds = world.getBoundingClientRect();
    const point = points.get(drag.id);
    point.x = (event.clientX - bounds.left) / bounds.width * 100;
    point.y = (event.clientY - bounds.top) / bounds.height * 100;
    point.vx = point.vy = 0;
  };
  world.onpointerup = event => {
    if (drag?.pointer !== event.pointerId) return;
    const { id, moving } = drag;
    drag = undefined;
    if (!moving) {
      selected = selected === id ? undefined : id;
      render();
      return;
    }
    const point = points.get(id);
    const target = layout(scene, state()).find(({ x, y, w, h }) =>
      point.x >= x && point.x <= x + w && point.y >= y && point.y <= y + h);
    place(id, target?.id);
  };
  world.onlostpointercapture = world.onpointercancel = () => { drag = undefined; };
  node.onclick = event => {
    const control = event.target.closest('button');
    if (!control) return;
    const { command, piece, zone, check } = control.dataset;
    if (piece && event.detail === 0) {
      selected = selected === piece ? undefined : piece;
      render();
    }
    if (zone && selected) place(selected, zone);
    if (check !== undefined && !session.passed) {
      const right = Number(check) === lesson.check[2];
      if (!session.tried) actions.answer(Number(check), right);
      session.tried = true;
      session.passed = right;
      render();
      next.querySelector(right ? '[data-command=finish]' : `[data-check="${check}"]`)?.focus();
    }
    if (command === 'exit') actions.exit();
    if (command === 'structured') actions.structured([sceneDescription(scene, state()), state().lastMove].filter(Boolean).join(' '));
    if (command === 'explain' && solved(scene, state())) {
      if (scene.cake && inZone(state(), 'target').length === 2)
        session.explanation = 'Correct! Two eighths make the missing quarter, so the cake is whole.';
      actions.advance(1);
    }
    if (command === 'practice') actions.advance(2);
    if (command === 'finish' && session.passed) actions.finish();
    if (command === 'undo' && history.length) {
      session.states[index] = history.pop();
      selected = undefined;
      render();
      tools.querySelector(history.length ? '[data-command=undo]' : '[data-command=reset]').focus();
    }
    if (command === 'reset') update(() => { session.states[index] = startScene(scene); });
    if (command === 'pair') {
      const pair = [inZone(state(), 'left')[0], inZone(state(), 'right')[0]];
      if (pair.every(Boolean)) update(current => {
        pair.forEach(item => { item.zone = 'bench'; });
        current.lastMove = 'You lifted one from each pan.';
      });
    }
    if (command === 'share') update(current => {
      current.pieces = current.pieces.filter(item => item.zone === 'right');
      current.pieces.forEach(item => { item.zone = 'bench'; });
      current.phase = 'share';
      current.lastMove = 'You moved the remaining loose beads to the packing bench.';
    });
    if (command === 'row') update(current => {
      const room = current.width * (current.width + 1) - inZone(current, 'target').length;
      inZone(current, 'bench').slice(0, Math.min(room, current.width + 1)).forEach(item => { item.zone = 'target'; });
    });
  };
  tools.onchange = event => {
    if (!event.target.matches('[data-width]')) return;
    const width = Number(event.target.value);
    update(current => {
      current.width = width;
      inZone(current, 'target').slice(width * (width + 1)).forEach(item => { item.zone = 'bench'; });
    });
  };
  node.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const question = event.currentTarget.elements.question.value;
    const description = sceneDescription(scene, state());
    const hint = sceneHint(scene, state());
    const reply = /why|what|chang|tip/i.test(question)
      ? [state().lastMove, description, hint].filter(Boolean).join(' ') : hint;
    session.hints[index] = reply;
    node.querySelector('.math-tutor [role=status]').textContent = reply;
  });
  render();
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}
