import { levelsFor, topicById } from './curriculum.mjs?v=85';
import { byId, starters } from './lessons/index.mjs';
import { MOTION_SKILLS } from './physics-motion.mjs?v=106';
import { obj } from './objects.mjs?v=107';

export const CART_ID = 'cart-workshop';
const game = (id, title) => ({ type: 'game', id, title });
const sandbox = (id, title) => ({ type: 'sandbox', id, title });
const puzzles = (id, title) => ({ type: 'puzzles', id, title });
const playground = (id, title) => ({ type: 'playground', id, title });
export const PLAYGROUNDS = new Set(['number-balance']);
const cart = game(CART_ID, 'Cart Workshop');
const relay = game('trail-desert', 'Desert canyon relay');

// winter-spring is a thaw scene, so a fifth band carries winter back into spring before the cycle repeats.
const parkSeasons = ['spring', 'summer', 'autumn', 'winter', 'winter-spring'];
const parkSeams = new Set(['spring-summer', 'summer-autumn', 'autumn-winter', 'winter-winter-spring', 'winter-spring-spring']);

const routes = {
  physics: {
    topics: [
      { id: 'speed-and-velocity', name: 'Motion', subtitle: 'Speed, distance and time', introSubtitle: 'Motion: speed, distance and time',
        groups: MOTION_SKILLS.map(skill => ({ lessons: skill.lessons,
          activities: skill.id === 'average-speed' ? [cart, relay] : [] })) },
      { id: 'simple-circuits', subtitle: 'Circuit symbols and components', sandbox: sandbox('circuit-workshop', 'Circuit workshop') },
      { id: 'conservation-of-energy', subtitle: 'Energy stores and transfers', activities: [game('trail-mountains', 'Rocky Mountains gravity swing')], sandbox: sandbox('energy-workshop', 'Energy workshop') },
      { id: 'momentum', subtitle: 'Momentum in collisions', sandbox: sandbox('momentum-lab', 'Momentum lab') },
    ],
  },
  math: {
    // Cambridge Primary Stage 3 (Year 3) first. Each topic is a chapter of short lessons that ends in a playground.
    topics: [
      { id: 'place-value', level: 'beginner', subtitle: 'Hundreds, tens and ones',
        lessons: ['math-place-value-hundreds', 'math-place-value-compare'], sandbox: puzzles('place-value-builder', 'Place value builder') },
      { id: 'add-and-subtract', level: 'beginner', subtitle: 'Jumping on the number line',
        lessons: ['math-add-tens', 'math-subtract-count-back'], sandbox: puzzles('number-line-hopper', 'Number line hopper') },
      { id: 'equal-groups', level: 'beginner', subtitle: 'Groups, times and =',
        lessons: ['math-equal-groups', 'math-balance-equals'], activities: [game('trail-rice', 'Rice Fields crossing')],
        sandbox: playground('number-balance', 'Number Balance') },
      { id: 'halves-and-quarters', level: 'beginner', subtitle: 'Fair shares',
        lessons: ['math-halves', 'math-quarters'], sandbox: puzzles('fraction-builder', 'Fraction builder') },
      { id: 'missing-numbers', level: 'advanced', subtitle: 'Find the mystery number',
        lessons: ['math-mystery-crate'], sandbox: puzzles('mystery-number-lab', 'Mystery number lab') },
    ],
  },
  chemistry: {
    topics: [
      { id: 'physical-and-chemical-change', starter: true, activities: [game('trail-city', 'City trail')] },
      { id: 'the-periodic-table', subtitle: 'Groups and periods', sandbox: sandbox('elements-workshop', 'Elements workshop') },
      { id: 'acids-and-bases', subtitle: 'Neutralisation', sandbox: sandbox('reaction-workshop', 'Reaction workshop') },
      { id: 'rates-of-reaction', subtitle: 'Interpreting rate graphs', sandbox: sandbox('rates-lab', 'Rates lab') },
    ],
  },
  biology: {
    topics: [
      { id: 'photosynthesis', starter: true, activities: [game('trail-rainforest', 'Rainforest trail')], sandbox: sandbox('biology-lab', 'Biology Lab') },
      { id: 'cell-structure', subtitle: 'Plant and animal cells', sandbox: sandbox('cell-workshop', 'Cell workshop') },
      { id: 'digestion', subtitle: 'Enzymes and absorption', sandbox: sandbox('digestion-lab', 'Digestion lab') },
      { id: 'dna-and-inheritance', subtitle: 'Genetic crosses and pedigrees', sandbox: sandbox('inheritance-lab', 'Inheritance lab') },
    ],
  },
  english: {
    topics: [
      { id: 'paragraph-structure', name: 'Paragraphs and opening sentences', starter: true, activities: [game('trail-wheat', 'Wheat Fields trail')] },
      { id: 'making-inferences', subtitle: 'Reading for clues', sandbox: sandbox('clue-workshop', 'Clue workshop') },
      { id: 'persuasive-writing', subtitle: 'Supporting a viewpoint', sandbox: sandbox('editor-workshop', 'Editor’s workshop') },
      { id: 'analysing-an-authors-choices', subtitle: 'Language and its effects', sandbox: sandbox('writer-workshop', 'Writer’s workshop') },
    ],
  },
};

export function roadmapBands(subject) {
  const { topics } = routes[subject.id];
  const levels = levelsFor(subject);
  return topics.map((topic, index) => {
    const name = topic.name ?? topicById(subject, topic.id).name;
    const starter = starters[subject.id];
    const subtitle = topic.subtitle ?? starter.title;
    const intro = topic.lessons ? null : byId.get(`${subject.id}-${topic.id}-intro`);
    // Skip any lesson the index doesn't know, so a stale cached index can't take the whole map down.
    const groups = topic.lessons ? [{ lessons: topic.lessons.map(id => byId.get(id)).filter(Boolean) }]
      : topic.groups ?? (topic.starter ? [{ lessons: [starter] }] : []);
    let ordinal = intro ? 0 : 1;
    function lesson(content) {
      return { type: 'lesson', id: content.id, title: content.title, content,
        number: `${index + 1}.${String(ordinal++).padStart(2, '0')}` };
    }
    const nodes = intro ? [lesson(intro)] : [];
    if (intro) nodes[0].subtitle = topic.introSubtitle ?? subtitle;
    for (const group of groups) {
      nodes.push(...group.lessons.map(lesson), ...(group.activities ?? []));
    }
    nodes.push(...(topic.activities ?? []), topic.sandbox ?? sandbox(topic.id + '-sandbox', name + ' Sandbox'));
    if (index === topics.length - 1) nodes.push({ type: 'end', id: subject.id + '-end', title: 'More topics coming up!' });
    const level = levels.find(item => item.id === topic.level) ?? levels[Math.min(index, levels.length - 1)];
    return { id: topic.id, level, name, subtitle, scene: parkSeasons[index % parkSeasons.length], nodes };
  });
}

export function currentLesson(bands, results, startId) {
  const lessons = bands.flatMap(band => band.nodes.filter(item => item.type === 'lesson'));
  const start = Math.max(0, lessons.findIndex(item => item.id === startId));
  return [...lessons.slice(start), ...lessons.slice(0, start)].find(item => !results[item.id]);
}

// Two overlapping ticks, like a read message: this one is done.
const TICKS = '<svg class="map-ticks" viewBox="0 0 18 11" aria-hidden="true"><path d="M1 6l3 3.2L10.5 1.5"/><path d="M7.2 8.6l.8.6L15.5 1.5"/></svg>';

function chapterLevel(label) {
  return `<span class="chapter-level"><i></i><span>${label}</span><i></i></span>`;
}

// Every stop shows a picture, so a stop can be found without reading: a lesson its first puzzle, the rest what they are.
const SUBJECT_ART = { math: 'coin', physics: 'cart', chemistry: 'beaker', biology: 'leaf', english: 'book' };
const STOP_ART = { puzzles: 'chest', game: 'parachute', playground: 'scale', sandbox: 'gear' };
function stopArt(item, subjectId) {
  if (item.id === CART_ID) return 'cart';
  if (item.type !== 'lesson') return STOP_ART[item.type] ?? 'star';
  const { content } = item;
  return content.book?.pages?.[0]?.art ?? content.play?.obj ?? content.play?.items?.find(entry => entry.obj)?.obj
    ?? content.play?.pieces?.find(entry => entry.obj)?.obj ?? SUBJECT_ART[subjectId] ?? 'star';
}

function nodeMarkup(item, side, state, current, subjectName, subjectId) {
  if (item.type === 'end') {
    return `<li class="map-stop map-end"><button type="button" class="map-band-heading map-end-marker"
        data-node-state="end" data-map-node="${item.id}">
      ${chapterLevel(subjectName)}<span class="chapter-title">${item.title}</span></button></li>`;
  }
  const done = item.type === 'lesson' ? state.lessonResults[item.id] : state.gameResults[item.id] === 'completed';
  const active = item.id === current?.id;
  const status = active ? 'Current lesson' : done ? 'Completed' : 'Upcoming';
  const solved = state.puzzles?.[item.id]?.solved;
  const detail = { lesson: status, puzzles: 'Puzzle book' + (solved ? ` · ${solved} solved` : ''), game: done ? 'Game · Completed' : 'Game', sandbox: 'Sandbox · Coming soon', playground: done ? 'Playground · Played' : 'Playground' }[item.type];
  const label = [item.number, item.title, detail].filter(Boolean).join(' · ');
  const shown = done && !active ? TICKS + detail : detail;
  return `<li class="map-stop" data-side="${side}"><button type="button" class="map-node" data-node-state="${active ? 'current' : done ? 'completed' : item.type}"
      data-map-node="${item.id}" aria-label="${label}" ${active ? 'aria-current="step"' : ''}>
    <span class="map-node-icon" aria-hidden="true">${active ? '<span class="map-bob"><i class="map-glow"></i><i class="map-ring"></i>' : ''}<span class="map-stone">${obj(stopArt(item, subjectId))}</span>${
      done && !active ? `<span class="map-badge">${obj('star')}</span>` : item.type === 'sandbox' ? '<span class="map-badge soon">Soon</span>' : ''}${active ? '<em class="map-play">Play ▶</em></span>' : ''}</span>
    <span class="map-node-text"><b>${item.title}</b>${item.subtitle ? `<small>${item.subtitle}</small>` : ''}
      <small class="map-status">${shown}</small></span></button></li>`;
}

export function mapMarkup(subject, bands, state, current) {
  let stop = 0, placed = false;
  const placement = state.plans[subject.id];
  return `<div class="roadmap" role="region" aria-label="${subject.name} roadmap">
    <svg class="roadmap-route" aria-hidden="true"></svg>
    ${bands.map((band, index) => {
      const suggested = !placed && placement?.levels[placement.topicId] === band.level.id;
      if (suggested) placed = true;
      const next = bands[index + 1];
      const seam = next && parkSeams.has(band.scene + '-' + next.scene) ? ";--seam:url('../assets/parks/" + band.scene + '-' + next.scene + ".webp')" : '';
      return `<section class="map-band" style="--scene:url('../assets/parks/${band.scene}.webp')${seam}" aria-label="Topic ${index + 1} · ${band.name}" ${suggested ? 'data-placement' : ''}>
        <header class="map-band-heading">${chapterLevel(band.level.name)}
        <h3 class="chapter-title">${band.name}</h3><p><span>Topic ${index + 1} · ${band.subtitle}</span>${suggested ? '<span class="placement-chip">Your level</span>' : ''}</p></header>
        <ol class="map-nodes">${band.nodes.map(item => nodeMarkup(item, stop++ % 2 ? 'right' : 'left', state, current, subject.name, subject.id)).join('')}</ol></section>`;
    }).join('')}</div>`;
}

export function drawRoadmap(root) {
  const svg = root.querySelector('.roadmap-route');
  const anchors = [...root.querySelectorAll('.map-node-icon,.map-end-marker')];
  const current = root.querySelector('[aria-current="step"] .map-node-icon');
  const reached = current ? anchors.indexOf(current) : anchors.length - 2;
  function paint() {
    const base = svg.getBoundingClientRect();
    const points = anchors.map(anchor => {
      const rect = anchor.getBoundingClientRect();
      const y = anchor.matches('.map-end-marker') ? rect.top - 12 : rect.top + rect.height / 2;
      return { x: rect.left + rect.width / 2 - base.left, y: y - base.top };
    });
    svg.innerHTML = points.slice(1).map((b, i) => {
      const a = points[i];
      // Wide, short hops (dense bands like Physics Motion) need longer handles or they read as a zigzag.
      // Capped below the vertical gap so the curve never doubles back.
      const dy = b.y - a.y;
      const h = Math.min(dy * 0.95, Math.max(dy * 0.5, Math.abs(b.x - a.x) * 0.4));
      return `<path class="${i < reached ? 'reached' : ''}" d="M${a.x} ${a.y} C${a.x} ${a.y + h},${b.x} ${b.y - h},${b.x} ${b.y}"/>`;
    }).join('');
  }
  paint();
  if (typeof ResizeObserver === 'undefined') {
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
  }
  const observer = new ResizeObserver(paint);
  root.querySelectorAll('.map-band,.map-stop,.map-band-heading').forEach(el => observer.observe(el));
  return () => observer.disconnect();
}

export function centerCurrentLesson(scrollport) {
  const target = scrollport.querySelector('[aria-current="step"]') ?? scrollport.querySelector('[data-node-state="end"]');
  if (!target) return;
  const rect = target.getBoundingClientRect();
  scrollport.scrollTop += rect.top + rect.height / 2 - scrollport.getBoundingClientRect().top - scrollport.clientHeight / 2;
}
