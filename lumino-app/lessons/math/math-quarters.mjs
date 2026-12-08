export default {
  id: 'math-quarters',
  subject: 'math',
  topicId: 'halves-and-quarters',
  kind: 'micro',
  level: 'beginner',
  title: 'Quarters',
  estimatedMinutes: 3,
  intro: {
    hook: 'A pizza is cut into 4 equal slices for 4 friends. What do we call each slice?',
    tutorLine: 'Four equal parts. Let’s name them!',
    visual: { kind: 'fraction', parts: 4, filled: 1, shape: 'circle' },
  },
  concept: [
    {
      title: 'A quarter is 1 of 4 equal parts',
      body: 'Cut something into 4 equal parts. Each part is one quarter. We write it as ¼.',
      alt: 'Cut a half in half again. Now you have quarters!',
      tutorLine: 'Half of a half is a quarter.',
      visual: [{ kind: 'fraction', parts: 4, filled: 1, shape: 'circle' }, { kind: 'fraction', parts: 4, filled: 1 }],
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: 'Two quarters make a half',
      steps: ['Shade 2 of 4 equal parts.', 'That is the same as 1 of 2 equal parts.', 'So 2 quarters = 1 half.'],
      tutorLine: 'Look, the same amount is shaded!',
      visual: [{ kind: 'fraction', parts: 4, filled: 2 }, { kind: 'fraction', parts: 2, filled: 1 }],
    },
  ],
  quiz: [
    {
      type: 'number', id: 'math-quarters-of-twelve', skillId: 'halves-and-quarters',
      q: 'What is a quarter of 12?', answer: 3,
      visual: { kind: 'groups', groups: 4, each: 3 },
      why: '12 shared into 4 equal groups is 3 each.',
      hint: 'Share 12 into 4 equal groups.',
    },
    {
      type: 'mcq', id: 'math-quarters-shaded', skillId: 'halves-and-quarters',
      q: 'How much is shaded?',
      visual: { kind: 'fraction', parts: 4, filled: 3, shape: 'circle' },
      options: ['¼', '½', '¾'], answer: 2,
      why: '3 of the 4 equal parts are shaded. That is three quarters.',
    },
    {
      type: 'mcq', id: 'math-quarters-half', skillId: 'halves-and-quarters',
      q: 'How many quarters make one half?',
      options: ['1', '2', '4'], answer: 1,
      why: 'Two quarters fill the same space as one half.',
    },
    {
      type: 'number', id: 'math-quarters-whole', skillId: 'halves-and-quarters',
      q: 'How many quarters make one whole?', answer: 4,
      why: 'One whole is cut into 4 quarters.',
    },
  ],
  summary: {
    takeaways: ['A quarter is 1 of 4 equal parts.', 'Two quarters make one half.'],
    formula: '¼ + ¼ = ½',
  },
  playground: null,
};
