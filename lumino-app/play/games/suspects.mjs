// Number detective: each clue rules some suspects out. Flip them down until one is left.
//   { suspects: [243, 423, …], clues: [{ text: 'My tens digit is 4.', digit: ['tens', 4] }, …] }   clue tests: see fits() in kit.mjs
import { esc, fits } from '../kit.mjs?v=106';

const guilty = spec => spec.suspects.findIndex(n => spec.clues.every(clue => fits(clue, n)));
const standing = (spec, down) => spec.suspects.map((_, i) => i).filter(i => !down.includes(i));
/** Clues appear one at a time: the next one shows when everybody the last one rules out is down. */
export const shownClues = (spec, down) => {
  let n = 1;
  while (n < spec.clues.length && standing(spec, down).every(i => spec.clues.slice(0, n).every(clue => fits(clue, spec.suspects[i])))) n++;
  return n;
};

export const rules = {
  initial: () => ({ down: [] }),
  check(spec, { down }) {
    const left = standing(spec, down), solved = left.length === 1 && left[0] === guilty(spec);
    return { solved, progress: down.length / (spec.suspects.length - 1), message: solved ? `Found it: ${spec.suspects[left[0]]}!` : `${left.length} suspects left.` };
  },
  solution: spec => ({ down: spec.suspects.map((_, i) => i).filter(i => i !== guilty(spec)) }),
  describe: (spec, { down }) => standing(spec, down).map(i => spec.suspects[i]).join(', '),
  validate(spec, ok) {
    ok(spec.suspects.filter(n => spec.clues.every(clue => fits(clue, n))).length === 1, 'the clues must leave exactly one suspect');
    ok(new Set(spec.suspects).size === spec.suspects.length, 'suspects must differ');
    spec.clues.forEach((clue, c) => ok(spec.suspects.some(n => !fits(clue, n) && spec.clues.slice(0, c).every(x => fits(x, n))), `clue ${c + 1} rules nobody out`));
  },
};

const HATS = ['#F2505A', '#3B9CFF', '#FFC928', '#43C463', '#A45CFF', '#FF9636'];
export function mount(table) {
  const { spec, root } = table;
  function paint() {
    const { down } = table.state, n = shownClues(spec, down);
    root.innerHTML = `<ol class="sp-clues">${spec.clues.map((clue, i) => i < n ? `<li class="${i === n - 1 && !table.done ? 'now' : ''}">${esc(clue.text)}</li>` : '<li class="hidden">?</li>').join('')}</ol>
      <div class="sp-line" role="group" aria-label="Suspects">${spec.suspects.map((number, i) => {
        const flat = down.includes(i);
        return `<button type="button" class="sp-card${flat ? ' down' : ''}" data-suspect="${i}" data-k="s${i}" aria-pressed="${flat}" ${table.locked || flat ? 'disabled' : ''} aria-label="${number}${flat ? ', ruled out' : ''}" style="--hat:${HATS[i % HATS.length]};--i:${i % 4}">
          <svg viewBox="0 0 60 44" aria-hidden="true"><path d="M14 22C14 6 46 6 46 22Z" fill="var(--hat)" stroke="#10222c" stroke-width="2.6" stroke-linejoin="round"/><path d="M6 23h48" stroke="#10222c" stroke-width="5" stroke-linecap="round"/><circle cx="23" cy="33" r="3" fill="#10222c"/><circle cx="37" cy="33" r="3" fill="#10222c"/><path d="M25 40q5 3 10 0" fill="none" stroke="#10222c" stroke-width="2.2" stroke-linecap="round"/></svg>
          <b>${number}</b></button>`;
      }).join('')}</div>`;
  }
  const click = e => {
    const i = Number(e.target.closest('[data-suspect]')?.dataset.suspect ?? -1);
    if (i < 0 || table.done) return;
    const { down } = table.state, number = spec.suspects[i], known = spec.clues.slice(0, shownClues(spec, down));
    if (known.every(clue => fits(clue, number))) { table.miss(`${number} fits every clue so far. Keep it standing.`); return; }
    table.set({ down: [...down, i] }, 'drop');
  };
  root.addEventListener('click', click);
  return { paint };
}
