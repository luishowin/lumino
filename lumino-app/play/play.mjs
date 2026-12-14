// Hands-on play activities: drag fruit into baskets, share sweets onto plates, sort cards into bins,
// put pieces into a leaf or a circuit, hop a frog along a number line, roll a bike along a track.
// Rules live in rules.mjs; this file draws them and handles the moving.
import { dragArea, buzz, esc } from '../playground/core.mjs?v=89';
import { obj } from '../objects.mjs?v=105';
import { sfx, jingle } from '../sound.mjs?v=89';
import { accepts, check, initial, isSlider, place, snap, tokens, total, tray, zones } from './rules.mjs?v=105';

const reduced = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');

/** A short burst of colourful confetti over `host`. It flies in a fixed layer over the whole screen,
 *  so the pieces never widen the page or make it scroll. */
export function confetti(host, count = 28) {
  if (!host || reduced()) return;
  const box = host.getBoundingClientRect();
  const layer = document.createElement('div');
  layer.className = 'confetti';
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = `--ox:${Math.round(box.left + box.width / 2)}px;--oy:${Math.round(box.top + box.height * .4)}px`;
  const colours = ['#FFE135', '#FF7A5C', '#6AF4BF', '#3BB4FF', '#A45CFF', '#FF8FB1'];
  layer.innerHTML = Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 130;
    return `<i style="--c:${colours[i % colours.length]};--x:${Math.cos(angle) * dist}px;--y:${Math.sin(angle) * dist - 60}px;--r:${Math.random() * 720 - 360}deg;--d:${Math.random() * .12}s"></i>`;
  }).join('');
  document.body.append(layer);
  setTimeout(() => layer.remove(), 1500);
}

/**
 * Mount an activity in `host`.
 * Openers (graded: false) bounce wrong drops back and call onSolved once the goal is met.
 * Test questions (graded: true) accept any arrangement and report each change through onChange; a Check button submits.
 * locked: true shows a finished answer, marking each piece right or wrong.
 */
export function mountPlay(host, spec, { graded = false, locked = false, start, onChange, onSolved, onMiss } = {}) {
  const all = tokens(spec);
  let state = start ? structuredClone(start) : initial(spec);
  let picked = null, fresh = null, nope = null, solved = locked ? check(spec, state).solved : false;
  let stopDrag = () => {}, stopSlide = () => {};
  host.classList.add('play', 'play-' + spec.kind);
  host.classList.toggle('play-locked', locked);

  const tokenHTML = (t, zoneId) => {
    const mark = locked && zoneId ? (accepts(spec, t, zoneId) ? ' ok' : ' bad') : '';
    const cls = `${t.text ? 'pl-card' : 'pl-token'}${picked === t.id ? ' picked' : ''}${fresh === t.id ? ' fresh' : ''}${nope === t.id ? ' nope' : ''}${mark}`;
    const label = t.text ?? (t.label ? `${t.label} ${t.obj}` : t.obj);
    return `<button type="button" class="${cls}" data-token="${t.id}" ${locked ? 'disabled' : ''} aria-label="${esc(label)}">${t.obj ? obj(t.obj) : ''}${
      t.text ? `<span>${esc(t.text)}</span>` : t.label ? `<b>${esc(t.label)}</b>` : ''}</button>`;
  };
  const pile = id => state.zones[id].map(tid => tokenHTML(all[tid], id)).join('');
  const box = () => locked ? '' : `<div class="pl-box drop-zone" data-zone="tray" aria-label="${esc(spec.boxLabel ?? 'Box')}">
      <div class="pl-tray" data-scroll-x>${tray(spec, state).map(t => tokenHTML(t)).join('') || '<span class="pl-empty">All used!</span>'}</div>
      <button type="button" class="pl-reset" data-play="reset" aria-label="Start again">↻</button></div>`;

  function stage() {
    const result = check(spec, state);
    switch (spec.kind) {
      case 'collect': {
        const fixed = (spec.fixed ?? []).flatMap(f => Array.from({ length: f.count ?? 1 }, () =>
          `<span class="pl-token fixed" aria-hidden="true">${obj(f.obj)}${f.label ? `<b>${esc(f.label)}</b>` : ''}</span>`)).join('');
        const colour = spec.colors ? [...spec.colors].reverse().find(([at]) => total(spec, state) >= at)?.[1] : '';
        return `<div class="pl-stage"><div class="pl-target drop-zone${result.solved ? ' done' : ''}" data-zone="target" aria-label="${esc(spec.containerLabel ?? 'Basket')}"
            ${colour ? `style="--liquid:${colour}"` : ''}>${obj(spec.container ?? 'basket', { className: 'pl-container' })}<div class="pl-pile">${fixed}${pile('target')}</div></div>
          <output class="pl-count${result.solved ? ' done' : ''}" aria-live="polite"><b>${total(spec, state)}</b>${spec.unit ? `<small>${esc(spec.unit)}</small>` : ''}</output></div>`;
      }
      case 'share':
        return `<div class="pl-groups" style="--n:${spec.groups}">${zones(spec).map((z, i) => `<div class="pl-group drop-zone${result.solved ? ' done' : ''}" data-zone="${z.id}"
            aria-label="${esc(spec.groupLabel ?? 'Plate')} ${i + 1}">${obj(spec.container ?? 'plate', { className: 'pl-container' })}<div class="pl-pile">${pile(z.id)}</div>
            <span class="pl-badge">${state.zones[z.id].length}</span></div>`).join('')}</div>`;
      case 'sort':
        return `<div class="pl-bins" style="--n:${spec.bins.length}">${spec.bins.map(b => `<div class="pl-bin drop-zone" data-zone="${b.id}" aria-label="${esc(b.label)}">
            <header>${b.obj ? obj(b.obj) : ''}<b>${esc(b.label)}</b></header><div class="pl-pile">${pile(b.id)}</div></div>`).join('')}</div>`;
      case 'order': {
        const long = all.some(t => t.text.length > 14);
        return `<ol class="pl-slots${long ? ' long' : ''}">${zones(spec).map((z, i) => `<li class="pl-slot drop-zone" data-zone="${z.id}" aria-label="Place ${i + 1}">
            <span class="pl-slot-n">${spec.slotLabels?.[i] ?? i + 1}</span>${pile(z.id)}</li>`).join('')}</ol>`;
      }
      case 'slots': {
        const socket = s => `<div class="pl-socket drop-zone${state.zones[s.id].length ? ' full' : ''}" data-zone="${s.id}" aria-label="${esc(s.label)}">
            ${pile(s.id) || `<small>${esc(s.label)}</small>`}</div>`;
        const sentence = spec.sentence ? `<p class="pl-sentence">${spec.sentence.split('___').map((part, i, parts) =>
          esc(part) + (i < parts.length - 1 ? socket(spec.slots[i]) : '')).join('')}</p>` : '';
        return `<div class="pl-scene pl-scene-${spec.scene ?? 'row'}${result.solved ? ' done' : ''}">
            ${spec.center ? `<div class="pl-center">${obj(result.solved && spec.centerDone ? spec.centerDone : spec.center)}</div>` : ''}
            ${sentence || `<div class="pl-sockets" style="--n:${spec.slots.length}">${spec.slots.map(socket).join('')}</div>`}
            ${result.solved && spec.result ? `<div class="pl-result">${spec.result.map((name, i) => `<span style="--i:${i}">${obj(name)}</span>`).join('')}</div>` : ''}</div>`;
      }
    }
    return '';
  }

  // ---------- slider kinds: hop and track ----------
  const lo = spec.from ?? 0, hi = spec.to ?? spec.length ?? 10;
  const pct = v => 6 + (v - lo) / (hi - lo || 1) * 88;
  function hops(value) {
    // Tens first, then ones, from the start to the frog.
    const out = [];
    let at = spec.start, dir = Math.sign(value - at);
    const big = spec.jump ?? 10;
    while (dir && Math.abs(value - at) >= big) { out.push([at, at + dir * big]); at += dir * big; }
    if (at !== value) out.push([at, value]);
    return out;
  }
  function sliderMarkup() {
    const ticks = [];
    const tick = spec.tick ?? spec.jump ?? 1;
    for (let v = lo, i = 0; v <= hi + 1e-9; v += tick, i++) {
      const labelled = i % (spec.labelEvery ?? 1) === 0;
      ticks.push(`<i class="${labelled ? 'lab' : ''}" style="left:${pct(v)}%">${labelled ? `<span>${+v.toFixed(2)}</span>` : ''}</i>`);
    }
    const rider = spec.kind === 'hop' ? 'frog' : spec.obj ?? 'bike';
    return `<div class="pl-line pl-line-${spec.kind}" data-line>
        <svg class="pl-arcs" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" data-arcs></svg>
        <div class="pl-axis"></div>${ticks.join('')}
        ${spec.kind === 'track' ? `<div class="pl-trail" data-trail></div>${spec.flag !== false ? `<span class="pl-flag" style="left:${pct(spec.flagAt ?? spec.from ?? 0)}%"></span>` : ''}` : ''}
        <button type="button" class="pl-rider pl-rider-${rider}" data-rider role="slider" aria-label="${esc(spec.riderLabel ?? (spec.kind === 'hop' ? 'Frog' : 'Position'))}"
          aria-valuemin="${lo}" aria-valuemax="${hi}" ${locked ? 'disabled' : ''}>${obj(rider)}</button>
      </div>
      <output class="pl-count" aria-live="polite" data-value></output>`;
  }
  function paintSlider() {
    const v = state.value, line = host.querySelector('[data-line]');
    if (!line) return;
    const rider = line.querySelector('[data-rider]');
    rider.style.left = pct(v) + '%';
    rider.setAttribute('aria-valuenow', v);
    rider.setAttribute('aria-valuetext', `${v}${spec.unit ? ' ' + spec.unit : ''}`);
    const result = check(spec, state);
    host.querySelector('[data-value]').innerHTML = `<b>${v}</b>${spec.unit ? `<small>${esc(spec.unit)}</small>` : ''}`;
    host.querySelector('[data-value]').classList.toggle('done', !graded && result.solved);
    if (spec.kind === 'hop') {
      line.querySelector('[data-arcs]').innerHTML = hops(v).map(([a, b]) => {
        const x1 = pct(a), x2 = pct(b), h = Math.min(36, 8 + Math.abs(x2 - x1) * 1.6);
        return `<path d="M${x1} 38 Q${(x1 + x2) / 2} ${38 - h} ${x2} 38" vector-effect="non-scaling-stroke"/>`;
      }).join('');
    } else {
      const trail = line.querySelector('[data-trail]');
      trail.style.left = pct(Math.min(lo, v)) + '%';
      trail.style.width = (pct(v) - pct(lo)) + '%';
    }
  }
  function setValue(raw, final = false) {
    const v = snap(spec, raw);
    if (v !== state.value) {
      state = { value: v };
      sfx('count', Math.round(Math.abs(v - (spec.start ?? lo)) / (spec.jump ?? spec.snap ?? 1)));
      paintSlider();
      onChange?.(state);
    }
    if (final) settle();
  }
  function bindSlider() {
    const line = host.querySelector('[data-line]');
    const rider = line.querySelector('[data-rider]');
    if (locked) return () => {};
    let active = null;
    const valueAt = x => {
      const r = line.getBoundingClientRect();
      return lo + ((x - r.left) / r.width * 100 - 6) / 88 * (hi - lo);
    };
    const down = e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      active = e.pointerId;
      line.setPointerCapture?.(e.pointerId);
      rider.classList.add('lifted');
      sfx('pick');
      setValue(valueAt(e.clientX));
      e.preventDefault();
    };
    const move = e => { if (e.pointerId === active) { e.preventDefault(); setValue(valueAt(e.clientX)); } };
    const up = e => {
      if (e.pointerId !== active) return;
      active = null;
      rider.classList.remove('lifted');
      sfx('drop');
      setValue(valueAt(e.clientX), true);
    };
    const key = e => {
      const step = spec.kind === 'hop' ? spec.snap ?? spec.jump ?? 1 : spec.snap ?? 1;
      const big = spec.jump ?? step * 5;
      const delta = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: big, PageDown: -big }[e.key];
      if (delta === undefined) return;
      e.preventDefault();
      e.stopPropagation();
      setValue(state.value + delta, true);
    };
    line.addEventListener('pointerdown', down);
    line.addEventListener('pointermove', move, { passive: false });
    line.addEventListener('pointerup', up);
    line.addEventListener('pointercancel', up);
    rider.addEventListener('keydown', key);
    return () => {
      line.removeEventListener('pointerdown', down);
      line.removeEventListener('pointermove', move);
      line.removeEventListener('pointerup', up);
      line.removeEventListener('pointercancel', up);
      rider.removeEventListener('keydown', key);
    };
  }

  // ---------- shared ----------
  function settle() {
    const result = check(spec, state);
    const status = host.querySelector('.pl-status');
    if (status && !graded) status.textContent = result.message;
    if (!graded && !solved && result.solved) {
      solved = true;
      host.classList.add('solved');
      buzz(15);
      sfx('right');
      setTimeout(() => jingle('solved'), 180);
      confetti(host);
      if (!isSlider(spec)) render();
      onSolved?.(state);
    }
  }

  function render() {
    if (isSlider(spec)) {
      host.innerHTML = `${spec.info ? `<p class="pl-info">${esc(spec.info)}</p>` : ''}${sliderMarkup()}<p class="pl-status" role="status" aria-live="polite"></p>`;
      stopSlide();
      stopSlide = bindSlider();
      paintSlider();
      return;
    }
    host.innerHTML = `${stage()}${box()}<p class="pl-status" role="status" aria-live="polite">${!graded && !locked ? esc(check(spec, state).message) : ''}</p>`;
    fresh = null;
    nope = null;
  }

  function drop(tokenId, zoneId) {
    picked = null;
    const token = all[tokenId];
    const from = Object.keys(state.zones).find(id => state.zones[id].includes(tokenId)) ?? 'tray';
    if (from === zoneId) { render(); return; }
    if (!graded && !accepts(spec, token, zoneId)) {
      nope = tokenId;
      sfx('wrong');
      buzz([8, 40, 8]);
      onMiss?.();
      render();
      const status = host.querySelector('.pl-status');
      if (status) status.textContent = spec.nope ?? 'Not there. Try another spot!';
      return;
    }
    state = place(spec, state, tokenId, zoneId);
    fresh = zoneId === 'tray' ? null : tokenId;
    if (spec.kind === 'collect' && zoneId === 'target') sfx('count', state.zones.target.length);
    else sfx(zoneId === 'tray' ? 'drop' : 'snap');
    buzz(6);
    render();
    onChange?.(state);
    settle();
  }

  if (!isSlider(spec) && !locked) {
    stopDrag = dragArea(host, {
      itemSelector: '[data-token]', zoneSelector: '[data-zone]',
      onDrop: (item, zone) => drop(Number(item.dataset.token), zone?.dataset.zone ?? 'tray'),
      onPick(item, zone) {
        if (item) {
          const id = Number(item.dataset.token);
          picked = picked === id ? null : id;
          if (picked !== null) sfx('pick');
          host.querySelectorAll('[data-token]').forEach(t => t.classList.toggle('picked', Number(t.dataset.token) === picked));
          const status = host.querySelector('.pl-status');
          if (status && picked !== null) status.textContent = 'Now tap where it goes.';
          return;
        }
        if (zone && picked !== null) drop(picked, zone.dataset.zone);
      },
    });
  }
  const click = e => {
    if (e.target.closest('[data-play=reset]')) {
      state = initial(spec);
      picked = null;
      sfx('swish');
      render();
      onChange?.(state);
    }
  };
  host.addEventListener('click', click);
  render();
  if (locked && isSlider(spec)) paintSlider();

  return {
    state: () => state,
    destroy() { stopDrag(); stopSlide(); host.removeEventListener('click', click); },
  };
}

