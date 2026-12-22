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
      ${chapterLevel(subjectName)}<span class="sign-text"><span class="chapter-title">${item.title}</span></span></button></li>`;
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
      return `<section class="map-band" data-scene="${band.scene}" style="--scene:url('../assets/parks/${band.scene}.webp')${seam}" aria-label="Topic ${index + 1} · ${band.name}" ${suggested ? 'data-placement' : ''}>
        <header class="map-band-heading">${chapterLevel(band.level.name)}
        <div class="sign-text"><h3 class="chapter-title">${band.name}</h3><p><span>Topic ${index + 1} · ${band.subtitle}</span>${suggested ? '<span class="placement-chip">Your level</span>' : ''}</p></div></header>
        <ol class="map-nodes">${band.nodes.map(item => nodeMarkup(item, stop++ % 2 ? 'right' : 'left', state, current, subject.name, subject.id)).join('')}</ol></section>`;
    }).join('')}</div>`;
}

// The road painted in each park picture, traced as fractions of the picture (724 × 2172), top to bottom.
// Spring, summer and autumn share one layout; where a road hides under trees the trace crosses the grass.
const GREEN = [[.757,0],[.732,.028],[.753,.051],[.829,.069],[.939,.09],[.985,.112],[.97,.15],[.92,.175],[.829,.198],[.732,.216],[.698,.239],[.718,.267],[.773,.29],[.808,.308],[.794,.327],[.732,.341],[.622,.357],[.483,.368],[.345,.382],[.221,.4],[.11,.424],[.041,.451],[.028,.479],[.041,.5],[.055,.509],[.166,.532],[.276,.555],[.331,.581],[.304,.61],[.207,.629],[.124,.66],[.07,.71],[.045,.77],[.055,.854],[.138,.868],[.276,.887],[.414,.901],[.58,.914],[.718,.928],[.829,.942],[.939,.965],[1,.983]];
const WINTER = [[.718,0],[.69,.028],[.718,.051],[.829,.069],[.925,.087],[.981,.11],[.981,.138],[.912,.166],[.815,.189],[.718,.207],[.677,.23],[.704,.258],[.773,.281],[.794,.304],[.76,.322],[.649,.345],[.511,.364],[.359,.382],[.207,.4],[.083,.424],[.028,.451],[.028,.479],[.055,.5],[.124,.514],[.235,.532],[.304,.555],[.29,.587],[.207,.61],[.138,.652],[.07,.71],[.045,.76],[.083,.813],[.221,.831],[.414,.845],[.58,.859],[.718,.882],[.829,.905],[.939,.933],[.994,.96]];
const THAW = [[.677,0],[.732,.028],[.829,.051],[.925,.074],[.953,.106],[.912,.138],[.815,.161],[.691,.184],[.642,.207],[.677,.23],[.718,.253],[.704,.276],[.594,.299],[.442,.322],[.29,.341],[.166,.359],[.097,.382],[.083,.41],[.124,.433],[.249,.451],[.345,.479],[.387,.5],[.276,.518],[.166,.537],[.07,.56],[.04,.6],[.04,.65],[.05,.69],[.083,.726],[.207,.758],[.359,.785],[.552,.804],[.691,.822],[.773,.841],[.843,.864],[.856,.891],[.801,.914],[.691,.942],[.552,.965],[.442,.988],[.414,1]];
const PARK_W = 724, PARK_H = 2172;
// Where one picture meets the next, the dots leave the road this far (in picture heights) from the edge
// and bend smoothly across to where the next road begins.
const SEAM_OUT = 0.06, SEAM_IN = 0.03;

// A cubic curve from the end of road a to the start of road b that leaves and arrives along each road.
function bend(a, b, steps = 28) {
  const [px, py] = a.at(-1), [qx, qy] = b[0];
  const unit = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
  const [ax, ay] = unit(px - a.at(-2)[0], py - a.at(-2)[1]), [bx, by] = unit(b[1][0] - qx, b[1][1] - qy);
  const d = Math.hypot(qx - px, qy - py) * 0.42;
  const c1 = [px + ax * d, py + ay * d], c2 = [qx - bx * d, qy - by * d];
  return Array.from({ length: steps - 1 }, (_, i) => {
    const t = (i + 1) / steps, u = 1 - t;
    return [0, 1].map(k => u * u * u * [px, py][k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t * t * t * [qx, qy][k]);
  });
}

// A Catmull-Rom curve through the traced points, sampled finely enough to draw as short straight steps.
function smooth(points, steps = 10) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i], p1 = points[i], p2 = points[i + 1], p3 = points[i + 2] ?? p2;
    for (let s = 0; s < steps; s++) {
      const t = s / steps, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2
        + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(points.at(-1));
  return out;
}
const ROADS = { green: smooth(GREEN), winter: smooth(WINTER), thaw: smooth(THAW) };
const SCENE_ROAD = { spring: 'green', summer: 'green', autumn: 'green', winter: 'winter', 'winter-spring': 'thaw' };

// Where the road runs in a band W wide and H tall. The picture covers the band (cropped top and bottom),
// or, when a topic has more stops than one picture holds, repeats down it at full width.
function bandRoad(scene, W, H, tiles) {
  const road = ROADS[SCENE_ROAD[scene]] ?? ROADS.green;
  if (tiles) {
    const T = W * PARK_H / PARK_W;
    return Array.from({ length: tiles }, (_, k) => road
      .filter(([, v]) => (k === 0 || v >= SEAM_IN) && (k === tiles - 1 || v <= 1 - SEAM_OUT))
      .map(([u, v]) => [u * W, (k + v) * T])).reduce((a, b) => [...a, ...bend(a, b), ...b]);
  }
  const s = Math.max(W / PARK_W, H / PARK_H), ox = (W - PARK_W * s) / 2, oy = (H - PARK_H * s) / 2;
  return road.map(([u, v]) => [ox + u * PARK_W * s, oy + v * PARK_H * s]).filter(([, y]) => y >= 0 && y <= H);
}

// Spread the stops evenly along the stretch of road below the signpost. Sideways steps count for less,
// so stops on a road that runs across the screen still end up well apart. Returns null if they would touch.
function placeStops(road, stops, box) {
  const { W, H, top, bottom, left, right } = box;
  const above = Math.max(...stops.map(stop => stop.anchorY));
  const below = Math.max(...stops.map(stop => stop.height - stop.anchorY));
  const reach = Math.max(...stops.map(stop => stop.reach));
  const first = top + above, last = H - bottom - below;
  if (last <= first) return null;
  const safe = ([x, y]) => y >= first && y <= last && x >= left + reach && x <= W - right - reach;
  const along = [0];
  for (let i = 1; i < road.length; i++) {
    const [ax, ay] = road[i - 1], [bx, by] = road[i];
    along.push(along[i - 1] + (safe(road[i - 1]) && safe(road[i]) ? Math.hypot(by - ay, (bx - ax) * 0.4) : 0));
  }
  const total = along.at(-1);
  if (!total) return null;
  // The closing signpost stands where the road leaves the last park, so the map ends there.
  const share = stops.length - (stops.at(-1).end ? 0.5 : 0);
  let i = 0;
  const spots = stops.map((stop, n) => {
    const goal = Math.min(total, total * (n + 0.5) / share);
    while (i < road.length - 1 && (along[i] < goal || !safe(road[i]))) i++;
    const [x, y] = road[i];
    const shift = Math.min(Math.max(x - stop.labelWidth / 2, left + 4), W - right - 4 - stop.labelWidth) - (x - stop.labelWidth / 2);
    const lo = Math.min(x - stop.stone / 2, x - stop.labelWidth / 2 + shift), hi = Math.max(x + stop.stone / 2, x + stop.labelWidth / 2 + shift);
    return { index: i, x, y, shift, rect: [lo, y - stop.anchorY, hi, y - stop.anchorY + stop.height] };
  });
  const gap = 28;
  for (let a = 0; a < spots.length; a++) for (let b = a + 1; b < spots.length; b++) {
    const [l1, t1, r1, b1] = spots[a].rect, [l2, t2, r2, b2] = spots[b].rect;
    if (l1 < r2 + gap && l2 < r1 + gap && t1 < b2 + gap && t2 < b1 + gap) return null;
  }
  return spots;
}

export function drawRoadmap(root) {
  const svg = root.querySelector('.roadmap-route');
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  function measure(li) {
    const marker = li.querySelector('.map-end-marker');
    if (marker) {
      // The last signpost stands with the foot of its post (95% down the picture) on the road.
      const width = li.offsetWidth, height = li.offsetHeight;
      return { width, height, anchorY: height * 0.95, stone: width, labelWidth: width, reach: 2.5 * rem, end: true };
    }
    const icon = li.querySelector('.map-node-icon'), label = li.querySelector('.map-node-text');
    return { height: li.offsetHeight, anchorY: icon.offsetTop + icon.offsetHeight / 2, stone: icon.offsetWidth,
      labelWidth: label.offsetWidth, reach: icon.offsetWidth / 2 + 6 };
  }
  function layoutBand(band) {
    const stops = [...band.querySelectorAll('.map-stop')];
    band.style.minHeight = '';
    band.removeAttribute('data-tiles');
    const W = band.clientWidth, H0 = band.offsetHeight, T = W * PARK_H / PARK_W;
    const style = getComputedStyle(band), heading = band.querySelector(':scope > .map-band-heading');
    const box = { W, left: parseFloat(style.paddingLeft), right: parseFloat(style.paddingRight), bottom: parseFloat(style.paddingBottom),
      top: heading.offsetTop + heading.offsetHeight + 1.2 * rem };
    const sizes = stops.map(measure);
    const tries = [];
    for (let h = H0; h < T; h += Math.max(80, H0 * 0.08)) tries.push([h, 0]);
    tries.push([Math.max(H0, T), 0]);
    for (let k = 2; k <= 12; k++) tries.push([Math.max(H0, k * T), k]);
    for (const [H, tiles] of tries) {
      const road = bandRoad(band.dataset.scene, W, H, tiles);
      const spots = stops.length ? placeStops(road, sizes, { ...box, H }) : [];
      if (!spots && tiles < 12) continue;
      if (H > H0) band.style.minHeight = H + 'px';
      if (tiles) { band.dataset.tiles = tiles; band.style.setProperty('--tile', T + 'px'); }
      (spots ?? []).forEach((spot, n) => {
        const li = stops[n], size = sizes[n];
        const x = size.end ? spot.x - size.width / 2 + spot.shift : spot.x - li.offsetWidth / 2;
        li.style.translate = `${x}px ${spot.y - size.anchorY}px`;
        li.style.setProperty('--shift', (size.end ? 0 : spot.shift) + 'px');
      });
      return { road, spots: spots ?? [] };
    }
  }
  function paint() {
    const bands = [...root.querySelectorAll('.map-band')];
    const layouts = bands.map(layoutBand);
    const base = svg.getBoundingClientRect();
    const points = [], marks = [];
    bands.forEach((band, n) => {
      const rect = band.getBoundingClientRect(), dx = rect.left - base.left, dy = rect.top - base.top;
      const { road, spots } = layouts[n];
      const T = rect.width * PARK_H / PARK_W, H = rect.height;
      // Leave each road a little before the seam (never before a stop) and join the next with a bend.
      let from = 0, to = road.length - 1;
      if (n > 0) while (from < (spots[0]?.index ?? to) && road[from + 1] && road[from][1] < T * SEAM_IN) from++;
      if (n < bands.length - 1) while (to > (spots.at(-1)?.index ?? from) + 1 && road[to][1] > H - T * SEAM_OUT) to--;
      const part = road.slice(from, to + 1).map(([x, y]) => [x + dx, y + dy]);
      if (points.length > 1 && part.length > 1) points.push(...bend(points, part));
      marks.push(...spots.map(spot => points.length + spot.index - from));
      points.push(...part);
    });
    const stops = [...root.querySelectorAll('.map-stop')];
    const current = stops.findIndex(li => li.querySelector('[aria-current="step"]'));
    const endAt = root.querySelector('.map-end') ? marks.at(-1) : points.length - 1;
    const reachedAt = marks[current >= 0 ? current : Math.max(0, marks.length - 2)] ?? 0;
    const line = (from, to) => 'M' + points.slice(from, to + 1).map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L');
    svg.innerHTML = points.length < 2 ? '' : `<path class="reached" d="${line(0, reachedAt)}"/><path d="${line(reachedAt, endAt)}"/>`;
  }
  paint();
  if (typeof ResizeObserver === 'undefined') {
    window.addEventListener('resize', paint);
    return () => window.removeEventListener('resize', paint);
  }
  // Painting resizes the bands, so it waits for the next frame rather than looping inside the observer.
  let frame = 0;
  const observer = new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint); });
  root.querySelectorAll('.map-band-heading,.map-node-text').forEach(el => observer.observe(el));
  observer.observe(root);
  return () => { observer.disconnect(); cancelAnimationFrame(frame); };
}

export function centerCurrentLesson(scrollport) {
  const target = scrollport.querySelector('[aria-current="step"]') ?? scrollport.querySelector('[data-node-state="end"]');
  if (!target) return;
  const rect = target.getBoundingClientRect();
  scrollport.scrollTop += rect.top + rect.height / 2 - scrollport.getBoundingClientRect().top - scrollport.clientHeight / 2;
}
