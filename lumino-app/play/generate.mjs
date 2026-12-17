// Endless puzzle books: fresh pages made from the same games as the lessons, at three levels.
// One book, level and number always make the same pages. Every puzzle is solved here before anybody sees it.
import { apply, digitOf, fits, random, range, shuffle, sum } from './kit.mjs?v=106';
import { PICTURES as DOT_PICTURES } from './games/dots.mjs?v=106';
import { solve as solveDials } from './games/dials.mjs?v=106';
import { GAMES } from './games/registry.mjs?v=106';
import { check, initial, solution } from './rules.mjs?v=106';

export const LEVELS = ['Easy', 'Medium', 'Tricky'];
export const PAGES = 6;

function dice(seed) {
  const next = random(seed);
  const int = (a, b) => a + Math.floor(next() * (b - a + 1));
  const mix = list => shuffle(list, next);
  return { int, mix, pick: list => list[int(0, list.length - 1)], some: (list, n) => mix(list).slice(0, n) };
}
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const Word = n => WORDS[n][0].toUpperCase() + WORDS[n].slice(1);
const many = (n, one, more = one + 's') => `${n || 'no'} ${n === 1 ? one : more}`;
const places = n => [digitOf(n, 'hundreds'), digitOf(n, 'tens'), digitOf(n, 'ones')];
const listed = parts => parts.length < 2 ? parts.join('') : `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`;
const unique = list => [...new Set(list)];

/* ---------- shared parts ---------- */
/** A sum that is worth `value`. */
function sumFor(d, value, level) {
  const factors = range(8, i => i + 2).filter(n => value % n === 0 && value / n > 1 && value / n <= 12);
  const op = d.pick(level === 0 ? ['+'] : level === 1 ? ['+', '−'] : ['+', '−', ...(factors.length ? ['×'] : [])]);
  if (op === '×') { const n = d.pick(factors); return `${n} × ${value / n}`; }
  if (op === '−') { const n = level === 1 ? d.pick([2, 5, 10, 20, 30]) : d.int(6, 38); return `${value + n} − ${n}`; }
  const n = level === 0 ? d.pick([1, 2, 5, 10].filter(x => x < value)) : level === 1 && value > 12 ? d.pick([2, 5, 10, 20].filter(x => x < value - 1)) : d.int(2, Math.max(2, value - 2));
  return `${value - n} + ${n}`;
}
/** A fraction of something that is worth `value`. */
function shareFor(d, value, level) {
  const f = d.pick(level === 0 ? ['½'] : level === 1 ? ['½', '¼'] : ['¼', '½', ...(value % 3 === 0 ? ['¾', '¾'] : [])]);
  return `${f} of ${{ '½': value * 2, '¼': value * 4, '¾': value / 3 * 4 }[f]}`;
}
/** Suspects built around the clues: each clue rules somebody out, and only the target fits them all. */
function lineUp(d, target, clues, pool, size) {
  const out = [], each = Math.floor((size - 1) / clues.length);
  for (const [i, clue] of clues.entries()) {
    const ruled = d.mix(pool).filter(n => n !== target && !out.includes(n) && !fits(clue, n) && clues.slice(0, i).every(c => fits(c, n)));
    const want = i === clues.length - 1 ? size - 1 - out.length : each;
    if (!want || ruled.length < want) return null;
    out.push(...ruled.slice(0, want));
  }
  return d.mix([target, ...out]);
}
/** True things to say about a number. `who` starts each sentence: “I have”, “It has”. */
function numberClues(d, n, level, [have, am, my]) {
  const [h, t, o] = places(n), total = h + t + o, step = n > 99 ? 100 : 10;
  const up = (Math.floor(n / step) + 1) * step, down = Math.floor((n - 1) / step) * step;
  return [
    ...(h ? [{ text: `${have} ${many(h, 'hundred')}.`, digit: ['hundreds', h] }] : []),
    { text: `${have} ${many(t, 'ten')}.`, digit: ['tens', t] }, { text: `${have} ${many(o, 'one')}.`, digit: ['ones', o] },
    { text: `${am} less than ${up}.`, less: up }, ...(down ? [{ text: `${am} more than ${down}.`, more: down }] : []),
    { text: `${am} an ${n % 2 ? 'odd' : 'even'} number.`, [n % 2 ? 'odd' : 'even']: true },
    ...(level ? [{ text: `${my} digits add up to ${total}.`, digitSum: total }] : []),
    ...(level && t !== o ? [{ text: `${have} more ${t > o ? 'tens than ones' : 'ones than tens'}.`, digitMore: t > o ? ['tens', 'ones'] : ['ones', 'tens'] }] : []),
  ];
}
/** Pages that hold a number for each dot, in order. */
const dotsFor = (d, pictures) => { const picture = d.pick(pictures); return [picture, DOT_PICTURES[picture].points.length]; };

/* ---------- place value ---------- */
function basket(d, level) {
  const h = level ? d.int(1, 3) : 0, t = d.int(level ? 1 : 2, 5), o = d.int(1, 6), target = h * 100 + t * 10 + o;
  const pieces = (a, b, c) => [...(h ? [{ obj: 'crate', value: 100, label: '100', count: a }] : []), { obj: 'bag', value: 10, label: '10', count: b }, { obj: 'mango', count: c }];
  const page = { title: 'Fill the basket', art: 'basket', scene: 'market', why: `${target} is ${listed([...(h ? [many(h, 'crate')] : []), many(t, 'bag'), many(o, 'mango', 'mangoes')])}.`,
    hints: ['Which piece is worth the most?', 'How many tens can you see in the number?', 'What is still missing after the biggest pieces?'] };
  if (level < 2) return { ...page, prompt: `Fill the basket with exactly ${target} mangoes. ${h ? 'A crate holds 100 and a bag holds 10.' : 'A bag holds 10.'}`,
    play: { kind: 'collect', target, unit: 'mangoes', items: pieces(h + 1, t + 2, o + 2) } };
  // Tricky: some are in already, so the difference has to be worked out.
  const [a, b, c] = [d.int(0, h - 1), d.int(0, t), d.int(0, o)], start = a * 100 + b * 10 + c;
  if (!start || (b === t && c === o)) return null;
  const fixed = [['crate', '100', a], ['bag', '10', b], ['mango', undefined, c]].filter(([, , n]) => n).map(([obj, label, count]) => ({ obj, label, count }));
  return { ...page, prompt: `The basket has ${start} mangoes. Fill it up to exactly ${target}.`, why: `${target} − ${start} = ${target - start}, so that is what you added.`,
    play: { kind: 'collect', fixed, start, target, unit: 'mangoes', items: pieces(h + 1, t + 1, o + 2) } };
}
function forgeMake(d, level) {
  const have = [level ? d.int(1, 3) : 0, level === 2 ? d.int(10, 13) : d.int(1, 5), level === 1 && d.int(0, 1) ? d.int(1, 6) : d.int(11, 15)];
  if (have[2] < 10 && level === 1) have[1] = d.int(11, 14);
  const target = have[0] * 100 + have[1] * 10 + have[2], least = sum(places(target));
  return { title: 'Block forge', art: 'machine', scene: 'workshop', prompt: `Make ${target} with the fewest blocks. Ten small blocks fuse into one bigger block.`,
    play: { kind: 'forge', have, target }, hints: ['Which column has ten blocks or more?', 'What do ten blocks turn into?', 'After fusing, does any column still hold ten or more?'],
    why: `${target} needs only ${least} blocks, because its digits add up to ${least}.` };
}
function cross(d, level) {
  const [a, b, c, e, f, g, h, i] = [d.int(1, 9), d.int(0, 9), d.int(1, 9), d.int(0, 9), d.int(0, 9), d.int(1, 9), d.int(0, 9), d.int(0, 9)];
  const clue = n => {
    const [x, y, z] = places(n), more = level === 2 ? d.pick([20, 30, 200]) : d.pick([1, 10, 100]);
    const plain = [`${many(x, 'hundred')}, ${many(y, 'ten')}, ${many(z, 'one')}`, [x * 100, y * 10, z].filter(Boolean).join(' + ')];
    const worked = [...(n - more >= 100 ? [`${more} more than ${n - more}`] : []), ...(n + more < 1000 ? [`${more} less than ${n + more}`] : [])];
    return d.pick(level && worked.length ? (level === 2 ? worked : [...plain, ...worked]) : plain);
  };
  const entry = (at, dir, ...digits) => ({ at, dir, answer: digits.join(''), clue: clue(Number(digits.join(''))) });
  return { title: 'Cross-number', art: 'pencil', scene: 'kitchen', prompt: 'Work out each clue. Put one digit in each square.',
    play: { kind: 'grid', look: 'cross', extra: [d.int(0, 9), d.int(0, 9)], entries: [entry([0, 0], 'across', a, b, c), entry([0, 0], 'down', a, e, g), entry([0, 2], 'down', c, f, i), entry([2, 0], 'across', g, h, i)] },
    hints: ['Which clue tells you all three digits straight away?', 'If there are no tens, which digit goes in the tens square?', 'Two answers share a corner. Does that digit fit both clues?'],
    why: 'Each digit keeps its own place: hundreds, tens, then ones.' };
}
function detective(d, level) {
  const target = level ? d.int(112, 989) : d.int(21, 98), [h, t, o] = places(target);
  const clues = d.some(numberClues(d, target, level, ['I have', 'I am', 'My']), level === 2 ? 4 : 3);
  // Suspects look like the target: they share at least one digit with it.
  const pool = range(level ? 900 : 90, i => i + (level ? 100 : 10)).filter(n => { const [x, y, z] = places(n); return (x === h && level) + (y === t) + (z === o) >= 1; });
  const suspects = lineUp(d, target, clues, pool, level ? 8 : 6);
  return suspects && { title: 'Number detective', art: 'magnifier', scene: 'vault', prompt: 'Read each clue. Tap every number that doesn’t fit.', play: { kind: 'suspects', suspects, clues },
    hints: ['Which part of the number is the clue about?', 'Does this number fit the newest clue? What about the older ones?', 'Of the numbers still standing, what is different about them?'],
    why: `${target} is the only number that fits every clue.` };
}
function paintPlaces(d, level) {
  const at = level ? ['hundreds', 'tens', 'ones'] : ['tens', 'ones'], colours = d.some(['orange', 'blue', 'yellow', 'green', 'pink'], at.length), digit = d.int(2, 9);
  const underline = (n, place) => { const s = String(n), i = s.length - 1 - ['ones', 'tens', 'hundreds'].indexOf(place); return `${s.slice(0, i)}[${s[i]}]${s.slice(i + 1)}`; };
  const regions = d.mix(range(7, i => i % at.length)).map(k => {
    const digits = range(at.length, i => i === k && level === 2 ? digit : d.int(i ? 0 : 1, 9));
    return [underline(Number(digits.join('')), at[k]), k, digits];
  });
  if (unique(regions.map(r => r[0])).length < 7 || (level === 2 && regions.some(([, k, digits]) => digits.some((n, i) => i !== k && n === digit)))) return null;
  return { title: 'Turtle paint', art: 'brush', scene: 'river', prompt: level === 2 ? `How much is the underlined ${digit} worth? Paint to match.` : `Is the underlined digit ${level ? 'hundreds, tens' : 'tens'} or ones? Paint to match.`,
    play: { kind: 'paint', mode: 'answer', picture: 'turtle', nope: 'Count the places from the right: ones, tens, hundreds.', regions: regions.map(r => r.slice(0, 2)),
      key: at.map((place, i) => ({ colour: colours[i], label: level === 2 ? String(digit * 10 ** (2 - i)) : place })) },
    hints: ['Which place is furthest to the right?', 'How many places from the right is the underlined digit?', 'Does a 0 still sit in a place?'],
    why: 'The place decides what a digit is worth.' };
}
function spotLabels(d, level) {
  const bad = level === 2 ? 3 : 2;
  const items = range(6, i => {
    const digits = [level ? d.int(1, 3) : 0, d.int(1, 6), d.int(level ? 0 : 1, 6)], says = Number(digits.join(''));
    if (i >= bad) return { show: { blocks: digits }, says: String(says) };
    const swapped = [...digits];
    const [x, y] = level ? d.pick([[1, 2], [0, 1]]) : [1, 2];
    [swapped[x], swapped[y]] = [swapped[y], swapped[x]];
    return { show: { blocks: digits }, says: String(Number(swapped.join(''))), fix: String(says) };
  });
  if (items.some(item => item.says === item.fix) || unique(items.map(item => item.says)).length < 6) return null;
  return { title: 'Mixed-up labels', art: 'crate', scene: 'market', prompt: `${Word(bad)} labels are wrong. Count the blocks and tap them.`, play: { kind: 'spot', items: d.mix(items), nope: 'That label is right. Count it again.' },
    hints: ['Which blocks are worth 10, and which are worth 1?', 'For each picture, how many sticks of ten can you see?', 'Are the digits in the same order as the blocks?'],
    why: 'Swap two digits and you get a different number.' };
}
function dotsInOrder(d, level) {
  const [picture, n] = dotsFor(d, [['crown', 'boat'], ['boat', 'star', 'rocket'], ['rocket', 'fish', 'star']][level]);
  const base = d.int(1, 7) * 100;
  // Tricky numbers sit close together and reuse the same digits.
  const pool = level === 0 ? range(88, i => i + 11) : level === 1 ? range(880, i => i + 110) : [9, 19, 90, 91, 99, 100, 101, 109, 110, 119, 190, 191, 199, 200, 201, 209, 210].map(x => x + base);
  return { title: 'Join the dots', art: 'pencil', scene: 'vault', prompt: 'Join the dots from the smallest number to the biggest.', play: { kind: 'dots', picture, labels: d.some(pool, n).sort((a, b) => a - b) },
    hints: ['Which number is the smallest of all?', level ? 'Which numbers have the same hundreds digit?' : 'Which numbers have the same tens digit?', 'If those digits are the same, which digit do you look at next?'],
    why: 'Compare the biggest place first, then move right.' };
}
function digitCards(d, level) {
  const digits = d.some(range(9, i => i + 1), 3).sort(), all = unique(range(6, i => { const r = [...digits], a = r.splice(Math.floor(i / 2), 1), b = r.splice(i % 2, 1); return Number([...a, ...b, ...r].join('')); })).sort((a, b) => a - b);
  const aim = d.pick([300, 400, 500, 600, 700]), near = [...all].sort((a, b) => Math.abs(a - aim) - Math.abs(b - aim));
  const even = all.filter(n => n % 2 === 0), odd = all.filter(n => n % 2);
  if (level && Math.abs(near[0] - aim) === Math.abs(near[1] - aim)) return null;
  if (level === 2 && (!even.length || !odd.length)) return null;
  const rows = level === 2 ? [{ label: 'Biggest even', answer: even.at(-1) }, { label: 'Smallest odd', answer: odd[0] }] : [{ label: 'Biggest', answer: all.at(-1) }, { label: 'Smallest', answer: all[0] }];
  if (level) rows.push({ label: `Nearest to ${aim}`, answer: near[0] });
  return { title: 'Three digit cards', art: 'domino', scene: 'kitchen', prompt: `Use ${listed(digits)} once in each row.`, play: { kind: 'grid', look: 'digits', tiles: rows.flatMap(() => digits), rows },
    hints: ['Which place makes the biggest difference?', level === 2 ? 'Which digit decides if a number is even or odd?' : 'Which digit should come first in the smallest number?', level ? `Which hundreds digit gets you closest to ${aim}?` : 'What is left for the ones?'],
    why: `${rows[0].answer} and ${rows[1].answer} use the same digits in different places.` };
}
function between(d, level) {
  const answers = range(level ? 4 : 3, () => level ? d.int(120, 980) : d.int(15, 95)), gap = [4, 12, 6][level];
  const rows = answers.map((n, i) => { const lo = n - d.int(1, gap), hi = n + d.int(1, gap); return i % 2 && level ? [hi, '>', null, '>', lo] : [lo, '<', null, '<', hi]; });
  const flip = n => Number([...String(n)].reverse().join(''));
  const extra = unique(answers.map(flip).filter(n => n > (level ? 99 : 9) && !answers.includes(n))).slice(0, 2);
  if (extra.length < 2) return null;
  return { title: 'Squeeze it in', art: 'tile', scene: 'workshop', prompt: 'Pick tiles that fit between the two numbers in each row.', play: { kind: 'grid', look: 'signs', rows, tiles: d.mix([...answers, ...extra]) },
    hints: ['Which end of each row is the smaller number?', 'Which tiles start with the same digit as the row?', 'Is your tile bigger than one end and smaller than the other?'],
    why: 'The pointed end of the sign always faces the smaller number.' };
}
function safe(d, level) {
  if (!level) return null;
  const target = level === 2 ? d.int(112, 989) : d.int(21, 98), dials = (level === 2 ? ['hundreds', 'tens', 'ones'] : ['tens', 'ones']).map(label => ({ label }));
  const pool = d.mix(numberClues(d, target, 2, ['It has', 'It is', 'Its'])), clues = [];
  let left = Infinity;
  for (const clue of pool) {
    // One digit for free at most; the rest has to be worked out.
    if (clue.digit && clues.some(c => c.digit)) continue;
    const n = solveDials({ dials, clues: [...clues, clue] }, 1000).length;
    if (n < left) { clues.push(clue); left = n; }
    if (n === 1 || clues.length === 5) break;
  }
  return left === 1 && clues.length >= 2 ? { title: 'The digit safe', art: 'padlock', scene: 'vault', prompt: 'Turn the dials until every clue is true, then pull the handle.', play: { kind: 'dials', dials, clues },
    hints: ['Which clue tells you the most about one dial?', 'Which numbers are too big or too small?', 'Try your number in every clue. Which clue is not true yet?'],
    why: `${target} is the only number that makes every clue true.` } : null;
}

/* ---------- number lines, adding and taking away ---------- */
function frog(d, level) {
  const tens = d.int(2, 3), ones = d.int(1, 2), way = level === 1 ? -1 : 1, small = level === 1 ? -1 : level === 2 ? -1 : 1;
  const from = way > 0 ? d.int(12, 48) : d.int(52, 95), to = from + way * tens * 10 + small * ones, slots = tens + ones, avoid = from + way * 10 * d.int(1, tens - 1);
  const card = n => `${n < 0 ? '−' : '+'}${Math.abs(n)}`;
  const reach = [from, to, avoid, from + small * ones];
  return { title: level === 1 ? 'Frog goes back' : 'Jump cards', art: 'frog', scene: 'river', prompt: `Hop from ${from} to ${to} with ${WORDS[slots]} cards. Don’t land on ${avoid}!`,
    play: { kind: 'machine', look: 'frog', from, to, slots, range: [Math.floor(Math.min(...reach) / 10) * 10, Math.ceil(Math.max(...reach) / 10) * 10], avoid: [avoid],
      cards: [...Array(tens + 1).fill(card(way * 10)), ...Array(ones + 1).fill(card(small))] },
    hints: ['How far is it, in tens and ones?', 'Where do you land if you use only the tens?', 'What if you use a small jump earlier?'],
    why: `The jumps can change places: they still make ${Math.abs(to - from)} altogether.` };
}
function machineBuild(d, level) {
  const pool = [['+10', '+10', '+5', '+1', '+20', '+2'], ['+10', '+10', '−3', '+5', '−1', '+20', '−10'], ['×2', '+10', '−3', '+5', '×2', '−4', '+1']][level];
  const cards = d.some(pool, level ? 5 : 4), slots = level ? 3 : 2, from = level === 2 ? d.int(4, 20) : d.int(11, 60), to = cards.slice(0, slots).reduce((n, op) => apply(op, n), from);
  return to === from ? null : { title: 'Number machine', art: 'machine', scene: 'workshop', prompt: `Pick ${WORDS[slots]} parts so ${from} goes in and ${to} comes out.`, play: { kind: 'machine', from, to, slots, cards: d.mix(cards) },
    hints: ['Does the number need to grow or shrink, and by how much?', 'What do you get after the biggest part?', level === 2 ? 'Does the order of the parts matter?' : 'How far are you from the end after two parts?'],
    why: 'Work out the jump first, then find the parts that make it.' };
}
function machineBack(d, level) {
  const ops = d.some([['+10', '+5', '+2', '+20'], ['+10', '−3', '+5', '−10', '+20'], ['×2', '+10', '−3', '+5']][level], level ? 3 : 2), input = d.int(level === 2 ? 4 : 12, level === 2 ? 20 : 60);
  const to = ops.reduce((n, op) => apply(op, n), input), wrong = unique([to, input + 10, input - 2, input + 5, input - 10, input + 3].filter(n => n > 0 && n !== input));
  return { title: 'Backwards machine', art: 'gear', scene: 'workshop', prompt: `${to} came out of the machine. Which number went in?`, play: { kind: 'machine', ops, to, inputs: d.mix([input, ...d.some(wrong, 3)]) },
    hints: ['Which part changed the number last?', 'What undoes adding? What undoes taking away?', 'If you start at the end and undo each part, where do you get to?'],
    why: 'To go backwards, undo the last part first.' };
}
function dotsInSteps(d, level) {
  const [picture, n] = dotsFor(d, ['boat', 'boat', 'star', 'crown']), step = d.pick([[10, 5], [10, 20, -10, -5], [25, 50, -20, 11, -25]][level]);
  const first = step > 0 ? d.int(2, level === 2 ? 60 : 30) : -step * (n - 1) + d.int(1, 20), labels = range(n, i => first + i * step);
  const near = unique(range(40, i => d.int(Math.min(...labels), Math.max(...labels)) + i % 3).filter(x => !labels.includes(x)));
  return { title: 'Dots in steps', art: 'pencil', scene: 'river', prompt: `Start at ${first}. Count ${step > 0 ? 'on' : 'back'} in ${Math.abs(step)}s and join the dots.`,
    play: { kind: 'dots', picture, labels, ...(picture === 'boat' ? { decoys: [[16, 28], [90, 16], [62, 12]].map((at, i) => [...at, near[i]]) } : {}) },
    hints: ['What comes straight after the first number?', 'Which digit changes with every step?', 'Does the number you picked follow the same step?'],
    why: `Every dot is ${Math.abs(step)} ${step > 0 ? 'more' : 'less'} than the last one.` };
}
function chain(d, level, worthOf = sumFor, pool = level ? range(70, i => i + 20) : range(14, i => i + 6), title = 'Dominoes') {
  const values = d.some(pool, 5);
  return { title, art: 'domino', scene: 'kitchen', prompt: 'Lay the dominoes so touching ends are worth the same.',
    play: { kind: 'chain', tiles: [['Start', worthOf(d, values[0], level)], ...values.map((v, i) => [String(v), i === 4 ? 'End' : worthOf(d, values[i + 1], level)])] },
    hints: ['What is the open end worth?', 'Which domino starts with that number?', 'Can you check it by working backwards?'],
    why: `${worthOf === sumFor ? 'Different sums' : 'Different shares'} can be worth the same number.` };
}
function pairUp(d, level) {
  const pairs = d.some(level ? range(75, i => i + 15) : range(16, i => i + 5), 5).map(v => [sumFor(d, v, level), String(v)]);
  return { title: 'Tie the strings', art: 'ribbon', scene: 'kitchen', prompt: 'Join each sum to its answer.', play: { kind: 'match', mode: 'lines', pairs },
    hints: ['Which sum is the easiest to start with?', 'What should the ones digit of the answer be?', 'Which answers are left, and how are they different?'],
    why: 'Looking at the ones digit first is a quick way to check.' };
}
function pyramid(d, level) {
  const tens = d.int(0, 1), [a, b, c] = range(3, () => level === 0 ? d.int(1, 9) : tens ? d.int(1, 4) * 10 : d.int(2, 15));
  const top = a + 2 * b + c, rows = level === 0 ? [[null], [null, null], [a, b, c]] : level === 1 ? [[null], [null, b + c], [a, null, c]] : [[top], [null, null], [a, null, c]];
  const tiles = level === 0 ? [top, a + b, b + c] : level === 1 ? [top, a + b, b] : [a + b, b + c, b], off = tens && level ? 10 : 1;
  const spare = unique([tiles[0] + off, tiles[1] + 2 * off, tiles[2] + off, top - off].filter(n => n > 0 && !tiles.includes(n)));
  return { title: 'Number pyramid', art: 'tile', scene: 'garden', prompt: 'Each block is the sum of the two blocks under it.', play: { kind: 'grid', look: 'pyramid', rows, tiles: d.mix([...tiles, ...d.some(spare, 2)]) },
    hints: ['Which block already has both blocks under it?', level === 2 ? 'What happens higher up if the bottom gap gets bigger?' : 'If you know the top and one side, how do you find the other side?', 'Does every block match the two under it?'],
    why: 'The middle block of the bottom row is counted twice on the way up.' };
}
function forgeTake(d, level) {
  const have = level === 2 ? [1, d.int(0, 4), d.int(0, 5)] : [0, d.int(level ? 4 : 2, level ? 6 : 4), d.int(0, 4)], total = have[0] * 100 + have[1] * 10 + have[2];
  const ones = d.int(have[2] + 1, 9), tens = level === 2 ? d.int(have[1], 7) : d.int(level ? 1 : 0, have[1] - 1), take = tens * 10 + ones;
  if (take >= total || tens + ones > 13) return null;
  return { title: 'Break a stick', art: 'gear', scene: 'workshop', prompt: `Take out exactly ${take}. Not enough ones? Break a ten.`, play: { kind: 'forge', have, take },
    hints: ['How many ones do you need, and how many are there?', 'What does one ten break into?', level === 2 ? 'If you run out of tens, what could you break?' : 'How many tens do you need after the ones?'],
    why: `${total} − ${take} = ${total - take}. Breaking a stick changes the blocks, not the total.` };
}
function change(d, level) {
  const note = level ? 100 : 50, price = d.int(level ? 5 : 3, level ? 17 : 8) * 5, target = note - price;
  const least = Math.floor(target / 20) + Math.floor(target % 20 / 10) + target % 10 / 5, coins = least + (level === 2 ? 1 : 0);
  return { title: 'Give the change', art: 'coin', scene: 'market', prompt: `${d.pick(['Juice', 'A pencil', 'Bread', 'A mango'])} costs ${price} KSh. You get ${note} KSh. Give the change${level ? ` in ${WORDS[coins]} coin${coins === 1 ? '' : 's'}` : ''}.`,
    play: { kind: 'collect', container: 'plate', containerLabel: 'Change', target, unit: 'KSh', secret: true, ...(level ? { pieces: coins } : {}),
      items: [{ obj: 'coin', value: 20, label: '20', count: 5 }, { obj: 'coin', value: 10, label: '10', count: 4 }, { obj: 'coin-silver', value: 5, label: '5', count: 4 }] },
    hints: [`How far is it from the price up to ${note}?`, 'Which coin gets you closest?', level === 2 ? 'Could one coin be swapped for two smaller ones?' : 'How much is still missing after the biggest coins?'],
    why: `${price} + ${target} = ${note}, so the change is ${target} KSh.` };
}
/** A walk from the first square to the last that never steps on itself. */
function walk(d, cols, rows) {
  const path = [0], end = cols * rows - 1;
  while (path.at(-1) !== end) {
    const at = path.at(-1), next = [at + 1, at - 1, at + cols, at - cols].filter(i => i >= 0 && i <= end && !path.includes(i) && (Math.abs(i - at) === cols || Math.floor(i / cols) === Math.floor(at / cols)));
    if (!next.length || path.length > 10) return null;
    path.push(d.pick(next));
  }
  return path;
}
function stones(d, level) {
  const path = walk(d, 4, 4), pool = [[10, 20, 30], [5, 10, 15, 20, 25], range(17, i => i + 3)][level];
  if (!path) return null;
  const cells = range(16, i => i === 0 ? 'Start' : i === 15 ? 'End' : d.pick(pool)), off = d.some(range(16).filter(i => !path.includes(i)), 2);
  off.forEach(i => { cells[i] = 'croc'; });
  const target = sum(path.slice(1, -1).map(i => cells[i]));
  return { title: 'River stones', art: 'crocodile', scene: 'river', prompt: `Cross on stones that add up to exactly ${target}. Keep away from the crocodiles.`, play: { kind: 'trail', look: 'stones', cols: 4, start: 0, end: 15, rule: { type: 'sum', target }, avoid: ['croc'], cells },
    hints: ['How much do the stones make so far?', `How much is still missing to reach ${target}?`, 'Would a longer way round give a different total?'],
    why: `Your stones add up to ${target}.` };
}
function stepTrail(d, level) {
  const path = walk(d, 4, 5), by = d.pick([[10, 5, 2], [10, -10, 20, -5], [25, 11, 9, -20]][level]);
  if (!path) return null;
  const first = by > 0 ? d.int(2, 40) : -by * path.length + d.int(1, 30), value = i => first + i * by, cells = Array(20).fill(null);
  path.forEach((at, i) => { cells[at] = value(i); });
  range(20).forEach(i => { if (cells[i] === null) { const near = value(d.int(1, path.length - 1)) + d.pick([1, -1, 3, 10, -10]); cells[i] = near > 0 ? near : 1; } });
  return { title: 'Step by step', art: 'parrot', scene: 'garden', prompt: `Find a path to ${cells[19]}. ${by > 0 ? 'Add' : 'Take away'} ${Math.abs(by)} with every step.`, play: { kind: 'trail', cols: 4, start: 0, end: 19, rule: { type: 'step', by }, rider: 'parrot', cells },
    hints: ['Which number should come next?', 'Which squares touch the one you are on?', 'If you are stuck, what comes just before the end?'],
    why: `${by > 0 ? 'Adding' : 'Taking away'} ${Math.abs(by)} each time leads straight to ${cells[19]}.` };
}

/* ---------- fractions ---------- */
const THINGS = [['sweet', 'sweets'], ['mandazi', 'mandazi'], ['orange', 'oranges'], ['mango', 'mangoes']];
function share(d, level) {
  const groups = [2, 4, 3][level], each = d.int([3, 3, 4][level], [6, 5, 6][level]), [thing, plural] = d.pick(THINGS), count = groups * each;
  return { title: 'Fair plates', art: thing, scene: 'kitchen', prompt: `Share ${count} ${plural} fairly between ${WORDS[groups]} friends.`, play: { kind: 'share', obj: thing, count, groups, container: 'plate' },
    hints: ['How many plates are there?', 'Can you give one to every plate, then go round again?', 'Does every plate have the same number now?'],
    why: `${each} each. ${{ 2: '½', 3: '⅓', 4: '¼' }[groups]} of ${count} is ${each}.` };
}
/** An odd cake made of one piece and the same piece turned upside down. */
function oddCake(d) {
  const size = d.int(4, 6), same = ([a, b]) => ([x, y]) => a === x && b === y, beside = ([x, y]) => { const [a, b] = d.pick([[1, 0], [0, 1], [-1, 0], [0, -1]]); return [x + a, y + b]; };
  const half = [[0, 0]];
  while (half.length < size) { const next = beside(d.pick(half)); if (!half.some(same(next))) half.push(next); }
  const a = d.pick(half), b = beside(a), other = half.map(([x, y]) => [a[0] + b[0] - x, a[1] + b[1] - y]);
  if (other.some(c => half.some(same(c)))) return null;
  const all = [...half, ...other], left = Math.min(...all.map(c => c[0])), top = Math.min(...all.map(c => c[1]));
  const wide = Math.max(...all.map(c => c[0])) - left + 1, high = Math.max(...all.map(c => c[1])) - top + 1;
  if (wide > 5 || high > 4 || wide * high === all.length) return null;
  return range(high, y => range(wide, x => all.some(same([x + left, y + top])) ? '#' : '.').join(''));
}
function cakeCut(d, level) {
  const [cols, rows, pieces, ways] = level ? d.pick([[4, 4, 4, 2], [4, 2, 4, 1], [6, 2, 3, 1], [4, 3, 4, 1], [6, 2, 4, 1], [3, 4, 2, 2]]) : d.pick([[4, 2, 2, 2], [4, 3, 2, 1], [4, 4, 2, 2], [6, 2, 2, 2]]);
  const odd = level === 2 ? oddCake(d) : null;
  if (level === 2 && !odd) return null;
  const n = odd ? 2 : pieces;
  return { title: odd ? 'The odd cake' : 'Fair cuts', art: 'cake-square', scene: 'kitchen', prompt: `Cut ${odd ? 'this odd cake' : 'the cake'} into ${WORDS[n]} matching pieces.${!odd && ways > 1 ? ` Find ${WORDS[ways]} different ways.` : ''}`,
    play: { kind: 'cut', rows: odd ?? range(rows, () => '#'.repeat(cols)), pieces: n, same: 'match', ...(!odd && ways > 1 ? { ways } : {}) },
    hints: ['How many squares are there altogether?', 'How many squares must each piece have?', odd ? 'If you turn the cake upside down, does it look the same?' : 'Could you cut the other way, or make steps?'],
    why: `Every piece has the same number of squares and the same shape, so each is ${{ 2: 'a half', 3: 'a third', 4: 'a quarter' }[n]}.` };
}
function chapati(d, level) {
  const [round, pieces] = d.pick([[[6, 2], [8, 2], [8, 4]], [[8, 4], [6, 3]], [[6, 3], [12, 4], [12, 3]]][level]), name = { 2: 'halves', 3: 'thirds', 4: 'quarters' }[pieces];
  return { title: 'Cut the chapati', art: 'chapati', scene: 'kitchen', prompt: `Cut the chapati into ${WORDS[pieces]} equal ${name}.`, play: { kind: 'cut', round, pieces, look: 'chapati' },
    hints: ['How many small slices could you cut altogether?', `How many small slices go in each of the ${WORDS[pieces]} pieces?`, 'Is there the same space between every cut?'],
    why: `${round} small slices make ${WORDS[pieces]} pieces of ${round / pieces}.` };
}
function flag(d, level) {
  const [cols, rows, parts] = d.pick([
    [[4, 2, [['½', 4], ['¼', 2], ['¼', 2]]], [4, 3, [['½', 6], ['½', 6]]], [4, 4, [['½', 8], ['¼', 4], ['¼', 4]]]],
    [[4, 3, [['¼', 3], ['½', 6], ['¼', 3]]], [3, 4, [['⅓', 4], ['⅔', 8]]], [4, 4, [['¼', 4], ['¾', 12]]]],
    [[4, 3, [['¼', 3], ['⅓', 4]]], [4, 4, [['⅛', 2], ['½', 8]]], [4, 3, [['⅙', 2], ['½', 6], ['¼', 3]]]]][level]);
  const colours = d.some(['red', 'yellow', 'green', 'blue', 'purple', 'orange'], parts.length), rest = cols * rows > sum(parts.map(p => p[1]));
  return { title: 'Paint the flag', art: 'brush', scene: 'garden', prompt: `Paint ${listed(parts.map(([share], i) => `${share}${i ? '' : ' of the flag'} ${colours[i]}`))}.${rest ? ' Leave the rest white.' : ''}`,
    play: { kind: 'paint', mode: 'share', cols, rows, want: parts.map(([label, cells], i) => ({ colour: colours[i], cells, label })) },
    hints: ['How many squares are in the whole flag?', 'If you split the squares into equal groups, how many are in one group?', 'Which share is the biggest? Could you paint that first?'],
    why: `The flag has ${cols * rows} squares, so ${parts[0][0]} of it is ${parts[0][1]}.` };
}
function mirror(d, level) {
  const cols = level ? 8 : 6, colours = d.some(['purple', 'yellow', 'blue', 'green', 'red'], level === 2 ? 3 : 2);
  // Each row is a run of colour that touches the fold.
  const rows = range(4 + level, () => { const n = d.int(1, cols / 2), c = d.int(0, colours.length - 1), k = d.int(0, colours.length - 1); return '.'.repeat(cols / 2 - n) + range(n, i => i < n / 2 ? c : k).join(''); });
  if (colours.some((_, c) => !rows.some(row => row.includes(c))) || unique(rows).length < 3) return null;
  return { title: 'Mirror picture', art: 'butterfly', scene: 'garden', prompt: 'Paint the right half so both halves match like a mirror.', play: { kind: 'paint', mode: 'mirror', cols, colours, rows },
    hints: ['Where does a square go when you fold along the dotted line?', 'Which squares touch the fold, and what colour are they?', 'How many squares from the fold is each one?'],
    why: 'Fold it down the middle and the two halves fit exactly.' };
}
const shareChain = (d, level) => chain(d, level, shareFor, range(level === 2 ? 14 : 11, i => i + 2), 'Fraction dominoes');
function memory(d, level) {
  const pairs = d.some(range(11, i => i + 2), 4 + level).map(v => [shareFor(d, v, level), String(v)]);
  return { title: 'Memory cards', art: 'tile', scene: 'market', prompt: 'Flip two cards at a time. Match each question to its answer.', play: { kind: 'match', mode: 'flip', pairs },
    hints: ['What does the question ask you to share, and by how many?', 'Have you seen that answer on a card already?', 'Can you say where each card is before you flip?'],
    why: '½ means share by 2, and ¼ means share by 4.' };
}
function spotShares(d, level) {
  const bar = { shape: 'bar' }, f = (filled, parts, more) => ({ frac: [filled, parts], ...more });
  const [name, sign, right, wrong, fixed] = [
    ['one half', '½', [f(1, 2), f(1, 2, bar), f(2, 4, bar), f(2, 4), f(3, 6, bar)], [f(1, 2, { uneven: true }), f(1, 3, bar), f(1, 2, { ...bar, uneven: true }), f(1, 4), f(2, 5, bar)], [1, 2]],
    ['one quarter', '¼', [f(1, 4), f(1, 4, bar), f(2, 8, bar), f(2, 8)], [f(1, 3), f(1, 4, { ...bar, uneven: true }), f(1, 5, bar), f(1, 2), f(1, 3, bar)], [1, 4]],
    ['three quarters', '¾', [f(3, 4), f(3, 4, bar), f(6, 8, bar), f(6, 8)], [f(2, 3), f(3, 5, bar), f(1, 4), f(3, 4, { ...bar, uneven: true }), f(2, 3, bar)], [3, 4]]][level];
  const bad = d.int(2, 3), items = [...d.some(right, 6 - bad).map(show => ({ show })), ...d.some(wrong, bad).map(show => ({ show, fix: sign, fixShow: f(...fixed, show.shape ? { shape: show.shape } : {}) }))];
  return items.length < 6 ? null : { title: 'Odd ones out', art: 'cake-round', scene: 'kitchen', prompt: `${Word(bad)} pictures don’t show ${name}. Find them.`, play: { kind: 'spot', nope: 'That one is right. Count the parts again.', items: d.mix(items) },
    hints: ['How many parts are there, and are they the same size?', 'How many parts are shaded?', 'Could small parts be joined to make bigger ones?'],
    why: `${sign} needs equal parts. Different pictures can show the same share.` };
}
function rods(d, level) {
  const sizes = [{ 4: ['½', '#FF9636'], 2: ['¼', '#3B9CFF'] }, { 4: ['½', '#FF9636'], 2: ['¼', '#3B9CFF'], 6: ['¾', '#A45CFF'] }, { 3: ['½', '#FF9636'], 2: ['⅓', '#43C463'], 4: ['⅔', '#E8509A'], 1: ['⅙', '#FFC928'] }][level];
  const cols = level === 2 ? 6 : 8, widths = Object.keys(sizes).map(Number), used = [];
  for (let row = 0; row < 3; row++) {
    let left = cols;
    while (left) { const fitsIn = widths.filter(w => w <= left); if (!fitsIn.length) return null; const w = d.pick(fitsIn); used.push(w); left -= w; }
  }
  if (used.length > 9 || unique(used).length < 2) return null;
  const blocks = d.mix([...used, d.pick(widths)]).map(w => ({ w, h: 1, label: sizes[w][0], colour: sizes[w][1] }));
  return { title: 'Make a whole', art: 'ribbon', scene: 'workshop', prompt: 'Every row is one whole. Fill all three rows. One rod is spare.', play: { kind: 'pack', look: 'rods', cols, height: 3, done: 'Every row makes one whole!', blocks },
    hints: ['Which rod is the longest? What fits beside it?', level === 2 ? 'How many thirds make one whole?' : 'How many quarters are the same as one half?', 'Does every row reach the end?'],
    why: level === 2 ? 'Two halves, three thirds or six sixths all make one whole.' : 'Two halves or four quarters make one whole.' };
}
function jug(d, level) {
  const [top, name] = [[2, 'half'], [4, 'one quarter'], [4, 'three quarters']][level], full = d.pick([[8, 10, 12, 14], [12, 16, 20], [8, 12]][level]), target = full / top * (level === 2 ? 3 : 1), start = d.int(1, Math.min(3, target - 2));
  return { title: 'Fill the jug', art: 'jug', scene: 'kitchen', prompt: `The jug holds ${full} cups and has ${start} in it. Fill it exactly ${name} full.`,
    play: { kind: 'collect', container: 'jug', containerLabel: 'Jug', level: full, start, target, unit: 'cups', blind: true, confirm: true, nope: 'Look at the lines. Is the water in the right place?', items: [{ obj: 'cup', count: target - start + 2 }] },
    hints: [`If you share ${full} cups into ${WORDS[top]} equal parts, how many are in one part?`, `Where on the jug is ${name} of the way up?`, 'Some cups are in already. How many more do you need?'],
    why: `The line for ${name} is at ${target} cups. You poured in ${target - start}.` };
}
function shareMachine(d, level) {
  const [parts, spare, name, of] = [[['÷2'], ['−4', '+1', '−2'], 'half', n => n / 2], [['÷2', '÷2'], ['−6', '+1', '−3'], 'quarter', n => n / 4], [['÷2', '÷2', '×3'], ['−3', '×2'], 'three quarters', n => n / 4 * 3]][level];
  const pairs = d.some(range(6, i => (i + 1) * 4), 3).sort((a, b) => a - b).map(n => [n, of(n)]);
  return { title: 'Fraction machine', art: 'machine', scene: 'workshop', prompt: `Find ${level ? WORDS[parts.length] + ' parts that turn' : 'the part that turns'} every number into ${level === 2 ? 'three quarters of it' : `its ${name}`}.`, play: { kind: 'machine', pairs, slots: parts.length, cards: d.mix([...parts, ...spare]), many: true },
    hints: ['What happens to the first number?', 'Does the same part work for the other numbers too?', level ? 'What do you get if you halve a half?' : 'Which part shares a number into two?'],
    why: level === 2 ? 'Halve it, halve it again, then take three of those quarters.' : level ? 'Half of a half is a quarter.' : 'Dividing by 2 gives one half.' };
}

/* ---------- mystery numbers ---------- */
function weigh(d, level) {
  const weights = level === 2 ? [1, 3, 9] : [1, 2, 5, 10], unknown = (obj, name, mark) => ({ obj, name, ...(mark ? { mark } : {}), is: d.pick(level === 2 ? [2, 5, 6, 7, 8, 11] : [3, 4, 6, 7, 8, 9, 11, 12]) });
  const unknowns = level === 1 ? [unknown('box', 'box x', 'x'), unknown('crate', 'crate y', 'y')] : [level ? unknown('box', 'box x', 'x') : d.pick([unknown('melon', 'melon'), unknown('pineapple', 'pineapple'), unknown('star', 'star')])];
  if (level === 1 && unknowns[0].is === unknowns[1].is) return null;
  return { title: 'Weigh it', art: level ? 'box' : unknowns[0].obj, scene: 'market', prompt: level === 1 ? 'Weigh both boxes. Weights can go on either pan.' : level ? 'Weigh box x. Weights can go on either pan.' : `Balance the ${unknowns[0].name} with weights. Then say how heavy it is.`,
    play: { kind: 'weigh', unknowns, weights, max: 15, unit: 'kg' }, hints: ['Which weight is a little too light?', level ? 'If a weight is too heavy, what could help the other side?' : 'What could you add to make it level?', 'When it is level, what does each side add up to?'],
    why: `When the pans are level, both sides weigh the same: ${unknowns.map(u => `${u.mark ?? u.name} = ${u.is}`).join(', ')}.` };
}
function fruitSums(d, level) {
  const dials = d.some(['mango', 'orange', 'melon', 'apple', 'lemon'], level === 2 ? 3 : 2).map(obj => ({ obj, max: 10 })), v = dials.map(() => d.int(1, 9));
  const sums = [[[2, 0], [1, 1]], d.pick([[[2, 1], [1, 1]], [[1, 2], [1, 1]]]), d.pick([[[1, 1, 0], [0, 1, 1], [1, 0, 1]], [[1, 1, 0], [2, 0, 1], [0, 1, 1]]])][level];
  if (unique(v).length < v.length) return null;
  return { title: 'Fruit sums', art: dials[0].obj, scene: 'market', prompt: `Each fruit hides a number. Set the dials so ${level === 2 ? 'every sum is' : 'both sums are'} true.`, play: { kind: 'dials', dials, clues: sums.map(add => ({ add, equals: sum(add.map((n, i) => n * v[i])) })) },
    hints: [level ? 'What is different between the first two sums?' : 'Which sum has only one kind of fruit?', level ? 'What does that difference tell you about one fruit?' : 'What number and itself make that total?', 'Put your numbers into the other sum. Is it true?'],
    why: 'One sum helps you with the next, until every fruit has its number.' };
}
function rule(d, level) {
  const k = d.int(1, 5), n = d.pick(level === 2 ? [2, 3, 4] : [2, 3]), times = `×${n}`, plus = `+${k}`, minus = `−${k}`;
  const parts = level === 0 ? [d.pick([times, plus])] : level === 1 ? [times, plus] : d.pick([[times, minus], [plus, times]]);
  const pairs = d.some(range(8, i => i + 2), 3).sort((a, b) => a - b).map(x => [x, parts.reduce((v, op) => apply(op, v), x)]);
  if (pairs.some(p => p[1] < 1)) return null;
  // One spare part works for the first pair only.
  const spare = unique([`+${Math.max(1, pairs[0][1] - pairs[0][0])}`, `×${n + 1}`, `+${k + 2}`, plus, times].filter(op => !parts.includes(op)));
  return { title: 'Find the rule', art: 'machine', scene: 'workshop', prompt: `Find ${level ? 'two parts that work' : 'the part that works'} for every pair of numbers.`, play: { kind: 'machine', pairs, slots: parts.length, cards: d.mix([...parts, ...spare.slice(0, 3)]) },
    hints: ['How does the first number change? Is it the same for the next one?', 'Do the numbers out grow faster than the numbers in?', 'Does your rule work for the last pair as well?'],
    why: `The rule is ${listed(parts).replace(' and ', ' then ')}, and it works every time.` };
}
let magic;
function triangle(d, level) {
  // Every way to set 1 to 6 round a triangle with equal sides.
  const lay = (left, done) => left.length ? left.flatMap(n => lay(left.filter(x => x !== n), [...done, n])) : done[0] + done[1] + done[3] === done[0] + done[2] + done[5] && done[0] + done[1] + done[3] === done[3] + done[4] + done[5] ? [done] : [];
  magic ??= lay([1, 2, 3, 4, 5, 6], []);
  const answer = d.pick(magic), total = answer[0] + answer[1] + answer[3], show = d.some([0, 1, 2, 3, 4, 5], [3, 2, 1][level]);
  return { title: 'Magic triangle', art: 'star', scene: 'vault', prompt: `Make every side of the triangle add up to ${total}.`,
    play: { kind: 'grid', look: 'triangle', total, given: Object.fromEntries(show.map(i => [i, answer[i]])), tiles: answer.filter((_, i) => !show.includes(i)).sort(), many: true },
    hints: ['Which side already has the most numbers?', 'How much is missing on that side?', 'A corner counts for two sides. Does it suit both?'],
    why: `All three sides make ${total}, and each corner is used twice.` };
}
function mobile(d, level) {
  const k = d.int(2, level ? 4 : 6), tree = level ? [[2 * k, [k, k]], [2 * k, 2 * k]] : [2 * k, [k, k]], leaves = tree.flat(3), hide = d.some(range(leaves.length), [2, 3, 4][level]);
  let at = 0;
  const strip = node => Array.isArray(node) ? node.map(strip) : hide.includes(at++) ? null : node;
  const tiles = hide.map(i => leaves[i]), shape = strip(tree);
  return { title: 'Hanging mobile', art: 'scale-stand', scene: 'workshop', prompt: 'Hang the numbers so that every arm is level.', play: { kind: 'grid', look: 'mobile', mobile: shape, tiles: d.mix([...tiles, ...d.some([k + 1, 2 * k - 1, 2 * k + 1].filter(n => !tiles.includes(n)), 2)]) },
    hints: ['Which arm already has one number on it?', 'What must hang on the other end to keep it level?', 'How heavy is the small arm altogether?'],
    why: 'An arm is level when both ends carry the same weight.' };
}
function whoIsX(d, level) {
  const x = d.int(3, 12), a = d.int(2, 9), far = d.int(1, 3), n = level === 2 ? 3 : 2;
  const pool = [
    { text: `x + ${a} is bigger than ${x + a - far}.`, do: [`+${a}`], more: x + a - far }, { text: `${n} × x is smaller than ${n * (x + far)}.`, do: [`×${n}`], less: n * (x + far) },
    { text: `x − 1 is an ${x % 2 ? 'even' : 'odd'} number.`, do: ['−1'], [x % 2 ? 'even' : 'odd']: true }, ...(x % 3 === 0 ? [{ text: 'x is in the 3 times table.', multiple: 3 }] : []),
    ...(level === 2 ? [{ text: `2 × x + ${a} is bigger than ${2 * (x - far) + a}.`, do: ['×2', `+${a}`], more: 2 * (x - far) + a }] : [])];
  const clues = d.some(pool, level ? 3 : 2), suspects = lineUp(d, x, clues, range(16, i => i + 1), level ? 8 : 6);
  return suspects && { title: 'Who is x?', art: 'magnifier', scene: 'vault', prompt: 'Read each clue about x. Tap every number that can’t be x.', play: { kind: 'suspects', suspects, clues },
    hints: ['Put one number in place of x. Is the clue true?', 'Which number would make both sides the same? Can x be that one?', 'Which clue have you not used on the numbers that are left?'],
    why: `Only ${x} makes every clue true.` };
}

export const PUZZLE_BOOKS = {
  'place-value-builder': { title: 'Place value builder', scene: 'market', makers: { basket, forgeMake, cross, detective, paintPlaces, spotLabels, dotsInOrder, digitCards, between, safe } },
  'number-line-hopper': { title: 'Number line hopper', scene: 'river', makers: { frog, machineBuild, machineBack, dotsInSteps, chain: (d, level) => chain(d, level), pairUp, pyramid, forgeTake, change, stones, stepTrail } },
  'fraction-builder': { title: 'Fraction builder', scene: 'kitchen', makers: { share, cakeCut, chapati, flag, mirror, shareChain, memory, spotShares, rods, jug, shareMachine } },
  'mystery-number-lab': { title: 'Mystery number lab', scene: 'workshop', makers: { weigh, fruitSums, rule, machineBack, triangle, pyramid, mobile, whoIsX, safe } },
};

/** Solvable, not solved already, and with one answer where the game promises one. */
function sound(play) {
  let good = true;
  GAMES[play.kind]?.rules.validate(play, ok => { good &&= Boolean(ok); });
  return good && !check(play, initial(play)).solved && check(play, solution(play)).solved;
}
/** One page from one maker, or null when this maker has nothing for the level. */
export function makePage(make, level, seed) {
  const d = dice(seed);
  for (let i = 0; i < 120; i++) {
    const page = make(d, level);
    if (page && sound(page.play)) return page;
  }
  return null;
}
/** Book `number` at a level: six pages of six different games, in the shape of a lesson. */
export function puzzleBook(id, level = 0, number = 1) {
  const { title, scene, makers } = PUZZLE_BOOKS[id], d = dice(`${id} ${level} ${number}`), pages = [];
  for (const name of d.mix(Object.keys(makers))) {
    if (pages.length === PAGES) break;
    const page = makePage(makers[name], level, `${id} ${level} ${number} ${name}`);
    if (page) pages.push({ id: `${id}-${level}-${number}-${pages.length + 1}`, ...page });
  }
  return { id, title, subject: 'math', kind: 'micro', book: { scene, pages } };
}
