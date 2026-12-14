export default {
  id: 'math-add-tens',
  subject: 'math',
  topicId: 'add-and-subtract',
  kind: 'micro',
  level: 'beginner',
  title: 'Jumping in tens',
  estimatedMinutes: 3,
  intro: {
    hook: 'A frog is on 24. It jumps 10 forward, three times. Where does it land?',
    tutorLine: 'Big jumps of ten are quick. Let’s hop!',
    visual: { kind: 'numberline', from: 20, to: 60, step: 10, jumps: [[24, 34], [34, 44], [44, 54]], mark: 24 },
  },
  play: {
    hints: [
      'How far is it from 24 to 54?',
      'How much does each bag add?',
      'Can you count on in tens from 24 and stop at 54?',
    ],
    kind: 'collect', prompt: 'The basket has 24 mangoes. Drag in bags of 10 until there are 54.',
    fixed: [{ obj: 'bag', label: '10', count: 2 }, { obj: 'mango', count: 4 }], start: 24,
    items: [{ obj: 'bag', value: 10, label: '10', count: 5 }], target: 54, unit: 'mangoes',
    tutorLine: 'Each bag adds ten!',
    why: 'Three bags of 10: 34, 44, 54.', bridge: 'Only the tens changed! Let’s see why.',
  },
  concept: [
    {
      title: 'Adding 10 changes the tens',
      body: 'When you add 10, the tens digit goes up by 1. The ones digit stays the same.',
      alt: '24, 34, 44, 54. See how only the first digit changes? That’s the tens growing.',
      tutorLine: 'Watch the tens digit go up.',
      visual: { kind: 'numberline', from: 20, to: 60, step: 10, jumps: [[24, 34], [34, 44], [44, 54]] },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: '46 + 30',
      steps: ['30 is three jumps of 10.', '46 → 56 → 66 → 76', 'So 46 + 30 = 76.'],
      tutorLine: 'Split 30 into three tens.',
      visual: { kind: 'numberline', from: 40, to: 80, step: 10, jumps: [[46, 56], [56, 66], [66, 76]] },
    },
  ],
  quiz: [
    {
      type: 'number', id: 'math-add-tens-one', skillId: 'add-and-subtract',
      hints: [
        'When you add 10, which digit changes: the tens or the ones?',
        'How many tens are in 35, and how many after one more ten?',
        'The ones stay the same. What is 3 tens plus 1 ten?',
      ],
      q: '35 + 10 = ?', answer: 45,
      why: 'The tens go from 3 to 4. The 5 ones stay.',
    },
    {
      type: 'play', id: 'math-add-tens-hop-play', skillId: 'add-and-subtract',
      hints: [
        'How many jumps of 10 make 30?',
        'Where does the frog land after the first jump of 10?',
        'Which digit of the number changes on each jump?',
      ],
      q: 'The frog is on 52. Hop it forward 30 in jumps of 10.',
      play: { kind: 'hop', from: 50, to: 90, start: 52, jump: 10, target: 82 },
      why: 'Three jumps of 10: 62, 72, 82.',
    },
    {
      type: 'mcq', id: 'math-add-tens-pattern', skillId: 'add-and-subtract',
      hints: [
        'How much bigger is each number than the one before?',
        'Which digit changes each time, and which stays the same?',
        'What is 37 plus one more ten?',
      ],
      nudges: {
        0: '38 is only 1 more than 37. How much did the pattern jump each time?',
        2: 'How many tens did you add to get 57? Does the pattern add that many?',
      },
      q: 'What comes next? 17, 27, 37, …',
      options: ['38', '47', '57'], answer: 1,
      why: 'Each number is 10 more, so 37 + 10 = 47.',
    },
    {
      type: 'number', id: 'math-add-tens-money', skillId: 'add-and-subtract',
      hints: [
        'Are the shillings being added or taken away?',
        'How many tens are in 20?',
        'If you count on from 64 in tens, where do two jumps land?',
      ],
      q: 'You have 64 shillings. Grandma gives you 20 more. How many now?', answer: 84, unit: 'KSh',
      why: '64 + 20 = 84. Two jumps of ten.',
    },
  ],
  summary: {
    takeaways: ['Adding 10 makes the tens digit go up by 1.', 'Adding 30 is three jumps of 10.'],
    formula: '46 + 30 = 76',
  },
  playground: null,
};
