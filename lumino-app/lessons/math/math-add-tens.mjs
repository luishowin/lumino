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
      q: '35 + 10 = ?', answer: 45,
      why: 'The tens go from 3 to 4. The 5 ones stay.',
    },
    {
      type: 'number', id: 'math-add-tens-three', skillId: 'add-and-subtract',
      q: '52 + 30 = ?', answer: 82,
      visual: { kind: 'numberline', from: 50, to: 90, step: 10, jumps: [[52, 62], [62, 72], [72, 82]] },
      why: 'Three jumps of 10: 62, 72, 82.',
      hint: 'Count three jumps of ten.',
    },
    {
      type: 'mcq', id: 'math-add-tens-pattern', skillId: 'add-and-subtract',
      q: 'What comes next? 17, 27, 37, …',
      options: ['38', '47', '57'], answer: 1,
      why: 'Each number is 10 more, so 37 + 10 = 47.',
    },
    {
      type: 'number', id: 'math-add-tens-money', skillId: 'add-and-subtract',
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
