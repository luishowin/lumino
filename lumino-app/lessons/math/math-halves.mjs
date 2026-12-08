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
      q: 'How much of this bar is shaded?',
      visual: { kind: 'fraction', parts: 2, filled: 1 },
      options: ['½', '¼', 'All of it'], answer: 0,
      why: '1 of 2 equal parts is shaded. That is one half.',
    },
    {
      type: 'number', id: 'math-halves-of-ten', skillId: 'halves-and-quarters',
      q: 'What is half of 10?', answer: 5,
      why: '10 shared into 2 equal groups is 5 each.',
      visual: { kind: 'objects', count: 10 },
    },
    {
      type: 'number', id: 'math-halves-of-twenty', skillId: 'halves-and-quarters',
      q: 'Half of the class of 20 children are girls. How many girls?', answer: 10,
      why: '20 shared equally between 2 is 10.',
    },
    {
      type: 'mcq', id: 'math-halves-fair', skillId: 'halves-and-quarters',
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
