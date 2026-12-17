// Spot the mix-up: some of these are wrong. Tap them and they put themselves right.
//   { items: [{ show: { blocks: [2, 4, 3] }, says: '243' }, { show: …, says: '305', fix: '350' }, …] }
// An item with `fix` is wrong: `fix` is the label it turns into, and `fixShow` the picture, when that was the wrong part.
import { esc, face, faceLabel } from '../kit.mjs?v=106';

const wrong = spec => spec.items.flatMap((item, i) => item.fix === undefined ? [] : [i]);
export const rules = {
  initial: () => ({ found: [] }),
  check(spec, { found }) {
    const left = wrong(spec).length - found.length;
    return { solved: !left, progress: found.length / wrong(spec).length, message: left ? `${left} ${found.length ? 'more ' : ''}to find.` : 'You found them all!' };
  },
  solution: spec => ({ found: wrong(spec) }),
  describe: (spec, { found }) => found.map(i => faceLabel(spec.items[i].says ?? spec.items[i].show)).join(', '),
  validate(spec, ok) { ok(wrong(spec).length >= 1 && wrong(spec).length < spec.items.length, 'spot needs some right and some wrong items'); },
};

export function mount(table) {
  const { spec, root } = table;
  function paint() {
    const { found } = table.state;
    root.innerHTML = `<div class="st-shelf">${spec.items.map((item, i) => {
      const fixed = found.includes(i), says = fixed ? item.fix : item.says, show = fixed && item.fixShow ? item.fixShow : item.show;
      return `<button type="button" class="st-item${fixed ? ' fixed' : ''}" data-item="${i}" data-k="i${i}" ${fixed || table.locked ? 'disabled' : ''} aria-label="${esc([faceLabel(show), says].filter(Boolean).join(': '))}${fixed ? ', put right' : ''}">
        <span class="st-show">${face(show)}</span>${says ? `<b>${esc(says)}</b>` : ''}</button>`;
    }).join('')}</div>`;
  }
  const click = e => {
    const i = Number(e.target.closest('[data-item]')?.dataset.item ?? -1);
    if (i < 0 || table.done) return;
    if (spec.items[i].fix === undefined) { const el = root.querySelector(`[data-item="${i}"]`); el.classList.remove('nope'); void el.offsetWidth; el.classList.add('nope'); table.miss(spec.nope ?? 'That one is right. Check it again.'); return; }
    table.set({ found: [...table.state.found, i] }, ['star', table.state.found.length]);
  };
  root.addEventListener('click', click);
  return { paint };
}
