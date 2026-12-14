// A picture for every answer option, worked out from its words, so choices read as illustrated cards.
// Maths options are drawn as what they mean (fruit, base-ten blocks, chapati fractions, groups).
// Other options get the everyday object their words point to. The picture never depends on which option is right.
import { obj } from './objects.mjs?v=105';
import { renderVisual } from './visuals.mjs?v=105';

// Checked in order; the first rule whose pattern matches the option wins.
const WORDS = [
  [/^yes\b|\btrue\b|correct/i, 'tick'], [/^no\b|\bfalse\b|neither|none\b|never/i, 'cross'],
  [/membrane|cytoplasm/i, 'vacuole'],
  [/battery|\bcells?\b(?! wall)|potential difference|volt/i, 'battery'], [/bulb|lamp/i, 'bulb'], [/switch/i, 'switch'],
  [/current|wire|circuit|series|parallel|resist|charge|amp/i, 'wire'],
  [/oxygen|\bo₂/i, 'o2'], [/carbon dioxide|co₂/i, 'co2'], [/chlorophyll|chloroplast/i, 'chloroplast'],
  [/glucose|sugar|starch|sweet/i, 'glucose'], [/water|vapour|steam|liquid|dissolv|solution/i, 'water'],
  [/\blight\b|sunlight|sun\b|day\b|daylight/i, 'sun'], [/leaf|leaves|plant|photosynth|tree|root/i, 'leaf'],
  [/cell wall|\bwall\b/i, 'wall'], [/nucleus|dna|gene|allele|chromosome|inherit|dominant|recessive|trait/i, 'nucleus'],
  [/vacuole/i, 'vacuole'], [/mitochondri|respir/i, 'mitochondrion'], [/membrane|cytoplasm|cell\b/i, 'vacuole'],
  [/enzyme|stomach|digest|protease|amylase|lipase/i, 'stomach'], [/intestine|absor|blood|villi/i, 'intestine'], [/mouth|teeth|chew/i, 'mouth'],
  [/acid|lemon|vinegar|sour/i, 'lemon'], [/alkali|base\b|soap|neutral/i, 'soap'], [/\bph\b|indicator/i, 'drop'],
  [/ice|melt|freez|solid/i, 'ice'], [/burn|flame|fire|heat|thermal|warm|hot\b|temperature|energy|j\b|joule|kinetic|fuel/i, 'flame'],
  [/rust|iron|metal|silver|tarnish|copper|element|atom|group|period|row|column|sodium|potassium|lithium|noble|halogen/i, 'beaker'],
  [/react|rate|product|reactant|yield|mixture|compound|substance|gas|density|catalyst|concentrat|collision/i, 'beaker'],
  [/egg|bak|cook|toast/i, 'egg'],
  [/graph|gradient|slope|segment|curve|axis|lines? on/i, 'graph'],
  [/kg m\/s|momentum|impulse/i, 'cart'],
  [/km\/h|m\/s|speed|velocity|fast|slow|faster|slower/i, 'bike'],
  [/momentum|impulse|kg|mass|trolley|cart|push|force|brak|grip|tyre|friction|stop/i, 'cart'],
  [/ball|collision|bounce/i, 'ball'], [/runner|walk|run\b|jog/i, 'runner'],
  [/second|minute|hour|time|s\b|h\b|clock|wait/i, 'clock'],
  [/distance|metre|km\b|m\b|length|far|track|bridge|surface|measure/i, 'ruler'],
  [/fair|same|equal|balance|both|control|compare|variable/i, 'scale'],
  [/clue|infer|evidence|suggest|detail|survey|fact|check|reply|replies|data|test/i, 'magnifier'],
  [/said|says|voice|speak|shout|whisper|argu|persuad|claim|opinion|reader|audience|council|vote/i, 'speech'],
  [/word|verb|adjective|noun|imagery|sentence|paragraph|write|writer|author|text|story|language|choice|list|opening/i, 'pencil'],
  [/book|read|chapter|poem|title/i, 'book'],
  [/people|pupil|child|class|friend|he|she|they|team|market/i, 'people'],
  [/fruit|mango/i, 'mango'], [/orange/i, 'orange'],
];
// Every rule matches at the start of a word, so 'amp' never fires inside 'sample' or 'ice' inside 'price'.
for (const rule of WORDS) rule[0] = new RegExp(`\\b(?:${rule[0].source})`, 'i');
// Options whose words point at nothing drawable get a bright lettered badge, never a misleading object.
const BADGES = ['#FF7A5C', '#3BB4FF', '#FFC928', '#6AF4BF', '#C77DFF'];
const badge = index => `<span class="oa oa-badge" aria-hidden="true"><i style="--c:${BADGES[index % BADGES.length]}">${'ABCDE'[index % 5]}</i></span>`;

const FRACTIONS = { '½': [2, 1], '¼': [4, 1], '¾': [4, 3], '⅓': [3, 1], '⅔': [3, 2] };
const fruitRow = (n, name = 'mango') => `<span class="oa-fruit" style="--n:${Math.min(n, 5)}">${obj(name).repeat(n)}</span>`;

/** Maths options drawn as their meaning, or null when the words aren't a quantity we can draw. */
function mathArt(text) {
  const t = text.trim();
  if (FRACTIONS[t]) return renderVisual({ kind: 'fraction', parts: FRACTIONS[t][0], filled: FRACTIONS[t][1], shape: 'circle' });
  if (/^all of it$/i.test(t)) return renderVisual({ kind: 'fraction', parts: 1, filled: 1, shape: 'circle' });
  const place = /^(?:(\d+) hundreds?)?(?:,? ?(?:and )?(\d+) tens?)?(?:,? ?(?:and )?(\d+) ones?)?$/i.exec(t);
  if (place && (place[1] || place[2] || place[3])) {
    const [h, te, o] = [place[1], place[2], place[3]].map(v => Number(v ?? 0));
    if (h > 9) return `<span class="oa-many">${obj('crate')}<b>× ${h}</b></span>`;
    return renderVisual({ kind: 'blocks', hundreds: h, tens: te, ones: o });
  }
  if (/^\d+$/.test(t)) {
    const n = Number(t);
    if (n >= 1 && n <= 10) return fruitRow(n);
    if (n > 10 && n < 1000) return renderVisual({ kind: 'blocks', hundreds: Math.floor(n / 100), tens: Math.floor(n / 10) % 10, ones: n % 10 });
  }
  const sum = /^(\d) \+ (\d)$/.exec(t);
  if (sum) return `<span class="oa-sum">${fruitRow(+sum[1], 'mango')}<b>+</b>${fruitRow(+sum[2], 'orange')}</span>`;
  const sums = /^(\d)(?: \+ \1)+$/.exec(t);
  if (sums) return `<span class="oa-sum">${t.split(' + ').map(() => fruitRow(+sums[1], 'orange')).join('<b>+</b>')}</span>`;
  const times = /^(\d) × (\d)$/.exec(t);
  if (times) return renderVisual({ kind: 'groups', groups: +times[1], each: +times[2] });
  return null;
}

const pick = (text, subject) => (subject === 'math' && /=/.test(text)) ? 'scale' : WORDS.find(([pattern]) => pattern.test(text))?.[1];
const wrap = (inner, cls = 'oa') => `<span class="${cls}" aria-hidden="true">${inner}</span>`;

/**
 * Pictures for one question's options, in order. Maths quantities are drawn as what they mean.
 * Words get their object only when every option gets a different one; otherwise the whole set
 * uses lettered badges, so a row never shows four identical bikes or singles out one option.
 */
export function optionsArt(options, subject) {
  const texts = options.map(String);
  const drawn = texts.map(text => subject === 'math' ? mathArt(text) : null);
  const amounts = texts.map(amount);
  if (subject !== 'math' && amounts.every(Boolean)) return gauges(amounts);
  const names = texts.map((text, i) => drawn[i] ? null : pick(text, subject));
  const loose = names.filter((name, i) => !drawn[i]);
  // All or nothing: if one option had a picture and another didn't, the picture would hint at the answer.
  const useObjects = loose.every(Boolean) && new Set(loose).size === loose.length;
  return texts.map((text, i) => drawn[i] ? wrap(drawn[i], 'oa oa-math')
    : useObjects ? wrap(obj(names[i])) : badge(i));
}

// '24 m/s', '−8 kg m/s', '70 J', '3.6 km/h': a number with an optional unit.
function amount(text) {
  const m = /^([+−-]?)\s*([\d,]+(?:\.\d+)?)\s*(.*)$/.exec(text.trim());
  if (!m || m[3].length > 12) return null;
  return { value: Number(m[2].replace(/,/g, '')) * (m[1] && m[1] !== '+' ? -1 : 1), unit: m[3] };
}
const UNIT_ICON = [[/m\/s|km\/h/, 'bike'], [/kg/, 'cart'], [/j\b/i, 'flame'], [/cm³|g\b/, 'beaker'], [/^s$|min|h$/, 'clock'], [/m$|km|cm/, 'ruler']];
/** Numbers become dials: the needle shows each value against the biggest one offered. */
function gauges(amounts) {
  const top = Math.max(...amounts.map(a => Math.abs(a.value)), 1);
  return amounts.map(({ value, unit }, i) => {
    const turn = -90 + 180 * Math.abs(value) / top;
    const icon = UNIT_ICON.find(([re]) => re.test(unit))?.[1];
    const tint = BADGES[i % BADGES.length];
    return `<span class="oa oa-gauge" aria-hidden="true"><svg viewBox="0 0 100 60">
      <path d="M10 54a40 40 0 0 1 80 0" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>
      <path d="M10 54a40 40 0 0 1 80 0" fill="none" stroke="${tint}" stroke-width="12" stroke-linecap="round" pathLength="100" stroke-dasharray="${(100 * Math.abs(value) / top).toFixed(1)} 100"/>
      <path d="M10 54a40 40 0 0 1 80 0" fill="none" stroke="#173042" stroke-width="2.5" stroke-linecap="round" transform="translate(0 6)" opacity=".25"/>
      <g transform="rotate(${turn.toFixed(1)} 50 54)"><path d="M50 54V20" stroke="#173042" stroke-width="4" stroke-linecap="round"/></g>
      <circle cx="50" cy="54" r="6" fill="#173042"/>${value < 0 ? '<path d="M30 30l-8 6 8 6" fill="none" stroke="#173042" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' : ''}
    </svg>${icon ? obj(icon) : ''}</span>`;
  });
}

/** Illustrated answer buttons' inner HTML: the picture, then the words. */
export const optionsHTML = (options, esc, subject) => optionsArt(options, subject)
  .map((art, i) => `${art}<span class="oa-text">${esc(options[i])}</span>`);
export { WORDS as OPTION_WORDS };
