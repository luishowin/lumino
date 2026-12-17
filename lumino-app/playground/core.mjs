import { sfx } from '../sound.mjs?v=89';

// Shared pieces for hands-on playgrounds and drag questions.
// Pointer events work for touch, pen and mouse; every draggable is also a button,
// so a tap (or Enter) picks it up and a second tap on a drop zone places it.

const SLOP = 6;

/**
 * Make `root` host draggable items. Items match `itemSelector`; zones match `zoneSelector`.
 * onDrop(item, zone, at) is called when an item is dropped on a zone (zone may be null for "nowhere").
 * `at` says where in the item it was held: { x, y } as fractions of its size.
 * onPick(item) is called for a tap without movement (tap-to-select fallback).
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
    const zone = e.target.closest(zoneSelector);
    if (zone && root.contains(zone)) onPick?.(null, zone);
  }
  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move, { passive: false });
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('click', click, true);
  return () => {
    root.removeEventListener('pointerdown', down);
    root.removeEventListener('pointermove', move);
    root.removeEventListener('pointerup', up);
    root.removeEventListener('pointercancel', up);
    root.removeEventListener('click', click, true);
    drag?.ghost?.remove();
  };
}

export const buzz = pattern => { try { navigator.vibrate?.(pattern); } catch {} };

export const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
