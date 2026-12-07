const pieces = (count, prefix, label, kind, zone = 'bench') =>
  Array.from({ length: count }, (_, i) => ({ id: prefix + i, label, kind, zone }));

function balance(left, right, bags = 1, object = 'Pencil case') {
  const unit = bags === 1 ? 'Eraser' : 'Bead';
  return {
    kind: 'balance', left, right, bags, object, unit,
    prompt: bags === 1 ? 'What weighs the same as this sealed ' + object.toLowerCase() + '?' : 'Pack equally heavy refill bags.',
    pieces: [...pieces(left, 'l', unit, unit.toLowerCase(), 'left'), ...pieces(right, 'r', unit, unit.toLowerCase(), 'right')],
    answer: (right - left) / bags,
  };
}

function fractions(cake) {
  return {
    kind: 'fractions', cake, prompt: cake ? 'Finish the cake before the guests arrive.' : 'Put back the missing chocolate.',
    pieces: cake ? [
      { id: 'quarter', label: 'Quarter slice', kind: 'quarter', size: 2, zone: 'bench' },
      ...pieces(2, 'eighth', 'Eighth slice', 'eighth').map(piece => ({ ...piece, size: 1 })),
      { id: 'small', label: 'Quarter of a smaller cake', kind: 'small', size: 1, zone: 'bench' },
    ] : [
      { id: 'pair', label: 'Two chocolate squares', kind: 'chocolate', size: 2, zone: 'bench' },
      ...pieces(2, 'single', 'One chocolate square', 'chocolate').map(piece => ({ ...piece, size: 1 })),
    ],
  };
}

function pattern(practice) {
  const end = practice ? 1 : 2;
  const step = practice ? 2 : 3;
  return {
    kind: 'pattern', end, step, practice,
    prompt: practice ? 'Pack the fourth shelf in the same pattern.' : 'Finish the fourth mosaic doorstep.',
    pieces: [...pieces(3, 'end', practice ? 'End jar' : 'Brass tile', 'end'), ...pieces(5, 'row',
      practice ? 'Pair of jars' : 'Three-tile motif', 'motif').map(piece => ({ ...piece, size: step }))],
  };
}

const patio = total => ({
  kind: 'patio', total, width: total === 12 ? 3 : 4,
  prompt: `Fit all ${total} paving stones. Keep the patio one tile longer than it is wide.`,
  pieces: pieces(total, 'p', 'Paving stone', 'paver'),
});

export const mathsLessons = {
  'math-simple-equations-intro': {
    scenes: [balance(3, 9), balance(2, 7, 1, 'Tin')],
    explanation: 'Correct! Removing three erasers from each side left one case balancing six erasers.',
    equation: 'x + 3 = 9 → x = 6',
    check: ['What happens if one eraser goes back on the left?', ['The left pan drops', 'The right pan drops', 'It stays level'], 0],
  },
  'math-starter': {
    scenes: [balance(4, 12, 2, 'Mystery bag'), balance(2, 17, 3, 'Mystery bag')],
    explanation: 'Correct! Two equal bags share eight beads, so each bag holds four.',
    equation: '2x + 4 = 12 → 2x = 8 → x = 4',
    check: ['Which calculation checks your refill in the original setup?', ['3 + 5 + 2 = 10', '3 × 5 + 2 = 17', '3 × 2 + 5 = 11'], 1],
  },
  'math-fractions-intro': {
    scenes: [fractions(true), fractions(false)],
    explanation: 'Correct! Adding a quarter to three quarters makes one whole cake.',
    equation: '¾ + ¼ = 1',
    check: ['What fraction of the bar did you put back?', ['⅛', '¼, or 2/8', '¾'], 1],
  },
  'math-patterns-and-rules-intro': {
    scenes: [pattern(false), pattern(true)],
    explanation: 'Correct! Two end tiles and four groups of three make fourteen.',
    equation: '2 + 3 × 4 = 14',
    check: ['How many jars will fit the sixth shelf?', ['15', '19', '17'], 2],
  },
  'math-quadratics-intro': {
    scenes: [patio(12), patio(20)],
    explanation: 'Correct! A square of nine and one extra column of three use all twelve stones.',
    equation: 'w² + w = 12',
    check: ['Which expression gives the area of your new patio?', ['w + 1', 'w² + w', '2w + 1'], 1],
  },
};

export const startScene = scene => ({
  pieces: scene.pieces.map(piece => ({ ...piece })), width: 2, phase: 'weigh',
});

export const inZone = (state, zone) => state.pieces.filter(piece => piece.zone === zone);
const count = (state, zone, kind) => inZone(state, zone).filter(piece => !kind || piece.kind === kind).length;

export function solved(scene, state) {
  switch (scene.kind) {
    case 'balance':
      return scene.bags === 1
        ? count(state, 'left') === 0 && count(state, 'right') === scene.answer
        : state.phase === 'share' && Array.from({ length: scene.bags }, (_, i) =>
          count(state, 'bag' + i) === scene.answer).every(Boolean);
    case 'fractions': {
      const pieces = inZone(state, 'target');
      return pieces.every(piece => piece.kind !== 'small') && pieces.reduce((sum, piece) => sum + piece.size, 0) === 2;
    }
    case 'pattern':
      return count(state, 'target', 'end') === scene.end && count(state, 'target', 'motif') === 4;
    case 'patio':
      return state.width === scene.width && count(state, 'target') === scene.total;
  }
}

export function sceneDescription(scene, state) {
  if (scene.kind === 'balance') {
    if (state.phase === 'share') return Array.from({ length: scene.bags }, (_, i) =>
      `Bag ${i + 1} holds ${count(state, 'bag' + i)}.`).join(' ');
    const left = count(state, 'left');
    const right = count(state, 'right');
    const delta = scene.bags * scene.answer + left - right;
    return `${scene.bags > 1 ? scene.bags : ''}x${left ? ' + ' + left : ''} ${delta ? delta > 0 ? '>' : '<' : '='} ${right}. ${delta ? delta > 0 ? 'Left pan is lower.' : 'Right pan is lower.' : 'Both pans are level.'}`;
  }
  if (scene.kind === 'fractions') return inZone(state, 'target').some(piece => piece.kind === 'small')
    ? 'The smaller quarter leaves a gap.' : `${inZone(state, 'target').length} pieces placed.`;
  if (scene.kind === 'pattern') return `${count(state, 'target', 'end')} end pieces and ${count(state, 'target', 'motif')} groups.`;
  return `${state.width} × ${state.width + 1} frame. ${count(state, 'target')} of ${state.width * (state.width + 1)} spaces filled.`;
}
