export default {
  id: 'math-mystery-crate',
  subject: 'math',
  topicId: 'missing-numbers',
  kind: 'micro',
  level: 'advanced',
  title: 'The mystery crate',
  estimatedMinutes: 4,
  intro: {
    activityId: 'balance-workshop',
    hook: 'A crate and 3 units balance 9 units. How heavy is the crate?',
    tutorLine: 'Keep the balance level and the crate gives away its secret.',
  },
  concept: [
    {
      title: 'A letter can stand for a number',
      body: 'In x + 3 = 9, the letter x is the mystery number. Take 3 off both sides and the balance stays level: x = 6.',
      alt: 'x is just a box with a name. Ask: what number plus 3 makes 9?',
      tutorLine: 'Whatever you do to one side, do to the other.',
      visual: { kind: 'equation', left: 'x + 3', right: '9' },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: 'Solve x + 5 = 12',
      steps: ['Take 5 off both sides.', 'x = 12 − 5', 'x = 7. Check: 7 + 5 = 12.'],
      tutorLine: 'Always check by putting your answer back in.',
      visual: { kind: 'equation', left: 'x + 5', right: '12' },
    },
  ],
  quiz: [
    {
      type: 'play', id: 'math-crate-plus-play', skillId: 'missing-numbers',
      hints: [
        'How many mangoes are in the crate already?',
        'How many mangoes should be there when you finish?',
        'If you count up from 4 to 11, how many steps is that?',
      ],
      q: 'x + 4 = 11. The crate has 4 mangoes. Add mangoes until it holds 11. How many did you add?',
      play: { kind: 'collect', container: 'crate', containerLabel: 'Crate', fixed: [{ obj: 'mango', count: 4 }], start: 4,
        items: [{ obj: 'mango', count: 10 }], target: 11, unit: 'mangoes' },
      reveal: '7 more mangoes, so x = 7',
      why: 'You added 7, so x = 7. Check: 7 + 4 = 11.',
    },
    {
      type: 'mcq', id: 'math-crate-minus', skillId: 'missing-numbers',
      hints: [
        'Taking 2 from x leaves 10. Was x bigger or smaller than 10?',
        'What undoes taking away 2?',
        'What is 10 with the 2 put back?',
      ],
      nudges: {
        0: 'Try it: what is 8 − 2? Does it make 10?',
        2: 'Try it: what is 20 − 2? Does it make 10?',
      },
      q: 'x − 2 = 10. What is x?',
      options: ['8', '12', '20'], answer: 1,
      why: 'Add 2 to both sides: 10 + 2 = 12. Check: 12 − 2 = 10.',
    },
    {
      type: 'number', id: 'math-crate-times', skillId: 'missing-numbers',
      hints: [
        'What does 3 × □ mean in groups?',
        'Can you count in threes until you reach 18?',
        'How many threes did you count?',
      ],
      q: '3 × □ = 18. What goes in the box?', answer: 6,
      visual: { kind: 'equation', left: '3 × □', right: '18' },
      why: '18 shared into 3 equal groups is 6, so 3 × 6 = 18.',
    },
    {
      type: 'number', id: 'math-crate-flipped', skillId: 'missing-numbers',
      hints: [
        'Does it matter which side of the = sign x is on?',
        'What number plus 13 makes 20?',
        'Can you count up from 13 to 20?',
      ],
      q: '20 = x + 13. What is x?', answer: 7,
      visual: { kind: 'equation', left: '20', right: 'x + 13' },
      why: 'The mystery can be on either side. 20 − 13 = 7.',
    },
  ],
  summary: {
    takeaways: ['A letter or a box can stand for a mystery number.', 'Do the same to both sides to keep them equal.'],
    formula: 'x + 3 = 9, so x = 6',
  },
  playground: null,
};
