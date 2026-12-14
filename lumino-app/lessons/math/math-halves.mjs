export default {
  id: 'math-halves',
  subject: 'math',
  topicId: 'halves-and-quarters',
  kind: 'micro',
  level: 'beginner',
  title: 'Halves',
  estimatedMinutes: 3,
  intro: {
    hook: 'You share a chapati with your friend. Is it fair if one piece is bigger?',
    tutorLine: 'Fair shares are equal shares.',
    visual: { kind: 'fraction', parts: 2, filled: 1, shape: 'circle' },
  },
  play: {
    hints: [
      'How many people are sharing?',
      'Can you give one sweet to you, then one to your friend, and repeat?',
      'Do you both have the same number now?',
    ],
    kind: 'share', prompt: 'Share 8 sweets fairly between you and your friend.',
    obj: 'sweet', count: 8, groups: 2, container: 'plate',
    tutorLine: 'Two plates. Make them fair!',
    why: '4 each. Half of 8 is 4.', bridge: 'Two equal shares are called halves.',
  },
  concept: [
    {
      title: 'A half is 1 of 2 equal parts',
      body: 'Cut something into 2 equal parts. Each part is one half. We write it as ½.',
      alt: 'If the two pieces are not the same size, they are not halves.',
      tutorLine: 'Two equal parts. Each one is a half.',
      visual: [{ kind: 'fraction', parts: 2, filled: 1, shape: 'circle' }, { kind: 'fraction', parts: 2, filled: 1 }],
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: 'Half of 8 sweets',
      steps: ['Share 8 sweets into 2 equal groups.', 'Each group gets 4.', 'Half of 8 is 4.'],
      tutorLine: 'Half of a number means sharing it between two.',
      visual: { kind: 'groups', groups: 2, each: 4 },
    },
  ],
  quiz: [
    {
      type: 'mcq', id: 'math-halves-which', skillId: 'halves-and-quarters',
      hints: [
        'How many equal parts is the bar cut into?',
        'How many of those parts are shaded?',
        'If you folded the bar along the line, would the shaded part cover the rest exactly?',
      ],
      nudges: {
        1: 'A quarter is one of four equal parts. Is this bar cut into four?',
        2: 'Is every part of the bar coloured in?',
      },
      q: 'How much of this bar is shaded?',
      visual: { kind: 'fraction', parts: 2, filled: 1 },
      options: ['½', '¼', 'All of it'], answer: 0,
      why: '1 of 2 equal parts is shaded. That is one half.',
    },
    {
      type: 'play', id: 'math-halves-share-play', skillId: 'halves-and-quarters',
      hints: [
        'How many plates are you sharing between?',
        'Can you give one mango to each plate in turn?',
        'Do both plates hold the same number now?',
      ],
      q: 'What is half of 10? Share 10 mangoes onto 2 plates.',
      play: { kind: 'share', obj: 'mango', count: 10, groups: 2, container: 'plate' },
      reveal: '5 mangoes on each plate',
      why: '10 shared into 2 equal groups is 5 each.',
    },
    {
      type: 'number', id: 'math-halves-of-twenty', skillId: 'halves-and-quarters',
      hints: [
        'How many equal groups do you make when you halve?',
        'What is half of 2? What about half of 2 tens?',
        'If 20 children split into two equal teams, how many are in each team?',
      ],
      q: 'Half of the class of 20 children are girls. How many girls?', answer: 10,
      why: '20 shared equally between 2 is 10.',
    },
    {
      type: 'mcq', id: 'math-halves-fair', skillId: 'halves-and-quarters',
      hints: [
        'What must be true about two pieces for them to be halves?',
        'Are the two pieces the same size?',
        'Would each person be happy with either piece?',
      ],
      q: 'A mandazi is cut into a big piece and a small piece. Are they halves?',
      options: ['Yes', 'No'], answer: 1,
      why: 'Halves must be equal. A big and a small piece are not halves.',
    },
  ],
  summary: {
    takeaways: ['A half is 1 of 2 equal parts.', 'Half of a number: share it between 2.'],
    formula: '½ of 8 = 4',
  },
  playground: null,
};
