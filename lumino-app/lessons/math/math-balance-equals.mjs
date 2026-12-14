export default {
  id: 'math-balance-equals',
  subject: 'math',
  topicId: 'equal-groups',
  kind: 'micro',
  level: 'beginner',
  title: 'Balance it!',
  estimatedMinutes: 3,
  intro: {
    hook: 'A balance stays level when both sides weigh the same. What does that have to do with = ?',
    tutorLine: 'The = sign is like a balance.',
  },
  play: {
    hints: [
      'What do the blocks on the left pan add up to?',
      'What must the right pan add up to for the balance to be level?',
      'Which blocks could you put on the right to make that total?',
    ],
    kind: 'balance', prompt: 'Make the balance level! Drag blocks onto the right pan.',
    challenge: { id: 'lesson-balance-open', title: 'Make 10', left: [10], tray: [2, 3, 4, 6, 8], tip: 'Which blocks make 10 together?' },
    why: 'Both sides make 10.', bridge: 'Level means both sides are the same. That’s what = means!',
  },
  concept: [
    {
      title: '= means “the same as”',
      body: '3 + 4 = 7 means both sides have the same value. On a balance, both pans stay level.',
      alt: 'Put 3 and 4 on one side and 7 on the other. The balance doesn’t tip, so they are equal.',
      tutorLine: 'Equal sides, level balance.',
      visual: { kind: 'equation', left: '3 + 4', right: '7' },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: '2 × 5 = 5 + 5',
      steps: ['2 × 5 is two groups of 5, which is 10.', '5 + 5 is also 10.', 'Both sides are 10, so they balance.'],
      tutorLine: 'Different sums can have the same value.',
      visual: { kind: 'equation', left: '2 × 5', right: '5 + 5' },
    },
  ],
  quiz: [
    {
      type: 'playground', id: 'math-balance-equals-play', skillId: 'equal-groups',
      q: 'Make the balance level!',
      playground: 'number-balance',
      challenge: { id: 'lesson-balance-7', title: 'Balance 7', left: [7], tray: [2, 3, 4, 5], tip: 'Drag blocks onto the right pan to make 7.' },
      why: 'Both sides make 7.',
    },
    {
      type: 'mcq', id: 'math-balance-equals-true', skillId: 'equal-groups',
      hints: [
        'What does the = sign tell you about the two sides?',
        'What is 4 + 4?',
        'Work out the right side of each choice. Which one matches the left?',
      ],
      nudges: {
        0: 'What is 4 + 4 really? Is it the same as 9?',
        2: 'If you add 4 and 4, can you end up with just 4?',
      },
      q: 'Which one is true?',
      options: ['4 + 4 = 9', '4 + 4 = 2 × 4', '4 + 4 = 4'], answer: 1,
      why: '4 + 4 is 8, and 2 × 4 is 8 too.',
    },
    {
      type: 'number', id: 'math-balance-equals-missing', skillId: 'equal-groups',
      hints: [
        'What does the left side make?',
        'Both sides must be equal. What must the right side make too?',
        'What number joins the one on the right to reach that total?',
      ],
      q: '6 + 4 = 5 + □. What goes in the box?', answer: 5,
      visual: { kind: 'equation', left: '6 + 4', right: '5 + □' },
      why: '6 + 4 = 10, and 5 + 5 = 10.',
    },
    {
      type: 'number', id: 'math-balance-equals-groups', skillId: 'equal-groups',
      hints: [
        'What is three groups of five?',
        'Both sides must be the same. What must 10 + □ make?',
        'How many more than 10 is that?',
      ],
      q: '3 × 5 = 10 + □. What goes in the box?', answer: 5,
      visual: { kind: 'equation', left: '3 × 5', right: '10 + □' },
      why: '3 × 5 = 15, and 10 + 5 = 15.',
    },
  ],
  summary: {
    takeaways: ['= means both sides have the same value.', 'You can check by working out each side.'],
    formula: '3 + 4 = 7',
  },
  playground: { id: 'number-balance', title: 'Number Balance', body: 'More balance challenges are waiting. Can you get all the stars?' },
};
