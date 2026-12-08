export default {
  id: 'math-place-value-compare',
  subject: 'math',
  topicId: 'place-value',
  kind: 'micro',
  level: 'beginner',
  title: 'Bigger or smaller?',
  estimatedMinutes: 3,
  intro: {
    hook: 'Amani scored 352 points. Zuri scored 325. Who won?',
    tutorLine: 'The digits are the same, so where they sit matters!',
  },
  concept: [
    {
      title: 'Start with the biggest place',
      body: 'Compare the hundreds first. If they are the same, compare the tens. Then the ones.',
      alt: 'Like racing: check who is ahead at the start. Only look further if it’s a tie.',
      tutorLine: 'Hundreds first, always.',
      visual: [{ kind: 'blocks', hundreds: 3, tens: 5, ones: 2 }, { kind: 'blocks', hundreds: 3, tens: 2, ones: 5 }],
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: '352 or 325?',
      steps: ['Hundreds: 3 and 3. A tie.', 'Tens: 5 and 2. 5 is bigger.', 'So 352 is bigger. Amani won!'],
      tutorLine: 'When it’s a tie, move one place to the right.',
    },
  ],
  quiz: [
    {
      type: 'mcq', id: 'math-pv-compare-bigger', skillId: 'place-value',
      q: 'Which number is bigger?',
      options: ['418', '481'], answer: 1,
      why: 'Both have 4 hundreds. 8 tens is more than 1 ten.',
    },
    {
      type: 'order', id: 'math-pv-compare-order', skillId: 'place-value',
      q: 'Put these in order, smallest first.',
      items: ['530', '305', '350'], answer: ['305', '350', '530'],
      why: '305 has the fewest tens, and 530 has the most hundreds.',
      hint: 'Look at the hundreds first.',
    },
    {
      type: 'mcq', id: 'math-pv-compare-smallest', skillId: 'place-value',
      q: 'Which is the smallest?',
      options: ['199', '910', '191'], answer: 2,
      why: '191 and 199 have the same hundreds and tens. 1 one is less than 9 ones.',
    },
    {
      type: 'order', id: 'math-pv-compare-biggest', skillId: 'place-value',
      q: 'Put these in order, smallest first.',
      items: ['706', '76', '670', '607'], answer: ['76', '607', '670', '706'],
      why: '76 has no hundreds, so it is the smallest.',
    },
  ],
  summary: {
    takeaways: ['Compare hundreds first.', 'If there’s a tie, compare the next place.'],
    formula: '352 > 325',
  },
  playground: null,
};
