import { dragArea, buzz, esc, keepFocus, openZones } from './core.mjs?v=106';
import { tutorPose } from '../tutor-poses.mjs?v=69';

// Number Balance: drag number blocks onto a pan balance until both sides are equal.
// Teaches "=" as "the same value", addition facts, equal groups and missing numbers.

const block = value => typeof value === 'number' ? { v: value, label: String(value) } : { v: value.v, label: value.label ?? String(value.v) };

export const CHALLENGES = [
  { id: 'nb-seven', title: 'Balance 7', left: [7], tray: [2, 3, 4, 5], tip: 'Which two blocks add up to 7?' },
  { id: 'nb-ten', title: 'Make 10', left: [10], tray: [1, 3, 6, 7, 9], tip: 'Find blocks that make 10 together.' },
  { id: 'nb-twelve', title: 'Both sides 12', left: [5, 7], tray: [2, 4, 6, 8, 10], tip: '5 and 7 make 12. Can you make 12 a different way?' },
  { id: 'nb-groups', title: 'Equal groups', left: [{ v: 10, label: '2 × 5' }], tray: [5, 5, 5, 2, 2], tip: 'Two fives balance 2 × 5.' },
  { id: 'nb-missing', title: 'Missing number', left: [8, 6], right: [9], tray: [3, 4, 5, 6], tip: '8 + 6 = 9 + □. What goes in the box?' },
];

export const total = blocks => blocks.reduce((sum, b) => sum + b.v, 0);
export const tilt = (left, right) => Math.max(-14, Math.min(14, (right - left) * 2.5));
export function isSolved(challenge, placed) {
  const left = total(challenge.left.map(block)) + total(placed.left);
  const right = total((challenge.right ?? []).map(block)) + total(placed.right);
  return placed.left.length + placed.right.length > 0 && left === right;
}

export function mountNumberBalance(host, { challenges = CHALLENGES, tutor = 'charles', compact = false, solved = new Set(), onSolved, onBack, start } = {}) {
  let index = Math.max(0, challenges.findIndex(c => !solved.has(c.id)));
  let placed, trayLeft, picked = null, done = false;
  const show = { totals: true, level: true };

  host.classList.add('pg', 'pg-balance');
  host.classList.toggle('pg-compact', compact);
  host.innerHTML = `
    ${onBack ? `<header class="pg-top"><button type="button" class="textbtn" data-pg="back">← Back</button><h2>Number Balance</h2><span></span></header>` : ''}
    <div class="pg-layout">
      <div class="pg-stage" data-stage>
        <div class="nb-balance">
          <div class="nb-beam" data-beam>
            <div class="nb-pan drop-zone" data-zone="left" aria-label="Left pan"><div class="nb-stack" data-stack="left"></div><span class="nb-total" data-total="left"></span></div>
            <div class="nb-pan drop-zone" data-zone="right" aria-label="Right pan"><div class="nb-stack" data-stack="right"></div><span class="nb-total" data-total="right"></span></div>
          </div>
          <div class="nb-level" aria-hidden="true"></div>
          <div class="nb-fulcrum" aria-hidden="true"></div>
        </div>
        <p class="nb-sentence" data-sentence aria-live="polite"></p>
      </div>
      <aside class="pg-side">
        ${compact ? '' : `<section class="pg-panel"><h3>Show</h3>
          <label><input type="checkbox" data-show="totals" checked> Totals</label>
          <label><input type="checkbox" data-show="level" checked> Level line</label></section>
        <section class="pg-panel pg-goals"><h3>Challenges</h3><ol data-goals></ol></section>`}
      </aside>
    </div>
    <div class="pg-tray drop-zone" data-zone="tray" aria-label="Number blocks"><div class="pg-tray-items" data-tray></div>
      <button type="button" class="pg-reset" data-pg="reset" aria-label="Start this challenge again">↻</button></div>
    <div class="pg-tutor" data-tutor-line></div>`;

  const $ = s => host.querySelector(s);
  const challenge = () => challenges[index];

  function load(i) {
    index = i;
    const c = challenge();
    placed = { left: [], right: [] };
    trayLeft = c.tray.map((value, id) => ({ ...block(value), id }));
    // `start` rebuilds an earlier arrangement ({ left: [trayIndex], right: [trayIndex] }), e.g. after a lesson card re-renders.
    for (const side of ['left', 'right']) {
      for (const id of (i === index && start?.[side]) || []) {
        const at = trayLeft.findIndex(b => b.id === id);
        if (at >= 0) placed[side].push(...trayLeft.splice(at, 1));
      }
    }
    picked = null;
    done = solved.has(c.id);
    render();
  }

  const blockHTML = (b, fixed = false) => `<button type="button" class="nb-block${fixed ? ' fixed' : ''}${picked === b.id && !fixed ? ' picked' : ''}"
    ${fixed ? 'disabled' : `data-block="${b.id}"`} style="--w:${Math.min(5.5, 2.6 + String(b.label).length * .35)}rem" aria-label="Block ${esc(b.label)}${fixed ? ', fixed' : ''}">${esc(b.label)}</button>`;

  const render = () => keepFocus(host, draw);
  function draw() {
    const c = challenge();
    const fixedLeft = c.left.map(block), fixedRight = (c.right ?? []).map(block);
    const L = total(fixedLeft) + total(placed.left), R = total(fixedRight) + total(placed.right);
    $('[data-stack=left]').innerHTML = fixedLeft.map(b => blockHTML(b, true)).join('') + placed.left.map(b => blockHTML(b)).join('');
    $('[data-stack=right]').innerHTML = fixedRight.map(b => blockHTML(b, true)).join('') + placed.right.map(b => blockHTML(b)).join('');
    $('[data-tray]').innerHTML = trayLeft.map(b => blockHTML(b)).join('') || '<span class="muted">All blocks used</span>';
    $('[data-total=left]').textContent = show.totals ? L : '';
    $('[data-total=right]').textContent = show.totals ? R : '';
    $('[data-beam]').style.setProperty('--tilt', tilt(L, R) + 'deg');
    host.classList.toggle('show-level', show.level);
    const balanced = isSolved(c, placed);
    host.classList.toggle('balanced', balanced);
    const side = list => list.map(b => b.label).join(' + ') || '0';
    $('[data-sentence]').innerHTML = `<span>${esc(side([...fixedLeft, ...placed.left]))}</span> <b>${L === R ? '=' : L > R ? '>' : '<'}</b> <span>${esc(side([...fixedRight, ...placed.right]))}</span>`;
    const pose = balanced ? 'celebrating' : placed.left.length + placed.right.length ? 'thinking' : 'pointing-down';
    const line = balanced ? `Balanced! Both sides make ${L}.`
      : !placed.left.length && !placed.right.length ? (c.tip ?? 'Drag a block onto a pan.')
      : L > R ? (show.totals ? `The left side is heavier. Add ${L - R} more to the right.` : 'The left side is heavier.')
      : (show.totals ? `Too heavy on the right by ${R - L}. Take a block off.` : 'The right side is heavier.');
    $('[data-tutor-line]').innerHTML = `${tutorPose(tutor, pose, 'pg-tutor-pose')}<p><b>${esc(c.title)}</b><br>${esc(line)}</p>`;
    if (balanced && !done) {
      done = true;
      solved.add(c.id);
      buzz(15);
      host.classList.remove('cheer'); void host.offsetWidth; host.classList.add('cheer');
      onSolved?.(c.id, { left: placed.left.map(b => b.id), right: placed.right.map(b => b.id) });
    }
    const goals = $('[data-goals]');
    if (goals) goals.innerHTML = challenges.map((g, i) => `<li><button type="button" data-goal="${i}" aria-current="${i === index}">
      <span class="pg-star${solved.has(g.id) ? ' on' : ''}" aria-hidden="true"></span>${esc(g.title)}${solved.has(g.id) ? '<span class="sr"> (done)</span>' : ''}</button></li>`).join('');
    const nextIndex = challenges.findIndex(g => !solved.has(g.id));
    if (balanced && !compact && nextIndex >= 0) $('[data-sentence]').insertAdjacentHTML('beforeend', `<br><button type="button" class="btn" data-next="${nextIndex}">Next challenge →</button>`);
    if (balanced && !compact && nextIndex < 0) $('[data-sentence]').insertAdjacentHTML('beforeend', '<br><b class="pg-all">All challenges done! ⭐</b>');
    openZones(host, picked !== null);
  }

  function moveBlock(id, to) {
    const from = ['left', 'right'].find(side => placed[side].some(b => b.id === id)) ?? 'tray';
    const pool = from === 'tray' ? trayLeft : placed[from];
    const b = pool.find(x => x.id === id);
    if (!b || from === to) { picked = null; render(); return; }
    pool.splice(pool.indexOf(b), 1);
    (to === 'tray' ? trayLeft : placed[to]).push(b);
    if (to === 'tray') trayLeft.sort((a, c) => a.id - c.id);
    picked = null;
    buzz(6);
    render();
  }

  const stopDrag = dragArea(host, {
    itemSelector: '[data-block]', zoneSelector: '[data-zone]',
    onDrop: (item, zone) => moveBlock(Number(item.dataset.block), zone?.dataset.zone ?? 'tray'),
    onPick(item, zone) {
      if (item) { const id = Number(item.dataset.block); picked = picked === id ? null : id; render(); return; }
      if (zone && picked !== null) moveBlock(picked, zone.dataset.zone);
    },
  });

  host.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.pg === 'reset') load(index);
    else if (t.dataset.pg === 'back') onBack?.();
    else if (t.dataset.goal) load(Number(t.dataset.goal));
    else if (t.dataset.next) load(Number(t.dataset.next));
  });
  host.addEventListener('change', e => {
    const key = e.target.dataset.show;
    if (key) { show[key] = e.target.checked; render(); }
  });

  load(index);
  return () => stopDrag();
}
