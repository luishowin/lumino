export default {
  id: 'math-subtract-count-back',
  subject: 'math',
  topicId: 'add-and-subtract',
  kind: 'micro',
  level: 'beginner',
  title: 'Counting back',
  estimatedMinutes: 3,
  intro: {
    hook: 'There are 53 sweets in a jar. 20 get eaten at a party. How many are left?',
    tutorLine: 'Taking away means jumping back on the number line.',
  },
  play: {
    kind: 'hop', prompt: 'The frog is on 58. Drag it back 23: two big jumps of 10, then 3 small hops.',
    from: 30, to: 60, tick: 5, labelEvery: 2, start: 58, jump: 10, snap: 1, target: 35,
    tutorLine: 'Back 10, back 10, then back 3.',
    why: '58 → 48 → 38 → 35.', bridge: 'Tens first, then ones. That’s counting back!',
  },
  concept: [
    {
      title: 'Jump back in tens, then ones',
      body: 'To take away 23, jump back 2 tens, then 3 ones.',
      alt: 'Split the number you take away into tens and ones. Do the big jumps first.',
      tutorLine: 'Big jumps first, then little ones.',
      visual: { kind: 'numberline', from: 30, to: 60, step: 5, labelEvery: 2, jumps: [[58, 48], [48, 38], [38, 35]] },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: '58 − 23',
      steps: ['Jump back 10: 48.', 'Jump back 10: 38.', 'Jump back 3: 35.', 'So 58 − 23 = 35.'],
      tutorLine: '23 is two tens and three ones.',
      visual: { kind: 'numberline', from: 30, to: 60, step: 5, labelEvery: 2, jumps: [[58, 48], [48, 38], [38, 35]] },
    },
  ],
  quiz: [
    {
      type: 'number', id: 'math-subtract-back-tens', skillId: 'add-and-subtract',
      q: '53 − 20 = ?', answer: 33,
      why: 'Two jumps back of 10: 43, 33.',
    },
    {
      type: 'play', id: 'math-subtract-back-hop-play', skillId: 'add-and-subtract',
      q: '67 − 24. Drag the frog back from 67.',
      play: { kind: 'hop', from: 40, to: 70, tick: 5, labelEvery: 2, start: 67, jump: 10, snap: 1, target: 43 },
      why: 'Back 20 to 47, then back 4 to 43.',
      hint: 'Take away the 2 tens first, then the 4 ones.',
    },
    {
      type: 'mcq', id: 'math-subtract-back-check', skillId: 'add-and-subtract',
      q: 'Which sum checks that 67 − 24 = 43?',
      options: ['43 + 24 = 67', '43 − 24 = 19', '67 + 24 = 91'], answer: 0,
      why: 'Adding back what you took away gets you to the start.',
    },
    {
      type: 'number', id: 'math-subtract-back-story', skillId: 'add-and-subtract',
      q: 'A bus has 45 people. 12 get off. How many are still on the bus?', answer: 33,
      why: '45 − 10 = 35, then 35 − 2 = 33.',
    },
  ],
  summary: {
    takeaways: ['Take away tens first, then ones.', 'Check by adding back.'],
    formula: '58 − 23 = 35',
  },
  playground: null,
};
