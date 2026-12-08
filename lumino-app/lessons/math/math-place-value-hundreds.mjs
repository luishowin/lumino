export default {
  id: 'math-place-value-hundreds',
  subject: 'math',
  topicId: 'place-value',
  kind: 'micro',
  level: 'beginner',
  title: 'Hundreds, tens and ones',
  estimatedMinutes: 3,
  intro: {
    hook: 'A shop has 243 mangoes. How can one number hold so many?',
    tutorLine: 'Every digit has a job. Let’s find out what each one does.',
    visual: { kind: 'blocks', hundreds: 2, tens: 4, ones: 3 },
  },
  concept: [
    {
      title: 'Each place has a value',
      body: 'In 243, the 2 means 2 hundreds, the 4 means 4 tens and the 3 means 3 ones.',
      alt: 'Think of boxes: big boxes of 100, sticks of 10 and single ones. 243 is 2 boxes, 4 sticks and 3 ones.',
      tutorLine: 'Hundreds on the left, then tens, then ones.',
      visual: { kind: 'blocks', hundreds: 2, tens: 4, ones: 3 },
    },
  ],
  examples: [
    {
      kind: 'problem',
      title: 'Build 315',
      steps: ['3 hundreds make 300.', '1 ten makes 10.', '5 ones make 5.', '300 + 10 + 5 = 315'],
      tutorLine: 'Count the big blocks first.',
      visual: { kind: 'blocks', hundreds: 3, tens: 1, ones: 5 },
    },
  ],
  quiz: [
    {
      type: 'number', id: 'math-pv-hundreds-count', skillId: 'place-value',
      q: 'What number do these blocks make?',
      visual: { kind: 'blocks', hundreds: 1, tens: 3, ones: 6 },
      answer: 136, why: '1 hundred, 3 tens and 6 ones make 136.',
      hint: 'Count hundreds, then tens, then ones.',
    },
    {
      type: 'mcq', id: 'math-pv-hundreds-digit', skillId: 'place-value',
      q: 'In 472, what is the 7 worth?',
      options: ['7', '70', '700'], answer: 1,
      why: 'The 7 is in the tens place, so it is worth 70.',
      hint: 'Which place is the 7 in?',
    },
    {
      type: 'number', id: 'math-pv-hundreds-build', skillId: 'place-value',
      q: '5 hundreds, 0 tens and 8 ones. What number is that?',
      answer: 508, why: 'No tens, so we write 0 in the tens place: 508.',
      hint: 'Use a 0 to hold the empty place.',
    },
    {
      type: 'mcq', id: 'math-pv-hundreds-split', skillId: 'place-value',
      q: 'Which is the same as 360?',
      options: ['3 hundreds and 6 tens', '3 tens and 6 ones', '36 hundreds'], answer: 0,
      why: '300 + 60 = 360.',
    },
  ],
  summary: {
    takeaways: ['Hundreds, tens and ones each have their own place.', 'A 0 holds an empty place.'],
    formula: '243 = 200 + 40 + 3',
  },
  playground: null,
};
