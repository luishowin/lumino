export const MAX_UNITS = 12;

export function startBalance() {
  return { left: 3, right: 9 };
}

export function moveWeights(state, leftDelta, rightDelta) {
  const left = state.left + leftDelta;
  const right = state.right + rightDelta;
  if (![left, right].every(count => Number.isInteger(count) && count >= 0 && count <= MAX_UNITS)) {
    return null;
  }
  return { left, right };
}

export function readBalance({ left, right }) {
  const difference = 6 + left - right;
  const position = Math.sign(difference);
  return {
    position,
    relation: position === 0 ? '=' : position < 0 ? '<' : '>',
    description: position === 0 ? 'Both sides are balanced.' : position < 0 ? 'Right side is heavier.' : 'Left side is heavier.',
    equation: `x${left ? ` + ${left}` : ''} ${position === 0 ? '=' : position < 0 ? '<' : '>'} ${right}`,
    solved: position === 0 && left === 0,
  };
}

export const createTrial = () => ({ state: startBalance(), history: [], phase: 'predict' });

export const challengeComplete = trial => trial.phase === 'solve' && readBalance(trial.state).solved;

export function bindBalanceWorkshop(root, trial, { challenge, onProgress }) {
  const actions = {
    'add-left': [1, 0], 'remove-left': [-1, 0],
    'add-right': [0, 1], 'remove-right': [0, -1], pair: [-1, -1],
  };
  const control = key => root.querySelector(`[data-balance="${key}"]`);
  const board = root.querySelector('.balance-beam');
  const feedback = root.querySelector('[role=status]');

  function render(message = '') {
    const result = readBalance(trial.state);
    board.style.setProperty('--tilt', `${-result.position * 8}deg`);
    for (const side of ['left', 'right']) {
      const weights = board.querySelector(`[data-pan="${side}"]`);
      weights.textContent = '▮'.repeat(trial.state[side]);
    }
    root.querySelector('[data-equation]').textContent = result.equation;
    root.querySelector('[data-pans]').textContent =
      `Left: crate x and ${trial.state.left} units. Right: ${trial.state.right} units. ${result.description}`;
    root.querySelector('[data-predict]').hidden = !challenge || trial.phase !== 'predict';
    root.querySelector('[data-moves]').hidden = challenge && trial.phase !== 'solve';
    for (const [key, delta] of Object.entries(actions)) {
      const button = control(key);
      if (button) button.disabled = !moveWeights(trial.state, ...delta);
    }
    control('undo').disabled = !trial.history.length;
    if (challengeComplete(trial) && challenge) message = 'The crate weighs 6 units.';
    if (message) feedback.textContent = message;
    onProgress();
  }

  root.onclick = event => {
    const key = event.target.closest('[data-balance]')?.dataset.balance;
    if (!key) return;
    if (key === 'reset') {
      Object.assign(trial, createTrial());
      render('Both pans are back at their starting weights.');
    } else if (key === 'undo') {
      trial.state = trial.history.pop();
      if (trial.phase === 'restore') {
        trial.phase = 'solve';
        render('The balance is level again. Remove one unit from each pan together.');
        control('pair').focus();
      } else {
        render('Move undone.');
        if (control('undo').disabled) control('reset').focus();
      }
    } else if (key in actions) {
      const updated = moveWeights(trial.state, ...actions[key]);
      if (!updated) return;
      trial.history.push(trial.state);
      trial.state = updated;
      const result = readBalance(trial.state);
      render(`${result.equation}. ${result.description}`);
      if (control(key).disabled) control('undo').focus();
    } else if (challenge && trial.phase === 'predict') {
      trial.history.push(trial.state);
      trial.state = moveWeights(trial.state, -1, 0);
      trial.phase = 'restore';
      render(key === 'heavier-right'
        ? 'Correct. Removing a weight from the left makes the right pan heavier. Undo to restore the balance.'
        : 'The right pan is heavier because the left lost a weight. Undo to restore the balance.');
      control('undo').focus();
    }
  };
  render(trial.phase === 'restore' ? 'Undo the test move to restore the balance.' : '');
}

export function balanceMarkup(challenge) {
  const move = (key, label, name) => `<button type="button" class="btn secondary" data-balance="${key}"${name ? ` aria-label="${name}"` : ''}>${label}</button>`;
  return `<div class="balance-workshop" data-balance-workshop>
    <div class="balance-scene" aria-hidden="true">
      <div class="balance-stand"></div>
      <div class="balance-beam">
        <div class="balance-pan"><b>x</b> <span data-pan="left"></span></div>
        <div class="balance-pan"><span data-pan="right"></span></div>
      </div>
    </div>
    <p class="ex" data-equation></p>
    <p class="muted" data-pans></p>
    <div class="choices" data-predict role="group" aria-labelledby="balance-ask" hidden>
      <p id="balance-ask"><b>You take 1 off the left pan. What happens?</b></p>
      ${['Left pan gets heavier', 'Right pan gets heavier', 'They stay equal'].map((label, index) =>
        `<button type="button" class="choice" data-balance="${['heavier-left', 'heavier-right', 'equal'][index]}">${label}</button>`).join('')}
    </div>
    <div data-moves>
      ${challenge ? '' : `<div class="balance-controls">
        <fieldset><legend>Left pan</legend>${move('add-left', '+1', 'Add one unit to left pan')}${move('remove-left', '−1', 'Remove one unit from left pan')}</fieldset>
        <fieldset><legend>Right pan</legend>${move('add-right', '+1', 'Add one unit to right pan')}${move('remove-right', '−1', 'Remove one unit from right pan')}</fieldset>
      </div>`}
      ${move('pair', 'Remove one from both sides')}
    </div>
    <div class="balance-actions">${move('undo', 'Undo')}${move('reset', 'Reset')}</div>
    <p class="muted" role="status"></p>
  </div>`;
}
