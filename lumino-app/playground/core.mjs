import { sfx } from '../sound.mjs?v=89';

// Shared pieces for hands-on playgrounds and drag questions.
// Pointer events work for touch, pen and mouse; every draggable is also a button,
// so a tap (or Enter) picks it up and a second tap on a drop zone places it.

const SLOP = 6;

/**
 * Make `root` host draggable items. Items match `itemSelector`; zones match `zoneSelector`.
 * onDrop(item, zone, at) is called when an item is dropped on a zone (zone may be null for "nowhere").
 * `at` says where in the item it was held: { x, y } as fractions of its size.
 * onPick(item) is called for a tap without movement (tap-to-select fallback), and onPick(null, zone) for a tap on a zone.
 * Enter and Space do the same on a zone that has the focus.
 */
export function dragArea(root, { itemSelector, zoneSelector, onDrop, onPick, onStart, canDrag = () => true }) {
  let drag = null;
  // A mouse drag ends with a click on the item; ignore it so it doesn't count as a tap.
  let suppressClick = false;
  const zoneAt = (x, y) => document.elementsFromPoint(x, y).map(el => el.closest(zoneSelector)).find(z => z && root.contains(z)) ?? null;

  function down(e) {
    // A drag that never got its click (touch, or a redrawn piece) must not swallow the next tap.
    suppressClick = false;
    const item = e.target.closest(itemSelector);
    if (!item || !root.contains(item) || !canDrag(item) || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const rect = item.getBoundingClientRect();
    drag = { item, id: e.pointerId, x: e.clientX, y: e.clientY, dx: e.clientX - rect.left, dy: e.clientY - rect.top, rect, moved: false, ghost: null };
    item.setPointerCapture?.(e.pointerId);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < SLOP) return;
    e.preventDefault();
    if (!drag.moved) {
      drag.moved = true;
      const ghost = drag.item.cloneNode(true);
      ghost.classList.add('drag-ghost');
      ghost.removeAttribute('id');
      Object.assign(ghost.style, { width: drag.rect.width + 'px', height: drag.rect.height + 'px' });
      document.body.append(ghost);
      drag.ghost = ghost;
      drag.item.classList.add('drag-source');
      root.classList.add('dragging');
      sfx('pick');
      onStart?.(drag.item);
    }
    drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px)`;
    const zone = zoneAt(e.clientX, e.clientY);
    root.querySelectorAll('.drop-hover').forEach(z => z !== zone && z.classList.remove('drop-hover'));
    if (zone && !zone.classList.contains('drop-hover')) { zone.classList.add('drop-hover'); sfx('tap'); }
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { item, moved, ghost, dx, dy, rect } = drag;
    drag = null;
    root.classList.remove('dragging');
    root.querySelectorAll('.drop-hover').forEach(z => z.classList.remove('drop-hover'));
    item.classList.remove('drag-source');
    ghost?.remove();
    if (e.type === 'pointercancel') return;
    if (moved) { suppressClick = true; onDrop(item, zoneAt(e.clientX, e.clientY), { x: dx / rect.width, y: dy / rect.height }); }
  }
  function click(e) {
    const item = e.target.closest(itemSelector);
    if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
    if (item && root.contains(item) && canDrag(item)) { onPick?.(item); return; }
    // Another button inside a zone does its own job.
    const zone = e.target.closest(zoneSelector), button = e.target.closest('button');
    if (zone && root.contains(zone) && (!button || button === zone)) onPick?.(null, zone);
  }
  function key(e) {
    if (!['Enter', ' '].includes(e.key) || e.target.matches('button') || !e.target.matches(zoneSelector)) return;
    e.preventDefault();
    e.stopPropagation();
    onPick?.(null, e.target);
  }
  root.addEventListener('keydown', key);
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move, { passive: false });
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('click', click, true);
  return () => {
    root.removeEventListener('keydown', key);
    root.removeEventListener('pointerdown', down);
    root.removeEventListener('pointermove', move);
    root.removeEventListener('pointerup', up);
    root.removeEventListener('pointercancel', up);
    root.removeEventListener('click', click, true);
    drag?.ghost?.remove();
  };
}

/** While a piece is picked up, the places it can go can be reached with Tab too. */
export function openZones(root, on, selector = '[data-zone]') {
  for (const zone of root.querySelectorAll(selector)) { if (on) zone.tabIndex = 0; else zone.removeAttribute('tabindex'); }
}

const nameOf = el => el.dataset.k ?? ['token', 'block', 'play', 'goal', 'zone'].filter(key => el.dataset[key] !== undefined).map(key => key + el.dataset[key])[0];
/**
 * Redraw `root` without losing a keyboard player's place. The focus stays on the same piece, moves to the next one when
 * that piece is used up, and goes back to the tray after something was put down.
 */
export function keepFocus(root, draw) {
  const stops = () => [...root.querySelectorAll('button:not(:disabled), [tabindex="0"]')];
  const held = root.contains(document.activeElement) && document.activeElement !== root ? document.activeElement : null;
  const at = held ? stops().indexOf(held) : -1, name = held && nameOf(held), dropped = held?.matches('[data-zone]:not(button)');
  draw();
  // A control that was not redrawn still has the focus.
  if (!held || (held.isConnected && !held.disabled && !dropped)) return;
  const next = stops(), same = name && next.find(el => nameOf(el) === name);
  const tray = dropped ? next.find(el => el.matches('button') && el.closest('[data-zone=tray], [data-tray]')) : null;
  (tray ?? same ?? next[Math.min(Math.max(at, 0), next.length - 1)])?.focus({ preventScroll: true });
}

export const buzz = pattern => { try { navigator.vibrate?.(pattern); } catch {} };

export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
