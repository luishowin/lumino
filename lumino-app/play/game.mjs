// The table every puzzle game is played on. It keeps the state, the status line, start again, the sounds,
// "find it several ways" and the celebration; each file in games/ only brings its rules and its drawing.
import { buzz } from '../playground/core.mjs?v=106';
import { jingle, sfx } from '../sound.mjs?v=89';
import { GAMES, checkGame } from './games/registry.mjs?v=106';

/** Same options as mountPlay() in play.mjs, which hands over to this for the kinds in games/. */
export function mountGame(host, spec, { locked = false, graded = false, start, onChange, onSolved, onMiss, celebrate } = {}) {
  const { rules, mount } = GAMES[spec.kind];
  let state = structuredClone(start ?? rules.initial(spec));
  let solved = locked || checkGame(spec, state).solved, waiting = 0;
  host.classList.add('play', 'is-game', 'play-' + spec.kind);
  host.classList.toggle('play-locked', locked);
  host.innerHTML = `<div class="gm gm-${spec.kind}" data-game></div>
    <div class="gm-foot">${spec.ways ? `<span class="gm-ways" data-ways role="img"></span>` : ''}<p class="pl-status" role="status" aria-live="polite"></p>
      ${locked ? '' : '<button type="button" class="pl-reset" data-play="reset" aria-label="Start again">↻</button>'}</div>`;
  const root = host.querySelector('[data-game]'), status = host.querySelector('.pl-status'), ways = host.querySelector('[data-ways]');

  const say = text => { status.textContent = text ?? ''; };
  function paint() {
    // Redrawing must not lose a keyboard player's place.
    const focused = root.contains(document.activeElement) ? document.activeElement.dataset.k : null;
    view.paint();
    if (focused) root.querySelector(`[data-k="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
    if (ways) {
      const n = state.found?.length ?? 0;
      ways.innerHTML = Array.from({ length: spec.ways }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
      ways.setAttribute('aria-label', `${n} of ${spec.ways} ways found`);
    }
  }
  const table = {
    spec, root, locked, say,
    get state() { return state; },
    get done() { return solved || Boolean(waiting); },
    /** The learner changed something. */
    set(next, sound = 'snap') {
      if (solved || waiting) return;
      state = next;
      if (sound) sfx(...[].concat(sound));
      buzz(6);
      paint();
      settle();
    },
    /** A wrong move: nothing changes, but it counts as a try. */
    miss(text) {
      if (solved) return;
      sfx('wrong');
      buzz([8, 40, 8]);
      say(text);
      onMiss?.();
    },
  };

  function settle() {
    const result = checkGame(spec, state);
    say(result.message);
    if (spec.ways && result.way) {
      const key = rules.key(spec, state);
      if (state.found?.includes(key)) say('You found that way already. Try a different one!');
      else {
        state = { ...state, found: [...(state.found ?? []), key] };
        sfx('star', state.found.length - 1);
        say(state.found.length < spec.ways ? `That works! ${state.found.length} of ${spec.ways} ways found.` : '');
        paint();
        if (state.found.length < spec.ways) {
          waiting = setTimeout(() => { waiting = 0; state = { ...rules.initial(spec), found: state.found }; paint(); onChange?.(state); }, 1100);
        }
      }
    }
    onChange?.(state);
    const after = checkGame(spec, state);
    if (!graded && !solved && after.solved) {
      solved = true;
      say(after.message);
      host.classList.add('solved');
      buzz(15);
      sfx('right');
      setTimeout(() => jingle('solved'), 180);
      paint();
      celebrate?.(host);
      onSolved?.(state);
    }
  }

  const reset = event => {
    if (!event.target.closest('[data-play=reset]') || solved || waiting) return;
    state = { ...rules.initial(spec), ...(state.found ? { found: state.found } : {}) };
    sfx('swish');
    view.reset?.();
    paint();
    say(checkGame(spec, state).message);
    onChange?.(state);
  };
  host.addEventListener('click', reset);
  const view = mount(table);
  paint();
  say(checkGame(spec, state).message);
  return {
    state: () => state,
    destroy() { clearTimeout(waiting); host.removeEventListener('click', reset); view.destroy?.(); },
  };
}
