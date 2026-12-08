export default {
  id: 'math-equal-groups',
  subject: 'math',
  topicId: 'equal-groups',
  kind: 'micro',
  level: 'beginner',
  title: 'Equal groups',
  estimatedMinutes: 3,
  intro: {
    hook: 'There are 4 plates with 5 stars on each. Do you have to count every star?',
    tutorLine: 'Equal groups let us count faster.',
    visual: { kind: 'groups', groups: 4, each: 5 },
  },
  concept: [
    {
      title: 'Groups of the same size',
      body: '4 groups of 5 is the same as 5 + 5 + 5 + 5. We write it as 4 × 5 = 20.',
      alt: 'Count in fives: 5, 10, 15, 20. Four jumps of five make 20.',
      tutorLine: '× means “groups of”.',
      visual: { kind: 'groups', groups: 4, each: 5 },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: '3 groups of 10',
      steps: ['Count in tens: 10, 20, 30.', 'So 3 × 10 = 30.'],
      tutorLine: 'Counting in tens is super fast.',
      visual: { kind: 'groups', groups: 3, each: 10 },
    },
  ],
  quiz: [
    {
      type: 'number', id: 'math-groups-twos', skillId: 'equal-groups',
      q: 'How many stars altogether?',
      visual: { kind: 'groups', groups: 5, each: 2 },
      answer: 10, why: '5 groups of 2: 2, 4, 6, 8, 10.',
      hint: 'Count in twos.',
    },
    {
      type: 'mcq', id: 'math-groups-match', skillId: 'equal-groups',
      q: 'Which matches 3 groups of 5?',
      options: ['3 + 5', '5 + 5 + 5', '3 + 3 + 3'], answer: 1,
      why: 'Three groups, each with 5: 5 + 5 + 5.',
    },
    {
      type: 'number', id: 'math-groups-tens', skillId: 'equal-groups',
      q: '6 × 10 = ?', answer: 60,
      why: 'Count six tens: 10, 20, 30, 40, 50, 60.',
    },
    {
      type: 'number', id: 'math-groups-legs', skillId: 'equal-groups',
      q: '4 chickens. Each has 2 legs. How many legs?', answer: 8,
      why: '4 groups of 2 make 8.',
    },
  ],
  summary: {
    takeaways: ['× means groups of.', 'Count in 2s, 5s or 10s to be quick.'],
    formula: '4 × 5 = 5 + 5 + 5 + 5 = 20',
  },
  playground: null,
};
