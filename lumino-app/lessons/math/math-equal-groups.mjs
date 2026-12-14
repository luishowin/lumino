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
  play: {
    hints: [
      'What makes a share fair?',
      'Can you give one orange to each basket in turn?',
      'Does every basket have the same number now?',
    ],
    kind: 'share', prompt: 'Share 12 oranges between 3 baskets so every basket has the same.',
    obj: 'orange', count: 12, groups: 3, container: 'basket', groupLabel: 'Basket',
    tutorLine: 'Fair means the same in every basket.',
    why: '3 groups of 4 make 12.', bridge: '3 equal groups of 4. Let’s learn about equal groups!',
  },
  concept: [
    {
      title: 'Groups of the same size',
      scene: 'share',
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
      hints: [
        'How are the stars grouped?',
        'How many stars are in each group, and how many groups are there?',
        'Can you count along in twos: 2, 4, 6…?',
      ],
      q: 'How many stars altogether?',
      visual: { kind: 'groups', groups: 5, each: 2 },
      answer: 10, why: '5 groups of 2: 2, 4, 6, 8, 10.',
    },
    {
      type: 'mcq', id: 'math-groups-match', skillId: 'equal-groups',
      hints: [
        'How many groups are there, and how many in each group?',
        'If you add the groups one by one, which number do you write each time?',
        'How many times should that number appear in the sum?',
      ],
      nudges: {
        0: 'Does 3 + 5 show three groups, each with 5 in it?',
        2: 'In 3 + 3 + 3, how many are in each group? Should each group hold 3?',
      },
      q: 'Which matches 3 groups of 5?',
      options: ['3 + 5', '5 + 5 + 5', '3 + 3 + 3'], answer: 1,
      why: 'Three groups, each with 5: 5 + 5 + 5.',
    },
    {
      type: 'number', id: 'math-groups-tens', skillId: 'equal-groups',
      hints: [
        'What does × 10 mean in groups?',
        'What does one group of ten look like? And two groups?',
        'Can you count in tens six times: 10, 20, 30…?',
      ],
      q: '6 × 10 = ?', answer: 60,
      why: 'Count six tens: 10, 20, 30, 40, 50, 60.',
    },
    {
      type: 'play', id: 'math-groups-share-play', skillId: 'equal-groups',
      hints: [
        'What does it mean for every plate to get the same?',
        'Can you deal one sweet to each plate in turn?',
        'After one round, how many sweets are left to deal?',
      ],
      q: 'Share 8 sweets onto 4 plates. Every plate gets the same.',
      play: { kind: 'share', obj: 'sweet', count: 8, groups: 4, container: 'plate' },
      reveal: '2 sweets on each plate',
      why: '4 groups of 2 make 8.',
    },
  ],
  summary: {
    takeaways: ['× means groups of.', 'Count in 2s, 5s or 10s to be quick.'],
    formula: '4 × 5 = 5 + 5 + 5 + 5 = 20',
  },
  playground: null,
};
