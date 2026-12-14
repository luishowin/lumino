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
  play: {
    hints: [
      'Which place do you compare first when ordering numbers?',
      'Which sack has the fewest hundreds?',
      'When two sacks have the same hundreds, which place decides?',
    ],
    kind: 'order', prompt: 'Line up the sacks of beans, smallest number first.',
    items: [{ obj: 'bag', text: '352' }, { obj: 'bag', text: '532' }, { obj: 'bag', text: '235' }, { obj: 'bag', text: '325' }],
    answer: ['235', '325', '352', '532'], nope: 'Look at the hundreds first.',
    tutorLine: 'Which sack has the fewest hundreds?',
    why: 'Compare hundreds first, then tens.', bridge: 'You compared the biggest place first. Let’s see why that works.',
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
      hints: [
        'Both numbers have 4 hundreds. Which place should you look at next?',
        'Look at the middle digit of each number. What are they?',
        'Which is worth more: 1 ten or 8 tens?',
      ],
      q: 'Which number is bigger?',
      options: ['418', '481'], answer: 1,
      why: 'Both have 4 hundreds. 8 tens is more than 1 ten.',
    },
    {
      type: 'order', id: 'math-pv-compare-order', skillId: 'place-value',
      hints: [
        'Which place should you compare first?',
        'Which number has the fewest hundreds?',
        'Two numbers have 3 hundreds. Which of those has more tens?',
      ],
      q: 'Put these in order, smallest first.',
      items: ['530', '305', '350'], answer: ['305', '350', '530'],
      why: '305 has the fewest tens, and 530 has the most hundreds.',
    },
    {
      type: 'play', id: 'math-pv-compare-sort-play', skillId: 'place-value',
      hints: [
        'What is the hundreds digit of 500?',
        'For each number, is its hundreds digit more or less than 5?',
        'A number with 4 hundreds: is it more or less than 500, whatever its tens and ones?',
      ],
      q: 'Sort the numbers: more than 500, or less than 500?',
      play: { kind: 'sort', bins: [{ id: 'less', label: 'Less than 500' }, { id: 'more', label: 'More than 500' }],
        items: [{ text: '418', bin: 'less' }, { text: '590', bin: 'more' }, { text: '199', bin: 'less' }, { text: '509', bin: 'more' }, { text: '481', bin: 'less' }, { text: '910', bin: 'more' }] },
      reveal: 'Less: 418, 199, 481. More: 590, 509, 910',
      why: 'Look at the hundreds digit: 4 or 1 is less than 5, and 5 hundreds and 9 tens is more.',
    },
    {
      type: 'order', id: 'math-pv-compare-biggest', skillId: 'place-value',
      hints: [
        'Which number has no hundreds at all?',
        'The other three all use the digits 0, 6 and 7. Which has the most hundreds?',
        'Of the two with 6 hundreds, which has more tens?',
      ],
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
