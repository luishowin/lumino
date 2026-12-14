// Process scenes: small SVG pictures of the thing being taught (ice melting, a circuit closing, a leaf making sugar)
// that the learner scrubs with a slider or plays with ▶. One custom property, --t from 0 to 1, drives every part
// through CSS, so a scene is plain markup: renderScene() returns a string and one set of document listeners runs them.
//
// A scene is { title, control, stages: [[from t, caption]…], art }. In lessons:
//   concept or example card:  scene: 'ice-melt'
//   quiz question picture:    visual: { kind: 'scene', name: 'boiling', at: 0.6, still: true }
// In a worked example the steps below the scene light up its stages, and tapping a step jumps to it.

const r = (a, b) => `clamp(0, (var(--t) - ${a}) / ${+(b - a).toFixed(3)}, 1)`;
const show = (a, b) => `opacity:${r(a, b)}`;
const hide = (a, b) => `opacity:calc(1 - ${r(a, b)})`;
const between = (a, b, c, d) => `opacity:min(${r(a, b)}, calc(1 - ${r(c, d)}))`;
const move = (a, b, x, y = 0) => `transform:translate(calc(${r(a, b)} * ${x}px), calc(${r(a, b)} * ${y}px))`;
// Several moves in a row: [[from, to, dx, dy], …]
const path = legs => {
  const sum = axis => legs.map(([a, b, dx, dy = 0]) => `${r(a, b)} * ${axis ? dy : dx}`).join(' + ');
  return `transform:translate(calc((${sum(0)}) * 1px), calc((${sum(1)}) * 1px))`;
};
const mix = (from, to, a, b) => `color-mix(in srgb, ${to} calc(${r(a, b)} * 100%), ${from})`;
const grow = (a, b, from = 0, origin = 'center') => `transform-box:fill-box;transform-origin:${origin};transform:scale(calc(${from} + ${r(a, b)} * ${1 - from}))`;
const text = (x, y, words, cls = '', anchor = 'middle') => `<text x="${x}" y="${y}" class="sc-label ${cls}" text-anchor="${anchor}">${words}</text>`;
const dots = (list, fill, radius = 5, cls = '') => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" class="${cls}"/>`).join('');
const rising = (xs, y, fill, radius = 4) => xs.map((x, i) => `<g class="sc-rise" style="--d:${(i * 0.37).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="#fff" stroke-opacity=".5"/></g>`).join('');
const arrow = (x1, y, x2, color = '#ffe135') =>
  `<line x1="${x1}" y1="${y}" x2="${x2 - 8}" y2="${y}" stroke="${color}" stroke-width="4" stroke-linecap="round"/><path d="M${x2} ${y} l-12 -8 v16z" fill="${color}"/>`;
const drop = (a, b, dy = -18) => `transform:translateY(calc((1 - ${r(a, b)}) * ${dy}px))`;
const ICE = '#bfe6ff', WATER = '#5bb8f0', IRON = '#9aa5ad', RUST = '#c0642c', SULFUR = '#f4d03f', LEAF = '#4fbf6a', CO2 = '#a9b4bd', O2 = '#7ad3ff', SUGAR = '#ffe7a3';
const cart = (fill = '#ffe135') => `<rect x="-22" y="-16" width="44" height="18" rx="5" fill="${fill}"/><circle cx="-12" cy="4" r="6" fill="#2a3a44" stroke="#eaf4ee" stroke-width="2"/><circle cx="12" cy="4" r="6" fill="#2a3a44" stroke="#eaf4ee" stroke-width="2"/>`;
const ground = (y = 150) => `<line x1="10" y1="${y}" x2="310" y2="${y}" stroke="#3d6070" stroke-width="3" stroke-linecap="round"/>`;

export const SCENES = {
  // ── Chemistry ──
  'ice-melt': {
    title: 'An ice cube melting', control: 'Heat',
    stages: [[0, 'An ice cube: water as a solid. Its particles sit in a neat grid.'], [0.3, 'Heat makes the particles jiggle faster and faster.'],
      [0.6, 'They slide past each other. The cube melts into a puddle.'], [0.9, 'Still water, now a liquid. Only its state changed.']],
    art: () => `
      <g transform="translate(34 40)"><rect x="-7" y="0" width="14" height="92" rx="7" fill="#eaf4ee"/><circle cx="0" cy="100" r="13" fill="#ff7a5c"/>
        <rect x="-3" y="10" width="6" height="88" rx="3" fill="#ff7a5c" style="${grow(0, 1, 0.15, 'center bottom')}"/></g>
      ${text(34, 172, 'heat')}
      <ellipse cx="170" cy="152" rx="104" ry="13" fill="#d7e3e8"/>
      <ellipse cx="170" cy="150" rx="88" ry="9" fill="${WATER}" fill-opacity=".85" style="${grow(0.4, 1, 0)}"/>
      <g style="transform-box:fill-box;transform-origin:center bottom;transform:scale(calc(1 - ${r(0.4, 1)} * .55), calc(1 - ${r(0.4, 1)} * .97));${hide(0.9, 1)}">
        <rect x="130" y="68" width="80" height="80" rx="10" fill="${ICE}" stroke="#86ccf2" stroke-width="3"/>
        <path d="M140 80 l18 0 M140 86 l10 0" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <g fill="#2f86c4">${[0, 1, 2].flatMap(row => [0, 1, 2].map(col => `<circle class="sc-jig" style="--d:${((row + col) * 0.11).toFixed(2)}s" cx="${150 + col * 20}" cy="${96 + row * 18}" r="5"/>`)).join('')}</g>
      </g>
      <g style="${show(0.55, 0.8)}" fill="#2f86c4">${dots([[118, 150], [140, 147], [196, 151], [222, 148]], '#2f86c4', 4, 'sc-jig')}</g>
      ${text(170, 40, 'solid → liquid', 'sc-big')}`,
  },
  boiling: {
    title: 'Water boiling', control: 'Heat',
    stages: [[0, 'Water sits in a pan over a flame.'], [0.3, 'It gets hotter. Bubbles of water vapour form at the bottom.'],
      [0.6, 'The bubbles rise and burst. Vapour escapes as steam.'], [0.9, 'The bubbles are still water, as a gas. No new substance.']],
    art: () => `
      <g style="${grow(0, 0.5, 0.35, 'center bottom')}"><path d="M150 168 q-16 -20 0 -40 q4 14 12 8 q10 18 -2 32 z" fill="#ff9d2e"/><path d="M160 168 q-8 -12 0 -24 q8 12 0 24z" fill="#ffe135"/></g>
      <path d="M86 70 h148 v58 q0 12 -12 12 h-124 q-12 0 -12 -12 z" fill="#5e7380"/>
      <rect x="92" y="${80}" width="136" height="54" rx="8" fill="${WATER}" style="${move(0.6, 1, 0, 8)}"/>
      <g style="${show(0.25, 0.45)}">${rising([110, 140, 168, 196, 214], 128, '#d6f0ff', 5)}</g>
      <g style="${show(0.55, 0.8)}" stroke="#eaf4ee" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8">
        <g class="sc-drift"><path d="M120 60 q-10 -12 0 -24 q10 -12 0 -24"/><path d="M160 58 q-10 -12 0 -24 q10 -12 0 -24"/><path d="M200 60 q-10 -12 0 -24 q10 -12 0 -24"/></g></g>
      <g style="${show(0.55, 0.8)}">${text(262, 50, 'steam')}</g>`,
  },
  dissolving: {
    title: 'Sugar dissolving in tea', control: 'Stir',
    stages: [[0, 'A sugar cube drops into warm tea.'], [0.3, 'Stirring breaks it into particles too small to see.'],
      [0.6, 'The particles spread out through the water.'], [0.9, 'The sugar is still sugar. Taste it! It has dissolved.']],
    art: () => `
      <path d="M100 50 h120 l-12 110 q-2 10 -12 10 h-72 q-10 0 -12 -10 z" fill="#e9f3f7" fill-opacity=".25" stroke="#eaf4ee" stroke-width="3"/>
      <path d="M104 80 h112 l-9 78 q-1 8 -10 8 h-74 q-9 0 -10 -8 z" fill="${mix('#c98a4b', '#b47a3d', 0.3, 1)}"/>
      <g style="${move(0, 0.25, 0, 64)};"><g style="transform-box:fill-box;transform-origin:center;transform:scale(calc(1 - ${r(0.25, 0.65)}));"><rect x="146" y="22" width="28" height="28" rx="4" fill="#fff" stroke="#d6dde1" stroke-width="2"/></g></g>
      <g style="${show(0.3, 0.6)}">${dots([[120, 140], [136, 110], [150, 150], [166, 126], [182, 146], [198, 104], [144, 96], [188, 128], [126, 122], [172, 98], [160, 156], [204, 140]], '#fff', 3, 'sc-jig')}</g>
      <g style="${between(0.25, 0.4, 0.65, 0.8)}" stroke="#eaf4ee" stroke-width="4" stroke-linecap="round"><line x1="196" y1="10" x2="168" y2="150" class="sc-stir"/></g>`,
  },
  rusting: {
    title: 'An iron nail rusting', control: 'Days',
    stages: [[0, 'A shiny new iron nail.'], [0.3, 'Water and oxygen from the air reach the iron.'],
      [0.6, 'Orange-brown rust forms on the surface.'], [0.9, 'Rust is a new substance, not iron. This is a chemical change.']],
    art: () => `
      ${ground(150)}
      <g transform="rotate(-8 160 110)"><rect x="70" y="100" width="170" height="16" rx="3" fill="${IRON}"/><path d="M240 100 l26 8 l-26 8 z" fill="${IRON}"/><rect x="60" y="92" width="14" height="32" rx="3" fill="#7f8a92"/>
        <g fill="${RUST}" style="${show(0.45, 0.95)}"><ellipse cx="110" cy="108" rx="16" ry="7"/><ellipse cx="160" cy="111" rx="22" ry="6"/><ellipse cx="210" cy="107" rx="14" ry="7"/><circle cx="138" cy="104" r="4"/><circle cx="186" cy="114" r="4"/></g>
        <g fill="#8e3f17" style="${show(0.75, 1)}">${dots([[96, 122], [150, 124], [200, 123]], '#8e3f17', 3)}</g></g>
      <g style="${between(0.15, 0.4, 0.7, 0.9)}"><path d="M128 52 q8 12 0 18 q-8 -6 0 -18z" fill="${WATER}"/>${text(128, 44, 'water')}
        <circle cx="200" cy="58" r="8" fill="${O2}"/><circle cx="212" cy="58" r="8" fill="${O2}"/>${text(206, 44, 'oxygen')}</g>
      ${text(160, 172, 'iron + oxygen + water → rust', '', 'middle')}`,
  },
  'atoms-rearrange': {
    title: 'Atoms rearranging in a reaction', control: 'Heat',
    stages: [[0, 'Iron atoms and sulfur atoms, mixed but separate.'], [0.3, 'Heating starts a reaction.'],
      [0.55, 'The atoms rearrange and bond in new pairs.'], [0.85, 'Iron sulfide: a new substance made from the same atoms.']],
    art: () => {
      const iron = [[70, 60], [120, 110], [190, 60], [250, 112]];
      const sulfur = [[110, 52], [62, 116], [240, 58], [180, 118]];
      const to = [[61, 84], [127, 84], [193, 84], [259, 84]];
      return `${iron.map(([x, y], i) => `<g style="${move(0.3, 0.7, to[i][0] - 14 - x, to[i][1] - y)}"><circle cx="${x}" cy="${y}" r="15" fill="${IRON}" stroke="#eaf4ee" stroke-width="2"/>${text(x, y + 4, 'Fe', 'sc-dark')}</g>`).join('')}
        ${sulfur.map(([x, y], i) => `<g style="${move(0.3, 0.7, to[i][0] + 14 - x, to[i][1] - y)}"><circle cx="${x}" cy="${y}" r="13" fill="${SULFUR}" stroke="#eaf4ee" stroke-width="2"/>${text(x, y + 4, 'S', 'sc-dark')}</g>`).join('')}
        <g style="${show(0.7, 0.85)}">${to.map(([x, y]) => `<rect x="${x - 31}" y="${y - 21}" width="62" height="42" rx="21" fill="none" stroke="#7ee0a8" stroke-width="2" stroke-dasharray="5 4"/>`).join('')}</g>
        <g style="${between(0.15, 0.3, 0.55, 0.7)}" class="sc-flicker"><path d="M146 168 q-12 -16 0 -30 q4 10 10 6 q8 14 -2 24z" fill="#ff9d2e"/></g>
        ${text(160, 30, 'iron + sulfur → iron sulfide', 'sc-big')}
        <g style="${show(0.8, 1)}">${text(160, 140, 'same atoms, new partners')}</g>`;
    },
  },
  'periodic-groups': {
    title: 'Rows and columns of the periodic table', control: 'Explore',
    stages: [[0, 'Each box is one element.'], [0.25, 'The proton number goes up by one from box to box.'],
      [0.5, 'Each row is a period.'], [0.75, 'Each column is a group. Elements in a group behave alike.']],
    art: () => {
      const rows = [['H', null, null, null, null, null, null, 'He'], ['Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne'], ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], ['K', 'Ca']];
      let n = 0;
      const cells = rows.flatMap((row, y) => row.map((sym, x) => {
        if (!sym) return '';
        n++;
        return `<g><rect x="${24 + x * 34}" y="${22 + y * 36}" width="30" height="32" rx="5" fill="#1f4a5c" stroke="#5c8a9b"/>${text(39 + x * 34, 44 + y * 36, sym)}
          <g style="${show(0.2, 0.4)}">${text(28 + x * 34, 32 + y * 36, n, 'sc-tiny', 'start')}</g></g>`;
      })).join('');
      return `${cells}
        <rect x="20" y="91" width="280" height="36" rx="8" fill="none" stroke="#ffe135" stroke-width="3" style="${between(0.45, 0.55, 0.7, 0.75)}"/>
        <rect x="20" y="18" width="38" height="148" rx="8" fill="none" stroke="#7ee0a8" stroke-width="3" style="${show(0.72, 0.85)}"/>
        <g style="${between(0.45, 0.55, 0.7, 0.75)}">${text(200, 172, 'a row is a period')}</g>
        <g style="${show(0.75, 0.9)}">${text(70, 172, '← group 1: soft, reactive metals', '', 'start')}</g>`;
    },
  },
  neutralise: {
    title: 'An acid being neutralised', control: 'Drops of alkali',
    stages: [[0, 'An acid at pH 3. The indicator turns it red.'], [0.25, 'Alkali drips in. Each H⁺ meets an OH⁻ and makes water.'],
      [0.55, 'pH 7: neutral. The acid is used up, leaving a salt and water.'], [0.85, 'Too much alkali: the pH climbs past 7 and turns purple.']],
    art: () => {
      const liquid = `color-mix(in srgb, #8a55e0 calc(${r(0.75, 1)} * 100%), color-mix(in srgb, #3fbf6f calc(${r(0.15, 0.6)} * 100%), #e2453c))`;
      return `
        <rect x="140" y="6" width="12" height="40" rx="4" fill="#d7e3e8"/><path d="M142 46 h8 l-4 10z" fill="#d7e3e8"/>
        <g style="${show(0.05, 0.15)}"><g class="sc-drip"><path d="M146 60 q5 8 0 12 q-5 -4 0 -12z" fill="#b28df0"/></g></g>
        <path d="M90 62 h112 v84 q0 14 -14 14 h-84 q-14 0 -14 -14 z" fill="#e9f3f7" fill-opacity=".2" stroke="#eaf4ee" stroke-width="3"/>
        <path d="M93 92 h106 v54 q0 11 -11 11 h-84 q-11 0 -11 -11 z" style="fill:${liquid}"/>
        <g transform="translate(222 40)"><rect width="84" height="12" rx="6" fill="url(#sc-ph)"/>
          ${text(0, 28, '1', 'sc-tiny', 'start')}${text(42, 28, '7', 'sc-tiny')}${text(84, 28, '14', 'sc-tiny', 'end')}
          <path d="M0 -4 l6 -8 h-12 z" fill="#eaf4ee" style="transform:translateX(calc((12 + ${r(0, 0.6)} * 24 + ${r(0.75, 1)} * 18) * 1px))"/></g>
        ${text(264, 96, 'pH meter')}
        <g style="${between(0.25, 0.4, 0.6, 0.75)}">${text(146, 125, 'H⁺ + OH⁻ → H₂O', 'sc-dark')}</g>`;
    },
  },
  'reaction-rate': {
    title: 'A lump and a powder reacting', control: 'Time',
    stages: [[0, 'Same acid, same mass of chalk: one lump, one powder.'], [0.25, 'The powder has far more surface, so more collisions each second.'],
      [0.55, 'Gas bubbles off the powder much faster.'], [0.85, 'Both reactions stop when the chalk runs out.']],
    art: () => `
      ${[0, 1].map(i => `<g transform="translate(${30 + i * 96} 60)">
        <path d="M0 0 h56 v74 q0 10 -10 10 h-36 q-10 0 -10 -10 z" fill="#e9f3f7" fill-opacity=".2" stroke="#eaf4ee" stroke-width="2.5"/>
        <rect x="3" y="26" width="50" height="55" rx="6" fill="#bfe3c8" fill-opacity=".55"/>
        ${i ? dots([[14, 76], [22, 78], [30, 75], [38, 77], [44, 76], [18, 72], [34, 72]], '#fff', 2.5) : '<rect x="18" y="62" width="20" height="16" rx="3" fill="#fff"/>'}
        <g style="${between(0.1, 0.25, 0.85, 1)}">${rising(i ? [10, 20, 30, 40, 16, 34] : [28], 70, '#ffffff', 3)}</g>
        ${text(28, 104, i ? 'powder' : 'lump')}</g>`).join('')}
      <g transform="translate(222 30)"><path d="M0 0 v100 h86" fill="none" stroke="#eaf4ee" stroke-width="2"/>
        ${text(43, 118, 'time', 'sc-tiny')}<text x="-6" y="50" class="sc-label sc-tiny" text-anchor="middle" transform="rotate(-90 -6 50)">gas</text>
        <path d="M0 100 C 20 40, 40 20, 86 18" fill="none" stroke="#ffe135" stroke-width="3" pathLength="100" style="stroke-dasharray:100 101;stroke-dashoffset:calc(100 - ${r(0, 0.9)} * 100)"/>
        <path d="M0 100 C 30 80, 60 50, 86 38" fill="none" stroke="#7ad3ff" stroke-width="3" pathLength="100" style="stroke-dasharray:100 101;stroke-dashoffset:calc(100 - ${r(0, 0.9)} * 100)"/></g>`,
  },

  // ── Physics ──
  'bridge-cart': {
    title: 'A cart crossing the bridge', control: 'Time',
    stages: [[0, 'The cart sets off across a 60 m bridge. The clock starts.'], [0.3, 'It slows down near the middle.'],
      [0.7, 'It speeds up again on the far side.'], [0.95, '60 m in 12 s. On average, 5 m every second.']],
    art: () => `
      <path d="M20 120 h280" stroke="#8b6b4a" stroke-width="10" stroke-linecap="round"/>
      <path d="M30 120 q130 -70 260 0" fill="none" stroke="#c7a27a" stroke-width="4"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${40 + i * 40}" y1="${126}" x2="${40 + i * 40}" y2="${134}" stroke="#eaf4ee" stroke-width="2"/>${text(40 + i * 40, 148, i * 10, 'sc-tiny')}`).join('')}
      ${text(296, 148, 'm', 'sc-tiny')}
      <g transform="translate(40 103)"><g style="${path([[0, 0.3, 110], [0.3, 0.7, 40], [0.7, 1, 90]])}">${cart()}</g></g>
      <g transform="translate(270 40)"><circle r="20" fill="#eaf4ee"/><line x1="0" y1="0" x2="0" y2="-15" stroke="#14232e" stroke-width="3" stroke-linecap="round" style="transform:rotate(calc(var(--t) * 360deg))"/></g>
      ${text(270, 76, '0 → 12 s', 'sc-tiny')}`,
  },
  'metres-per-second': {
    title: 'Three metres every second', control: 'Time',
    stages: [[0, '0 s: the cart is at the start.'], [0.25, '1 s: it has gone 3 metres.'],
      [0.5, '2 s: 6 metres. The same gap each second.'], [0.95, '4 s: 12 metres. A steady 3 m/s.']],
    art: () => `
      ${ground(130)}
      ${Array.from({ length: 13 }, (_, i) => `<line x1="${30 + i * 20}" y1="130" x2="${30 + i * 20}" y2="${i % 3 ? 136 : 142}" stroke="#eaf4ee" stroke-width="2"/>`).join('')}
      ${[0, 3, 6, 9, 12].map(m => text(30 + m * 20, 156, m, 'sc-tiny')).join('')}${text(300, 156, 'm', 'sc-tiny')}
      ${[1, 2, 3, 4].map(s => `<g style="${show(s * 0.25 - 0.04, s * 0.25)}"><path d="M${30 + s * 60} 84 v26" stroke="#ffe135" stroke-width="2" stroke-dasharray="4 3"/>${text(30 + s * 60, 78, `${s} s`, 'sc-tiny')}</g>`).join('')}
      <g transform="translate(30 116)"><g style="${move(0, 1, 240)}">${cart()}</g></g>`,
  },
  'journey-stops': {
    title: 'A journey with a stop', control: 'Time',
    stages: [[0, 'Rolling: distance and time both grow.'], [0.35, 'Waiting at the gate: the clock keeps running.'],
      [0.65, 'Rolling again.'], [0.95, 'Average speed = total distance ÷ total time, wait included.']],
    art: () => `
      ${ground(96)}
      <g transform="translate(160 60)"><rect x="-3" y="0" width="6" height="36" fill="#eaf4ee"/><rect x="-28" y="4" width="56" height="8" rx="3" fill="#ff7a5c" style="transform-box:fill-box;transform-origin:left center;transform:rotate(calc(${r(0.6, 0.66)} * -70deg))"/></g>
      <g transform="translate(40 82)"><g style="${path([[0, 0.35, 96], [0.65, 1, 140]])}">${cart()}</g></g>
      ${text(20, 130, 'distance', 'sc-tiny', 'start')}<rect x="84" y="121" width="210" height="12" rx="6" fill="#1f4a5c"/>
      <rect x="84" y="121" width="210" height="12" rx="6" fill="#ffe135" style="transform-box:fill-box;transform-origin:left;transform:scaleX(calc(${r(0, 0.35)} * .4 + ${r(0.65, 1)} * .6))"/>
      ${text(20, 156, 'time', 'sc-tiny', 'start')}<rect x="84" y="147" width="210" height="12" rx="6" fill="#1f4a5c"/>
      <rect x="84" y="147" width="210" height="12" rx="6" fill="#7ad3ff" style="transform-box:fill-box;transform-origin:left;transform:scaleX(var(--t))"/>`,
  },
  'dt-graph': {
    title: 'A distance–time graph being drawn', control: 'Time',
    stages: [[0, 'Time runs along the bottom; distance goes up the side.'], [0.25, 'A steady speed draws a straight line.'],
      [0.6, 'The rise is the change in distance; the run is the change in time.'], [0.85, 'Speed = rise ÷ run: the steeper the line, the faster.']],
    art: () => `
      <g transform="translate(46 20)"><path d="M0 0 v130 h240" fill="none" stroke="#eaf4ee" stroke-width="2.5"/>
        ${text(120, 156, 'time (s)', 'sc-tiny')}<text x="-30" y="65" class="sc-label sc-tiny" text-anchor="middle" transform="rotate(-90 -30 65)">distance (m)</text>
        <line x1="0" y1="130" x2="220" y2="14" stroke="#ffe135" stroke-width="4" stroke-linecap="round" pathLength="100" style="stroke-dasharray:100 101;stroke-dashoffset:calc(100 - ${r(0.15, 0.6)} * 100)"/>
        <g style="${show(0.6, 0.75)}"><path d="M60 98 h120 v-63" fill="none" stroke="#7ee0a8" stroke-width="3" stroke-dasharray="6 4"/>
          ${text(120, 114, 'run', 'sc-green')}${text(196, 70, 'rise', 'sc-green', 'start')}</g>
        <g style="${show(0.85, 1)}"><rect x="12" y="6" width="110" height="26" rx="8" fill="#14232e" stroke="#ffe135"/>${text(67, 24, 'speed = rise ÷ run')}</g></g>`,
  },
  'journey-graph': {
    title: 'A journey and its graph', control: 'Time',
    stages: [[0, 'Rolling slowly: the graph climbs gently.'], [0.35, 'Stopped: the graph goes flat.'],
      [0.65, 'Rolling quickly: the graph climbs steeply.'], [0.95, 'Steeper means faster. Flat means stopped.']],
    art: () => `
      ${ground(40)}<g transform="translate(26 26)"><g style="${path([[0, 0.35, 70], [0.65, 1, 190]])}">${cart()}</g></g>
      <g transform="translate(40 58)"><path d="M0 0 v100 h250" fill="none" stroke="#eaf4ee" stroke-width="2"/>
        <polyline points="0,100 85,78 170,78 250,8" fill="none" stroke="#ffe135" stroke-width="4" stroke-linejoin="round" pathLength="100"
          style="stroke-dasharray:100 101;stroke-dashoffset:calc(100 - (${r(0, 0.35)} * 24 + ${r(0.35, 0.65)} * 23 + ${r(0.65, 1)} * 53))"/>
        ${text(42, 80, 'slow', 'sc-tiny')}${text(128, 70, 'stopped', 'sc-tiny')}${text(232, 60, 'fast', 'sc-tiny')}</g>`,
  },
  braking: {
    title: 'Grip and braking distance', control: 'Time',
    stages: [[0, 'Both carts reach the brake line at the same speed.'], [0.3, 'Brakes on! Friction from the tyres pushes back.'],
      [0.6, 'The grippy tyres stop the cart sooner.'], [0.9, 'Braking distance is measured from the brake line to the stop.']],
    art: () => {
      const lane = (y, label, legs, stop) => `${ground(y + 14)}${text(14, y + 30, label, 'sc-tiny', 'start')}
        <rect x="120" y="${y + 6}" width="${stop}" height="5" rx="2" fill="#2a3a44" style="transform-box:fill-box;transform-origin:left;transform:scaleX(${r(0.3, legs.at(-1)[1])})"/>
        <g transform="translate(40 ${y})"><g style="${path(legs)}">${cart(label.startsWith('grippy') ? '#7ee0a8' : '#ffe135')}</g></g>`;
      return `<line x1="120" y1="20" x2="120" y2="166" stroke="#ff7a5c" stroke-width="3" stroke-dasharray="6 4"/>${text(124, 176, 'brake line', 'sc-tiny', 'start')}
        ${lane(44, 'grippy rubber', [[0, 0.3, 80], [0.3, 0.45, 40], [0.45, 0.6, 20]], 60)}
        ${lane(112, 'smooth plastic', [[0, 0.3, 80], [0.3, 0.55, 70], [0.55, 0.8, 50], [0.8, 0.9, 20]], 140)}`;
    },
  },
  'fair-test': {
    title: 'A fair test of two tyres', control: 'Set up',
    stages: [[0, 'Two runs to compare.'], [0.25, 'Same cart, same track, same speed at the brake line.'],
      [0.55, 'Change one thing only: the tyres.'], [0.85, 'Now any difference in the stop must come from the tyres.']],
    art: () => `
      ${[0, 1].map(i => `<g transform="translate(0 ${i * 70})">${ground(72)}<g transform="translate(70 58)">${cart('#ffe135')}
        <circle cx="-12" cy="4" r="6" fill="${i ? '#7ee0a8' : '#ff7a5c'}" style="${show(0.55, 0.7)}"/><circle cx="12" cy="4" r="6" fill="${i ? '#7ee0a8' : '#ff7a5c'}" style="${show(0.55, 0.7)}"/></g>
        <g style="${show(0.55, 0.7)}">${text(70, 30, i ? 'tyre B' : 'tyre A', 'sc-tiny')}</g></g>`).join('')}
      <g style="${show(0.25, 0.45)}" transform="translate(150 40)">
        ${['same cart', 'same track', 'same speed'].map((w, i) => `<g transform="translate(0 ${i * 26})"><path d="M0 0 l6 6 l12 -14" fill="none" stroke="#7ee0a8" stroke-width="4" stroke-linecap="round"/>${text(28, 4, w, '', 'start')}</g>`).join('')}</g>
      <g style="${show(0.55, 0.7)}" transform="translate(150 118)"><path d="M0 -6 l14 14 M14 -6 l-14 14" stroke="#ff7a5c" stroke-width="4" stroke-linecap="round"/>${text(28, 6, 'different tyres', '', 'start')}</g>`,
  },
  'units-dial': {
    title: 'From metres per second to kilometres per hour', control: 'Time',
    stages: [[0, '1 m/s: one metre every second.'], [0.25, 'One hour has 60 × 60 = 3,600 seconds.'],
      [0.6, 'In an hour the cart goes 3,600 m.'], [0.9, '3,600 m is 3.6 km. So 1 m/s = 3.6 km/h.']],
    art: () => `
      <g transform="translate(64 70)"><circle r="44" fill="#eaf4ee"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<line x1="0" y1="-38" x2="0" y2="-32" stroke="#14232e" stroke-width="2" transform="rotate(${i * 30})"/>`).join('')}
        <path d="M0 0 L0 -40 A40 40 0 1 1 -0.1 -40 Z" fill="#ffe135" fill-opacity=".45" style="transform:scale(${r(0, 0.6)})"/>
        <line x1="0" y1="0" x2="0" y2="-34" stroke="#14232e" stroke-width="3.5" stroke-linecap="round" style="transform:rotate(calc(${r(0, 0.6)} * 360deg))"/></g>
      ${text(64, 136, '1 hour = 3,600 s', 'sc-tiny')}
      <g transform="translate(130 96)"><rect width="170" height="14" rx="7" fill="#1f4a5c"/><rect width="170" height="14" rx="7" fill="#7ad3ff" style="transform-box:fill-box;transform-origin:left;transform:scaleX(${r(0.2, 0.7)})"/>
        ${text(0, 34, '0 m', 'sc-tiny', 'start')}${text(170, 34, '3,600 m', 'sc-tiny', 'end')}</g>
      <g style="${show(0.8, 0.95)}"><rect x="140" y="30" width="160" height="40" rx="10" fill="#14232e" stroke="#ffe135" stroke-width="2"/>${text(220, 55, '1 m/s = 3.6 km/h', 'sc-big')}</g>`,
  },
  circuit: {
    title: 'A simple circuit closing', control: 'Switch',
    stages: [[0, 'The switch is open: there is a gap in the loop.'], [0.25, 'Close the switch and the loop is complete.'],
      [0.5, 'Charge flows all the way round.'], [0.8, 'The current is the same everywhere, and the lamp lights.']],
    art: () => `
      <path id="sc-loop" d="M60 40 H260 V140 H60 Z" fill="none" stroke="#c7a27a" stroke-width="5" stroke-linejoin="round"/>
      <path d="M60 40 H260 V140 H60 Z" fill="none" stroke="#ffe135" stroke-width="5" stroke-dasharray="3 14" class="sc-flow" style="${show(0.45, 0.55)}"/>
      <rect x="140" y="28" width="40" height="24" fill="#12303d"/>
      <circle cx="144" cy="40" r="4" fill="#eaf4ee"/><circle cx="176" cy="40" r="4" fill="#eaf4ee"/>
      <line x1="144" y1="40" x2="176" y2="40" stroke="#eaf4ee" stroke-width="5" stroke-linecap="round" style="transform-origin:144px 40px;transform:rotate(calc(-35deg + ${r(0.2, 0.35)} * 35deg))"/>
      ${text(160, 22, 'switch', 'sc-tiny')}
      <rect x="40" y="76" width="40" height="28" fill="#12303d"/><rect x="44" y="80" width="32" height="20" rx="3" fill="#5e7380"/><rect x="76" y="86" width="5" height="8" fill="#5e7380"/>${text(36, 120, 'cell', 'sc-tiny', 'end')}
      <rect x="240" y="72" width="40" height="36" fill="#12303d"/>
      <circle cx="260" cy="90" r="22" fill="#ffe135" style="${show(0.6, 0.8)};filter:blur(6px)"/>
      <circle cx="260" cy="90" r="14" style="fill:${mix('#d7e3e8', '#fff3a0', 0.6, 0.8)}" stroke="#eaf4ee" stroke-width="2"/>${text(292, 124, 'lamp', 'sc-tiny', 'end')}`,
  },
  'energy-ramp': {
    title: 'Energy as a ball rolls down a ramp', control: 'Time',
    stages: [[0, 'At the top: a full gravitational potential store.'], [0.3, 'Rolling down: that energy moves into the kinetic store.'],
      [0.6, 'A little warms the ramp and the air: the thermal store.'], [0.9, 'Add the stores: every joule is accounted for.']],
    art: () => `
      <path d="M20 40 L190 150 H20 Z" fill="#1f4a5c"/><path d="M20 40 L190 150" stroke="#c7a27a" stroke-width="4"/>
      <g transform="translate(30 26)"><g style="${move(0, 0.85, 150, 104)}"><circle r="12" fill="#ff7a5c" stroke="#eaf4ee" stroke-width="2"/></g></g>
      ${[['GPE', '#7ad3ff', `scaleY(calc(1 - ${r(0, 0.85)}))`], ['KE', '#ffe135', `scaleY(calc(${r(0, 0.85)} * .88))`], ['heat', '#ff7a5c', `scaleY(calc(${r(0.2, 0.85)} * .12))`]]
        .map(([label, fill, scale], i) => `<g transform="translate(${214 + i * 32} 40)"><rect width="22" height="100" rx="4" fill="#12303d" stroke="#5c8a9b"/>
          <rect width="22" height="100" rx="4" fill="${fill}" style="transform-box:fill-box;transform-origin:bottom;transform:${scale}"/>${text(11, 118, label, 'sc-tiny')}</g>`).join('')}`,
  },
  collision: {
    title: 'Two trolleys colliding', control: 'Time',
    stages: [[0, 'Trolley A rolls towards trolley B, which is still.'], [0.4, 'They collide and stick together.'],
      [0.55, 'Together they move on, more slowly.'], [0.85, 'Total momentum before = total momentum after.']],
    art: () => `
      ${ground(120)}
      <g transform="translate(50 100)"><g style="${path([[0, 0.4, 110], [0.4, 1, 70]])}"><rect x="-30" y="-22" width="60" height="26" rx="5" fill="#ffe135"/>${text(0, -4, 'A', 'sc-dark')}<circle cx="-16" cy="8" r="7" fill="#2a3a44"/><circle cx="16" cy="8" r="7" fill="#2a3a44"/></g></g>
      <g transform="translate(206 100)"><g style="${move(0.4, 1, 70)}"><rect x="-24" y="-18" width="48" height="22" rx="5" fill="#7ad3ff"/>${text(0, -2, 'B', 'sc-dark')}<circle cx="-12" cy="8" r="6" fill="#2a3a44"/><circle cx="12" cy="8" r="6" fill="#2a3a44"/></g></g>
      <g style="${hide(0.35, 0.45)}">${arrow(30, 50, 110)}${text(70, 40, 'momentum')}</g>
      <g style="${show(0.5, 0.6)}">${arrow(150, 50, 230, '#7ee0a8')}${text(190, 40, 'same total')}</g>`,
  },

  // ── Biology ──
  photosynthesis: {
    title: 'A leaf making sugar', control: 'Light',
    stages: [[0, 'Dark: the leaf cannot make sugar.'], [0.25, 'Light shines on the leaf; chlorophyll absorbs it.'],
      [0.5, 'Carbon dioxide comes in from the air; water rises from the roots.'], [0.8, 'The leaf makes glucose and gives out oxygen.']],
    art: () => `
      <g style="${show(0.15, 0.35)}"><circle cx="44" cy="34" r="18" fill="#ffe135"/>${[0, 1, 2].map(i => `<line x1="${62 + i * 4}" y1="${44 + i * 10}" x2="${110 + i * 10}" y2="${70 + i * 10}" stroke="#ffe135" stroke-width="3" stroke-dasharray="6 5" class="sc-flow"/>`).join('')}</g>
      <path d="M160 168 V110" stroke="#3f8f52" stroke-width="6"/>
      <path d="M160 112 C 110 100, 100 50, 150 30 C 210 40, 220 100, 160 112 Z" style="fill:${mix('#2f6b3d', LEAF, 0.15, 0.35)}" stroke="#2c7a42" stroke-width="3"/>
      <path d="M160 110 Q 158 70 150 34" stroke="#2c7a42" stroke-width="2" fill="none"/>
      <g style="${show(0.4, 0.5)}"><g style="${move(0.4, 0.7, -50, 10)}">${dots([[262, 62], [272, 62]], CO2, 6)}${dots([[267, 54]], '#3d4b55', 5)}</g>${text(270, 92, 'carbon dioxide', 'sc-tiny')}</g>
      <g style="${show(0.4, 0.5)}"><g style="${move(0.45, 0.75, 0, -40)}"><path d="M160 166 q6 8 0 12 q-6 -4 0 -12z" fill="${WATER}"/></g>${text(196, 170, 'water', 'sc-tiny', 'start')}</g>
      <g style="${show(0.7, 0.85)}">${[[150, 62], [168, 76], [146, 86]].map(([x, y]) => `<path d="M${x} ${y - 8} l7 4 v8 l-7 4 l-7 -4 v-8z" fill="${SUGAR}" stroke="#c9a227"/>`).join('')}${text(178, 128, 'glucose', 'sc-tiny', 'start')}</g>
      <g style="${show(0.75, 0.9)}"><g style="${move(0.75, 1, -40, -20)}">${dots([[110, 72], [120, 72]], O2, 6)}</g>${text(60, 110, 'oxygen', 'sc-tiny')}</g>`,
  },
  cells: {
    title: 'Animal and plant cells', control: 'Build',
    stages: [[0, 'Both cells have a membrane and cytoplasm.'], [0.25, 'Both have a nucleus that holds the DNA.'],
      [0.5, 'Plant cells add a stiff cell wall and a large vacuole.'], [0.75, 'Chloroplasts in plant cells capture light to make food.']],
    art: () => `
      <path d="M40 90 C 40 40, 120 30, 140 70 C 160 110, 120 150, 80 140 C 50 134, 40 120, 40 90Z" fill="#f6c4a8" stroke="#e08a63" stroke-width="3"/>
      <circle cx="92" cy="92" r="16" fill="#9b6bcf" style="${grow(0.2, 0.35)}"/>${text(90, 166, 'animal cell')}
      <rect x="186" y="34" width="110" height="112" rx="6" fill="none" stroke="#2c7a42" stroke-width="7" style="${show(0.45, 0.6)}"/>
      <rect x="192" y="40" width="98" height="100" rx="6" fill="#c8ecc4" stroke="#7ac27a" stroke-width="2"/>
      <rect x="230" y="56" width="50" height="64" rx="16" fill="#9fd3f5" fill-opacity=".8" style="${grow(0.5, 0.65)}"/>
      <circle cx="210" cy="64" r="13" fill="#9b6bcf" style="${grow(0.2, 0.35)}"/>
      <g style="${show(0.7, 0.85)}">${[[206, 100], [214, 124], [262, 130], [204, 82]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#3f9a4f"/>`).join('')}</g>
      ${text(241, 166, 'plant cell')}`,
  },
  digestion: {
    title: 'Starch being digested and absorbed', control: 'Time',
    stages: [[0, 'Starch: a long chain of sugar units, too big to absorb.'], [0.25, 'The enzyme amylase cuts the chain.'],
      [0.55, 'Small glucose molecules are left.'], [0.8, 'They pass through the gut wall into the blood.']],
    art: () => {
      const units = [60, 92, 124, 156, 188, 220];
      return `
        <rect x="20" y="118" width="280" height="12" fill="#f29a9a"/><rect x="20" y="130" width="280" height="40" fill="#b83a3a" fill-opacity=".6"/>${text(296, 158, 'blood', 'sc-tiny', 'end')}${text(24, 112, 'gut wall', 'sc-tiny', 'start')}
        <line x1="60" y1="60" x2="220" y2="60" stroke="#c9a227" stroke-width="5" style="${hide(0.3, 0.5)}"/>
        ${units.map((x, i) => `<g style="${path([[0.3, 0.55, (i - 2.5) * 8], [0.75, 1, 0, 90]])}"><path d="M${x} 50 l9 5 v10 l-9 5 l-9 -5 v-10z" fill="${SUGAR}" stroke="#c9a227" stroke-width="2"/></g>`).join('')}
        <g transform="translate(40 30)"><g style="${move(0.2, 0.55, 190)};${hide(0.6, 0.7)}"><path d="M0 0 L16 -9 A18 18 0 1 0 16 9 Z" fill="#9b6bcf"/></g></g>
        <g style="${between(0.2, 0.3, 0.6, 0.7)}">${text(70, 18, 'amylase')}</g>
        <g style="${show(0.5, 0.6)}">${text(250, 30, 'glucose', 'sc-tiny')}</g>`;
    },
  },
  inheritance: {
    title: 'Passing on alleles: Bb × Bb', control: 'Time',
    stages: [[0, 'Each parent has two alleles for the gene: B and b.'], [0.25, 'Each child gets one allele from each parent.'],
      [0.55, 'There are four equally likely combinations.'], [0.8, 'One in four is bb, so it shows the recessive trait.']],
    art: () => {
      const box = (x, y, label, on = '') => `<rect x="${x}" y="${y}" width="44" height="34" rx="6" fill="#1f4a5c" stroke="${on || '#5c8a9b'}" stroke-width="${on ? 3 : 1.5}"/>${text(x + 22, y + 23, label)}`;
      return `${text(80, 26, 'parent 1')}${text(80, 50, 'B  b', 'sc-big')}${text(240, 26, 'parent 2')}${text(240, 50, 'B  b', 'sc-big')}
        <g transform="translate(116 66)">
          <g style="${show(0.2, 0.35)}">${text(22, 0, 'B', 'sc-tiny')}${text(66, 0, 'b', 'sc-tiny')}${text(-10, 26, 'B', 'sc-tiny')}${text(-10, 64, 'b', 'sc-tiny')}</g>
          <g style="${show(0.35, 0.45)}">${box(0, 6, 'BB')}</g><g style="${show(0.42, 0.52)}">${box(44, 6, 'Bb')}</g>
          <g style="${show(0.49, 0.59)}">${box(0, 44, 'Bb')}</g><g style="${show(0.56, 0.66)}">${box(44, 44, 'bb', '#ffe135')}</g></g>
        <g style="${show(0.8, 0.95)}">${text(160, 170, '1 in 4 is bb', 'sc-big')}</g>`;
    },
  },

  // ── English ──
  'paragraph-burger': {
    title: 'Building a paragraph', control: 'Build',
    stages: [[0, 'Start with the topic sentence: the main idea.'], [0.25, 'Add details that back it up.'],
      [0.55, 'Every detail belongs to the topic.'], [0.8, 'Close by wrapping up the point.']],
    art: () => {
      const layer = (y, w, h, fill, label, a, rx = 8) => `<g style="${a > 0 ? show(a, a + 0.08) : ''}"><g style="${a > 0 ? drop(a, a + 0.12) : ''}"><rect x="${160 - w / 2}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>${text(160, y + h / 2 + 4, label, 'sc-dark')}</g></g>`;
      return `${layer(14, 200, 34, '#e8b057', 'Topic sentence', 0, 17)}
        ${layer(52, 190, 24, '#7ee0a8', 'Detail', 0.25)}${layer(80, 190, 24, '#ff7a5c', 'Detail', 0.38)}${layer(108, 190, 24, '#ffe135', 'Detail', 0.5)}
        ${layer(136, 200, 30, '#e8b057', 'Closing sentence', 0.8, 15)}`;
    },
  },
  inference: {
    title: 'Making an inference', control: 'Think',
    stages: [[0, 'Find a clue in the text.'], [0.3, 'Add what you already know.'],
      [0.6, 'Put the two together…'], [0.85, '…to work out an idea the text never says.']],
    art: () => `
      <g style="${move(0.6, 0.85, 50, 40)};${hide(0.82, 0.9)}"><rect x="8" y="16" width="144" height="58" rx="10" fill="#1f4a5c" stroke="#7ad3ff" stroke-width="2"/>
        ${text(80, 36, 'Clue', 'sc-tiny')}${text(80, 58, 'checks the clock 3×')}</g>
      <g style="${show(0.3, 0.45)}"><g style="${move(0.6, 0.85, -50, 40)};${hide(0.82, 0.9)}"><rect x="168" y="16" width="144" height="58" rx="10" fill="#1f4a5c" stroke="#ffe135" stroke-width="2"/>
        ${text(240, 36, 'I know', 'sc-tiny')}${text(240, 58, 'worry makes us check')}</g></g>
      <g style="${show(0.82, 0.95)}"><rect x="70" y="102" width="180" height="62" rx="12" fill="#14232e" stroke="#7ee0a8" stroke-width="3"/>
        ${text(160, 124, 'Inference', 'sc-tiny')}${text(160, 148, 'Ben may be anxious', 'sc-big')}</g>`,
  },
  argument: {
    title: 'Building an argument', control: 'Build',
    stages: [[0, 'A claim: what you want the reader to accept.'], [0.25, 'Evidence adds weight to the claim.'],
      [0.55, 'Explaining why it matters adds more.'], [0.8, 'Finish by asking the reader to act.']],
    art: () => `
      <path d="M160 160 L146 176 H174 Z" fill="#c7a27a"/><line x1="160" y1="60" x2="160" y2="160" stroke="#c7a27a" stroke-width="5"/>
      <g style="transform-origin:160px 60px;transform:rotate(calc(${r(0.2, 0.9)} * -14deg))">
        <line x1="60" y1="60" x2="260" y2="60" stroke="#eaf4ee" stroke-width="5" stroke-linecap="round"/>
        <path d="M30 100 h60 l-8 12 h-44z" fill="#5e7380"/><line x1="60" y1="60" x2="40" y2="100" stroke="#eaf4ee"/><line x1="60" y1="60" x2="80" y2="100" stroke="#eaf4ee"/>
        <rect x="36" y="74" width="48" height="24" rx="5" fill="#ffe135"/>${text(60, 90, 'claim', 'sc-dark')}
        <g style="${show(0.25, 0.35)}"><rect x="36" y="48" width="48" height="24" rx="5" fill="#7ee0a8"/>${text(60, 64, 'evidence', 'sc-dark sc-tiny')}</g>
        <g style="${show(0.55, 0.65)}"><rect x="36" y="22" width="48" height="24" rx="5" fill="#7ad3ff"/>${text(60, 38, 'explain', 'sc-dark sc-tiny')}</g>
        <path d="M230 100 h60 l-8 12 h-44z" fill="#5e7380"/><line x1="260" y1="60" x2="240" y2="100" stroke="#eaf4ee"/><line x1="260" y1="60" x2="280" y2="100" stroke="#eaf4ee"/>
        ${text(260, 126, 'doubt', 'sc-tiny')}</g>
      <g style="${show(0.8, 0.95)}"><rect x="190" y="18" width="116" height="30" rx="15" fill="#ff7a5c"/>${text(248, 38, 'So please…', 'sc-dark')}</g>`,
  },
  'word-swap': {
    title: 'Swapping one word', control: 'Swap',
    stages: [[0, 'A plain verb: “The rain fell on the roof.”'], [0.3, 'Swap in a more vivid verb…'],
      [0.6, '“The rain drummed on the roof.” Now you can hear it.'], [0.85, 'One word changes what the reader sees and hears.']],
    art: () => `
      <path d="M40 110 L160 50 L280 110 Z" fill="#8b6b4a"/><rect x="70" y="110" width="180" height="50" fill="#5e7380"/>
      <g style="opacity:calc(.35 + ${r(0.4, 0.8)} * .65)">${[50, 90, 130, 170, 210, 250, 290].map((x, i) => `<g class="sc-fall" style="--d:${(i * 0.21).toFixed(2)}s"><line x1="${x}" y1="0" x2="${x - 4}" y2="14" stroke="${WATER}" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</g>
      <g style="${show(0.55, 0.75)}" stroke="#ffe135" stroke-width="3" fill="none">${[0, 1, 2].map(i => `<path d="M${120 + i * 40} 40 q6 -8 12 0 q6 8 12 0"/>`).join('')}</g>
      <g style="${hide(0.3, 0.45)}"><text x="160" y="176" class="sc-label sc-big" text-anchor="middle">The rain <tspan class="sc-plain">fell</tspan> on the roof.</text></g>
      <g style="${show(0.4, 0.55)}"><text x="160" y="176" class="sc-label sc-big" text-anchor="middle">The rain <tspan fill="#ffe135">drummed</tspan> on the roof.</text></g>`,
  },

  // ── Maths ──
  regroup: {
    title: 'Ten ones make a ten', control: 'Group',
    stages: [[0, 'Ten single ones.'], [0.3, 'Slide them together…'], [0.6, '…ten ones make one ten.'], [0.85, 'Swap them for a ten-rod.']],
    art: () => `
      ${Array.from({ length: 10 }, (_, i) => {
        const x = 30 + i * 27, y = 60 + (i * 14) % 30;
        return `<g style="${hide(0.8, 0.9)}"><g style="${move(0.25, 0.6, 153 - x, 41 + i * 12 - y)}"><rect x="${x}" y="${y}" width="18" height="11" rx="2" fill="#ff7a5c" stroke="#c4563b" stroke-width="2"/></g></g>`;
      }).join('')}
      <g style="${show(0.82, 0.95)}"><rect x="152" y="40" width="20" height="120" rx="3" fill="#ffe135" stroke="#c9ac00" stroke-width="2"/>${Array.from({ length: 9 }, (_, i) => `<line x1="152" y1="${52 + i * 12}" x2="172" y2="${52 + i * 12}" stroke="#c9ac00"/>`).join('')}</g>
      <g style="${show(0.82, 0.95)}">${text(200, 104, '= 1 ten', 'sc-big', 'start')}</g>`,
  },
  share: {
    title: 'Sharing 12 into 3 equal groups', control: 'Deal',
    stages: [[0, 'Twelve oranges to share between three baskets.'], [0.15, 'Deal one to each basket in turn.'],
      [0.55, 'Keep going round until none are left.'], [0.92, 'Four in each basket: 12 ÷ 3 = 4.']],
    art: () => {
      const baskets = [70, 160, 250];
      const oranges = Array.from({ length: 12 }, (_, i) => {
        const b = i % 3, slot = Math.floor(i / 3);
        const from = [146 + (i % 4) * 9, 30 + Math.floor(i / 4) * 10];
        const to = [baskets[b] - 15 + (slot % 2) * 30, 126 - Math.floor(slot / 2) * 16];
        const a = 0.1 + i * 0.065;
        return `<g style="${move(a, a + 0.08, to[0] - from[0], to[1] - from[1])}"><circle cx="${from[0]}" cy="${from[1]}" r="7" fill="#ff9d2e" stroke="#c46a12" stroke-width="1.5"/></g>`;
      });
      return `${baskets.map(x => `<path d="M${x - 36} 110 h72 l-8 40 h-56z" fill="#c7a27a" stroke="#8b6b4a" stroke-width="2"/>`).join('')}${oranges.join('')}
        <g style="${show(0.9, 1)}">${baskets.map(x => text(x, 170, '4', 'sc-big')).join('')}</g>`;
    },
  },
};

export const SCENE_NAMES = Object.keys(SCENES);
const esc = value => String(value).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const clamp01 = value => Math.min(1, Math.max(0, Number(value) || 0));

/** The caption for a moment in a scene. */
export function stageAt(scene, t) {
  let caption = scene.stages[0][1];
  for (const [from, line] of scene.stages) if (t + 1e-6 >= from) caption = line;
  return caption;
}

const DEFS = '<defs><linearGradient id="sc-ph"><stop offset="0" stop-color="#e2453c"/><stop offset=".5" stop-color="#3fbf6f"/><stop offset="1" stop-color="#8a55e0"/></linearGradient></defs>';

/** Just the picture, for a thumbnail: it fills its box. */
export function sceneThumb(name, at = 0.85) {
  const scene = SCENES[name];
  if (!scene) return '';
  return `<svg class="scene-svg scene-thumb" style="--t:${clamp01(at)}" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${DEFS}<rect class="sc-stage" width="320" height="180"/>${scene.art()}</svg>`;
}

/** Markup for one scene; `still` drops the controls for a fixed picture at `at`. */
export function renderScene({ name, at = 0, still = false, steps } = {}) {
  const scene = SCENES[name];
  if (!scene) return '';
  const t = clamp01(at);
  const caption = stageAt(scene, t);
  return `<figure class="scene${still ? ' still' : ''}" data-scene="${name}" style="--t:${t}" role="group" aria-label="${esc(scene.title)}"${steps ? ` data-steps="${steps}"` : ''}>
    <svg class="scene-svg" viewBox="0 0 320 180" aria-hidden="true" focusable="false">
      ${DEFS}
      <rect class="sc-stage" width="320" height="180" rx="14"/>${scene.art()}
    </svg>
    <figcaption class="scene-cap"${still ? '' : ' aria-live="polite"'}>${esc(caption)}</figcaption>
    ${still ? '' : `<div class="scene-ctl">
      <button type="button" class="scene-play" data-scene-play aria-label="Play: ${esc(scene.title)}"><span aria-hidden="true">▶</span></button>
      <label class="scene-range"><span>${esc(scene.control)}</span>
        <input type="range" min="0" max="100" step="1" value="${Math.round(t * 100)}" aria-valuetext="${esc(caption)}"></label>
    </div>`}
  </figure>`;
}

/* ---------- behaviour: one set of listeners for every scene on the page ---------- */

const running = new WeakMap();
const steps = figure => {
  const list = figure.nextElementSibling;
  return figure.dataset.steps && list?.matches('ol') ? [...list.children] : [];
};

export function setScene(figure, value) {
  const scene = SCENES[figure.dataset.scene];
  if (!scene) return;
  const t = clamp01(value);
  figure.style.setProperty('--t', String(t));
  const caption = stageAt(scene, t);
  const cap = figure.querySelector('.scene-cap');
  if (cap && cap.textContent !== caption) cap.textContent = caption;
  const input = figure.querySelector('input[type="range"]');
  if (input) {
    if (+input.value !== Math.round(t * 100)) input.value = String(Math.round(t * 100));
    input.setAttribute('aria-valuetext', caption);
  }
  const items = steps(figure);
  if (items.length) {
    const on = Math.round(t * (items.length - 1));
    items.forEach((item, index) => item.classList.toggle('on', index === on));
  }
}

function stop(figure) {
  const job = running.get(figure);
  if (job) cancelAnimationFrame(job);
  running.delete(figure);
  const play = figure.querySelector('.scene-play');
  if (play) { play.classList.remove('playing'); play.firstElementChild.textContent = '▶'; }
}

function play(figure) {
  if (running.has(figure)) return stop(figure);
  const scene = SCENES[figure.dataset.scene];
  let t = clamp01(parseFloat(figure.style.getPropertyValue('--t')));
  // With reduced motion the button steps to the next stage instead of animating.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const next = scene.stages.find(([from]) => from > t + 1e-6);
    return setScene(figure, next ? next[0] : 0);
  }
  if (t >= 0.999) t = 0;
  const button = figure.querySelector('.scene-play');
  button.classList.add('playing');
  button.firstElementChild.textContent = '❚❚';
  let last = performance.now();
  const tick = now => {
    if (!figure.isConnected) return running.delete(figure);
    t = Math.min(1, t + (now - last) / 5200);
    last = now;
    setScene(figure, t);
    if (t >= 1) return stop(figure);
    running.set(figure, requestAnimationFrame(tick));
  };
  running.set(figure, requestAnimationFrame(tick));
}

if (typeof document !== 'undefined' && !globalThis.__luminoScenes) {
  globalThis.__luminoScenes = true;
  document.addEventListener('input', event => {
    const input = event.target.closest?.('.scene input[type="range"]');
    if (!input) return;
    const figure = input.closest('.scene');
    stop(figure);
    setScene(figure, input.value / 100);
  });
  document.addEventListener('click', event => {
    const button = event.target.closest?.('[data-scene-play]');
    if (button) return play(button.closest('.scene'));
    // Steps of a worked example jump the scene to their stage.
    const item = event.target.closest?.('.scene[data-steps] + ol > li');
    if (item) {
      const figure = item.parentElement.previousElementSibling;
      const items = steps(figure);
      stop(figure);
      setScene(figure, items.length > 1 ? items.indexOf(item) / (items.length - 1) : 1);
    }
  });
}
