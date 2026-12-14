// Socratic help: the tutor asks, the learner works it out.
//
// A question can carry
//   hints:  [attention cue, relationship, partial step]: three questions that each narrow the search
//   nudges: { [wrong option index]: question }: a reply to one particular wrong choice
// Every hint and nudge is itself a question and never contains the answer; scripts/check-lessons.mjs enforces both.
// Questions without authored help (tutor-made ones, older content) fall back to type-based ladders below.

export const RUNGS = 3;

// Questions that get a guiding question and one more try after a first wrong answer.
// A two-way choice is left out: once one option is struck out, the other is the answer for free.
export function canRetry(q) {
  if (q.type === 'mcq') return q.options.length > 2;
  return ['number', 'order', 'play'].includes(q.type);
}

const FALLBACK = {
  mcq: ['What is the question really asking you to find?', 'Which choice can you rule out first, and why?',
    'Of the choices left, which one fits every part of the question?'],
  number: ['What do you know already, and what are you trying to find?',
    'Which do you need here: add, take away, make groups or share?',
    'Could you try the same steps with smaller, easier numbers first?'],
  order: ['What decides which one comes first?', 'Which one belongs at the very start, and which at the very end?',
    'With the two ends placed, which one fits just after the first?'],
  play: ['What will it look like when it is finished?', 'Which piece are you most sure about? Can you place that one first?',
    'What is left over, and where would it fit best?'],
  explain: ['What happens first, and what changes after that?', 'Which key word from the lesson fits here?',
    'Can you finish this sentence: “It happens because…”?'],
};
const OPENER = {
  collect: ['How many do you need altogether?', 'How many have you got so far, and how many more is that?', 'Which piece gets you closest without going over?'],
  share: ['What makes a share fair?', 'Can you give one to each place in turn, like dealing cards?', 'Is every place holding the same number now?'],
  sort: ['What question could you ask about every card to decide where it goes?', 'Which card are you surest about?', 'For the tricky card, which group does it have more in common with?'],
  order: ['What decides which one comes first?', 'Which one is the start, and which is the end?', 'Which one happens just after the first?'],
  slots: ['What does each space need?', 'Which piece only fits one space?', 'Which pieces are left, and which spaces are still empty?'],
  hop: ['Where does the frog start, and where does it need to land?', 'How big is each jump?', 'How many jumps of that size get you there?'],
  track: ['What two facts does the question give you?', 'How do those two facts link together?', 'If you worked it out for one step, how many steps are there?'],
};

/** The three guiding questions for a lesson question or a play opener. */
export function hintLadder(q) {
  if (Array.isArray(q?.hints) && q.hints.length) return q.hints.slice(0, RUNGS);
  if (q?.kind && OPENER[q.kind]) return OPENER[q.kind];
  return FALLBACK[q?.type] ?? FALLBACK.mcq;
}

/** A guiding question after a wrong answer. `value` is what the learner gave; `misplaced` counts wrong pieces. */
export function nudgeFor(q, value, { misplaced = 0 } = {}) {
  if (q.type === 'mcq') {
    return q.nudges?.[value] ?? `What made “${q.options[value]}” look right? Read the question again: does it fit every part?`;
  }
  if (q.type === 'number') {
    const given = Number(value);
    if (q.nudges?.number) return q.nudges.number;
    if (given > q.answer) return 'Your answer is bigger than it should be. Which step made it grow too much?';
    return 'Your answer is smaller than it should be. Is something missing from your working?';
  }
  if (q.type === 'order') return q.nudges?.order ?? 'Check the first and the last places. Which two could swap?';
  if (q.type === 'play') {
    const pieces = misplaced === 1 ? 'One piece is' : misplaced > 1 ? `${misplaced} pieces are` : 'Something is';
    return q.nudges?.play ?? `${pieces} not in the right place yet. Which one are you least sure about?`;
  }
  return 'What could you check again?';
}

const words = text => String(text).toLowerCase().normalize('NFKD').replace(/[‘’']/g, '').replace(/[^\p{L}\p{N}.½¼¾]+/gu, ' ').trim();
const contains = (text, part) => ` ${words(text)} `.includes(` ${words(part)} `);

/** Would this hint or nudge hand over the answer? */
export function givesAway(q, text) {
  if (q.type === 'mcq') {
    const answer = q.options[q.answer];
    // Very short answers (Yes, No, ½) can't be told apart from ordinary words; the author checks those by eye.
    if (words(answer).length < 3) return false;
    return contains(text, answer);
  }
  if (q.type === 'number') return new RegExp(`(^|[^\\d.,])${q.answer}(?![\\d]|[.,]\\d)`).test(String(text));
  if (q.type === 'order') return contains(text, q.answer.join(' ')) || contains(text, q.answer.join(', '));
  if (q.type === 'play' && q.reveal) return contains(text, q.reveal);
  return false;
}
