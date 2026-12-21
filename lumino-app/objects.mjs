// Bright, everyday objects drawn as SVG symbols: fruit, sweets, plates, frogs, batteries, leaves…
// One sprite is added to the page once; each object is then a tiny <svg><use/></svg>, so hundreds stay cheap.
// Every symbol uses a 64 × 64 box, a dark outline, a glossy gradient and a highlight.
// An object with a picture in art-manifest.mjs (cut from an art sheet by scripts/cut-sheets.py) shows that instead.
import { PICTURES } from './art-manifest.mjs?v=107';

const INK = '#3B2417';
const line = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const shine = (x, y, rx = 6, ry = 3.5, r = -30) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
const leaf = (x, y, r = -30, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0c6-8 16-9 20-6-3 7-12 11-20 6z" fill="url(#og-leaf)" ${line}/>`;

const gradients = `
  <radialGradient id="og-mango" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFE45C"/><stop offset=".55" stop-color="#FFAA2B"/><stop offset="1" stop-color="#F0533A"/></radialGradient>
  <radialGradient id="og-orange" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFC266"/><stop offset=".6" stop-color="#FF8A1F"/><stop offset="1" stop-color="#E5600B"/></radialGradient>
  <radialGradient id="og-apple" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF8A8A"/><stop offset=".55" stop-color="#F0313F"/><stop offset="1" stop-color="#B01430"/></radialGradient>
  <radialGradient id="og-lemon" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF9A8"/><stop offset=".6" stop-color="#FFE135"/><stop offset="1" stop-color="#E0B500"/></radialGradient>
  <linearGradient id="og-banana" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF27A"/><stop offset="1" stop-color="#F5C400"/></linearGradient>
  <linearGradient id="og-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7BE36B"/><stop offset="1" stop-color="#1F9E4A"/></linearGradient>
  <radialGradient id="og-pink" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFB3E1"/><stop offset="1" stop-color="#E8399E"/></radialGradient>
  <radialGradient id="og-dough" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#FFE0A3"/><stop offset=".7" stop-color="#E9A449"/><stop offset="1" stop-color="#B86E22"/></radialGradient>
  <radialGradient id="og-gold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF4B0"/><stop offset=".6" stop-color="#FFC928"/><stop offset="1" stop-color="#C98A00"/></radialGradient>
  <linearGradient id="og-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7A35E"/><stop offset="1" stop-color="#A9612A"/></linearGradient>
  <linearGradient id="og-burlap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2D29B"/><stop offset="1" stop-color="#C79A5B"/></linearGradient>
  <radialGradient id="og-frog" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#A6F56B"/><stop offset=".7" stop-color="#3CC94B"/><stop offset="1" stop-color="#1E8A3A"/></radialGradient>
  <radialGradient id="og-blue" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#B8EBFF"/><stop offset=".6" stop-color="#3BB4FF"/><stop offset="1" stop-color="#1665D8"/></radialGradient>
  <radialGradient id="og-purple" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#E3C4FF"/><stop offset=".6" stop-color="#A45CFF"/><stop offset="1" stop-color="#6A1FD1"/></radialGradient>
  <radialGradient id="og-grey" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#C9D3DC"/><stop offset="1" stop-color="#8797A6"/></radialGradient>
  <radialGradient id="og-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF8B0"/><stop offset=".7" stop-color="#FFD21F"/><stop offset="1" stop-color="#FF9F1C"/></radialGradient>
  <radialGradient id="og-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF9C4"/><stop offset=".5" stop-color="#FFE45C" stop-opacity=".8"/><stop offset="1" stop-color="#FFE45C" stop-opacity="0"/></radialGradient>
  <linearGradient id="og-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF7A6B"/><stop offset="1" stop-color="#D62F3C"/></linearGradient>
  <linearGradient id="og-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DF5D0"/><stop offset="1" stop-color="#16A88A"/></linearGradient>
  <linearGradient id="og-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D9F4FF" stop-opacity=".9"/><stop offset=".5" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset="1" stop-color="#BDE6FA" stop-opacity=".9"/></linearGradient>
  <radialGradient id="og-ice" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#C6F1FF"/><stop offset="1" stop-color="#7CCBEB"/></radialGradient>`;

// name → symbol body (64 × 64 unless noted).
const ART = {
  mango: `<path d="M44 12c10 6 14 20 8 32-6 12-22 16-34 12C8 52 4 42 9 36c4-5 11-4 16-8 6-5 8-12 12-15 2-1 5-1 7-1z" fill="url(#og-mango)" ${line}/>
    <path d="M44 12c0-4 2-7 5-8" fill="none" ${line}/>${leaf(47, 6, -10, .8)}${shine(40, 24, 6, 3, -60)}`,
  orange: `<circle cx="32" cy="35" r="22" fill="url(#og-orange)" ${line}/>
    <g fill="#E5600B" opacity=".45"><circle cx="40" cy="42" r="1.2"/><circle cx="26" cy="46" r="1.2"/><circle cx="44" cy="30" r="1.2"/><circle cx="33" cy="50" r="1.2"/></g>
    <path d="M32 13v-4" ${line}/>${leaf(32, 11, -25)}${shine(24, 25)}`,
  apple: `<path d="M32 18c-8-6-22-3-22 14 0 14 10 24 17 24 3 0 4-2 5-2s2 2 5 2c7 0 17-10 17-24 0-17-14-20-22-14z" fill="url(#og-apple)" ${line}/>
    <path d="M32 18c0-5 1-8 3-11" fill="none" ${line}/>${leaf(34, 12, -15, .85)}${shine(21, 28)}`,
  banana: `<path d="M9 22c4 22 22 33 46 26 3-1 3-5 0-5-20 4-33-6-39-23-1-3-7-2-7 2z" fill="url(#og-banana)" ${line}/>
    <path d="M16 22c6 14 17 21 31 22" fill="none" stroke="#D9A400" stroke-width="2"/>
    <path d="M8 21l2-6 5 3z" fill="#6B4A1E" ${line}/><circle cx="56" cy="45.5" r="2" fill="#6B4A1E"/>`,
  lemon: `<path d="M8 34c4-12 16-20 28-19 12 1 20 8 22 18-4 12-16 20-28 19S9 44 8 34z" fill="url(#og-lemon)" ${line}/>
    <path d="M58 33l4-1M8 34l-4 1" ${line}/>${shine(26, 24)}`,
  sweet: `<path d="M18 32L5 22v20z" fill="#7DF5D0" ${line}/><path d="M46 32l13-10v20z" fill="#7DF5D0" ${line}/>
    <circle cx="32" cy="32" r="15" fill="url(#og-pink)" ${line}/>
    <path d="M22 24c6 4 10 12 10 22M30 18c6 5 9 13 9 26" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/>${shine(26, 25, 4, 2.5)}`,
  mandazi: `<path d="M8 50L30 12c1-2 3-2 4 0l22 38c1 2 0 4-2 4H10c-2 0-3-2-2-4z" fill="url(#og-dough)" ${line}/>
    <g fill="#fff" opacity=".85"><circle cx="30" cy="30" r="1.4"/><circle cx="24" cy="42" r="1.4"/><circle cx="38" cy="40" r="1.4"/><circle cx="33" cy="47" r="1.2"/><circle cx="43" cy="48" r="1.2"/></g>${shine(26, 26, 5, 2.5, -60)}`,
  chapati: `<circle cx="32" cy="32" r="27" fill="url(#og-dough)" ${line}/>
    <g fill="#9A5A1E" opacity=".55"><circle cx="22" cy="24" r="3"/><circle cx="40" cy="20" r="2"/><circle cx="44" cy="38" r="3.5"/><circle cx="26" cy="44" r="2.5"/><circle cx="34" cy="32" r="1.6"/></g>${shine(22, 18, 7, 3)}`,
  coin: `<circle cx="32" cy="32" r="24" fill="url(#og-gold)" ${line}/><circle cx="32" cy="32" r="17" fill="none" stroke="#C98A00" stroke-width="2.5"/>
    <text x="32" y="38" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="15" fill="#8A5A00">KSh</text>${shine(23, 20)}`,
  egg: `<path d="M32 8c-11 0-20 18-20 30 0 11 9 18 20 18s20-7 20-18C52 26 43 8 32 8z" fill="#FFF5E6" ${line}/>${shine(25, 22, 5, 8, 15)}`,
  basket: `<path d="M13 27C13 1 51 1 51 27" fill="none" stroke="${INK}" stroke-width="7"/><path d="M13 27C13 1 51 1 51 27" fill="none" stroke="#D9924E" stroke-width="3.6"/><path d="M13 27C13 1 51 1 51 27" fill="none" stroke="#FBD9A0" stroke-width="1.6" stroke-dasharray="2.4 2.6"/>
    <ellipse cx="32" cy="27" rx="28" ry="6.5" fill="#6B3A16" ${line}/><path d="M7 28c8 5 42 5 50 0" fill="none" stroke="#8F5524" stroke-width="2"/>
    <path d="M4 28c4 4 14 6 28 6s24-2 28-6l-6 25c-2 5-10 7-22 7s-20-2-22-7z" fill="url(#og-wood)" ${line}/>
    <g fill="none" stroke="#7C4316" stroke-width="1.5" opacity=".75"><path d="M7 38c14 5 36 5 50 0M9 45c13 5 33 5 46 0M11 52c12 5 30 5 42 0"/><path d="M14 33l4 24M22 34l3 25M32 34.5v25M42 34l-3 25M50 33l-4 24"/></g>
    <g fill="#F7CB8D" opacity=".75"><path d="M16 36.5l5 .9.6 3.2-5-.9zM27 38h4v3.5h-4zM37 38l4-.4-.4 3.4-4 .4zM47 36.6l4-1.2-.9 3.4-4 1zM19 44l4.5.8.5 3-4.5-.8zM34 45h4l-.4 3.2h-3.6zM44 44l4-1-.8 3.2-4 1zM28 52h4v3h-4zM38 51.5l4-.6-.6 3-4 .5z"/></g>
    <path d="M4 28c4 4 14 6 28 6s24-2 28-6" fill="none" stroke="${INK}" stroke-width="6.5" stroke-linecap="round"/><path d="M4 28c4 4 14 6 28 6s24-2 28-6" fill="none" stroke="#E7A35E" stroke-width="3.4" stroke-linecap="round"/><path d="M4 28c4 4 14 6 28 6s24-2 28-6" fill="none" stroke="#FFE2B0" stroke-width="1.3" stroke-dasharray="3 3" stroke-linecap="round"/>`,
  plate: `<ellipse cx="32" cy="38" rx="29" ry="15" fill="#E8F4FF" ${line}/><ellipse cx="32" cy="36" rx="19" ry="8.5" fill="#fff" stroke="#9FC7EB" stroke-width="2.5"/>
    <ellipse cx="32" cy="38" rx="26" ry="12.5" fill="none" stroke="#3BB4FF" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>`,
  crate: `<rect x="6" y="14" width="52" height="42" rx="3" fill="url(#og-wood)" ${line}/>
    <path d="M6 28h52M6 42h52" stroke="${INK}" stroke-width="2.2"/><path d="M8 16l48 38M56 16L8 54" stroke="#7C4316" stroke-width="2.5" opacity=".4"/>
    <circle cx="18" cy="11" r="6" fill="url(#og-mango)" ${line}/><circle cx="31" cy="9" r="6" fill="url(#og-mango)" ${line}/><circle cx="44" cy="11" r="6" fill="url(#og-mango)" ${line}/>`,
  bag: `<path d="M18 18c-8 8-12 20-10 30 1 6 6 9 12 9h24c6 0 11-3 12-9 2-10-2-22-10-30z" fill="url(#og-burlap)" ${line}/>
    <path d="M20 18l-4-8h32l-4 8z" fill="#E2BC7E" ${line}/><path d="M18 18h28" stroke="#C0392B" stroke-width="4" stroke-linecap="round"/>${shine(20, 32, 4, 7, 10)}`,
  box: `<path d="M6 24l26-10 26 10v28L32 62 6 52z" fill="#D9A066" ${line}/><path d="M6 24l26 10 26-10M32 34v28" fill="none" ${line}/>
    <path d="M6 24L0 14l26-8 6 8M58 24l6-10-26-8-6 8" fill="#E8B57E" ${line}/>`,
  frog: `<ellipse cx="32" cy="40" rx="22" ry="16" fill="url(#og-frog)" ${line}/>
    <circle cx="20" cy="22" r="8" fill="url(#og-frog)" ${line}/><circle cx="44" cy="22" r="8" fill="url(#og-frog)" ${line}/>
    <circle cx="20" cy="21" r="4.5" fill="#fff" ${line}/><circle cx="44" cy="21" r="4.5" fill="#fff" ${line}/>
    <circle cx="21" cy="21" r="2" fill="${INK}"/><circle cx="45" cy="21" r="2" fill="${INK}"/>
    <path d="M22 40c6 5 14 5 20 0" fill="none" ${line}/><circle cx="16" cy="38" r="3" fill="#FF8FB1" opacity=".7"/><circle cx="48" cy="38" r="3" fill="#FF8FB1" opacity=".7"/>`,
  lilypad: `<path d="M32 50c-16 0-28-6-28-13s12-13 28-13c4 0 8 0 11 1l-7 12 18-8c4 2 6 5 6 8 0 7-12 13-28 13z" fill="url(#og-leaf)" ${line}/>
    <path d="M14 37h14M20 44l10-5" stroke="#16803A" stroke-width="2" opacity=".6"/>`,
  cart: `<path d="M6 18h44l-4 22H12z" fill="url(#og-red)" ${line}/><path d="M50 18l6-8h6" fill="none" ${line}/>
    <circle cx="18" cy="50" r="7" fill="#2B3F52" ${line}/><circle cx="40" cy="50" r="7" fill="#2B3F52" ${line}/><circle cx="18" cy="50" r="2.5" fill="#FFE135"/><circle cx="40" cy="50" r="2.5" fill="#FFE135"/>${shine(18, 25, 6, 2.5, 0)}`,
  bike: `<circle cx="14" cy="44" r="11" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="44" r="11" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M14 44l12-18h18l6 18M26 26l8 18 10-18M24 20h8M44 26l-2-8h6" fill="none" stroke="#3BB4FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="44" r="2.5" fill="#FFE135"/><circle cx="50" cy="44" r="2.5" fill="#FFE135"/>`,
  runner: `<circle cx="38" cy="10" r="7" fill="#8A5230" ${line}/>
    <path d="M34 20l-8 16 10 6-6 16M26 36l-12 6M34 22l10 10 8-4M33 22l-11 4-6 8" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M34 20l-8 16 10 6-6 16M26 36l-12 6M34 22l10 10 8-4M33 22l-11 4-6 8" fill="none" stroke="#FF7A5C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  ball: `<circle cx="32" cy="32" r="22" fill="url(#og-blue)" ${line}/><path d="M12 26c12 6 28 6 40 0M18 48c8-10 20-12 34-8" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>${shine(24, 20)}`,
  parcel: `<rect x="8" y="14" width="48" height="40" rx="3" fill="#D9A066" ${line}/><path d="M32 14v40M8 30h48" stroke="#C0392B" stroke-width="5"/><path d="M26 10c-4-6 6-6 6 4 0-10 10-10 6-4" fill="none" stroke="#C0392B" stroke-width="3"/>`,
  battery: `<rect x="8" y="20" width="44" height="24" rx="4" fill="url(#og-teal)" ${line}/><rect x="52" y="27" width="6" height="10" rx="2" fill="#C9D3DC" ${line}/>
    <rect x="8" y="20" width="14" height="24" rx="4" fill="#2B3F52" ${line}/><path d="M34 32h8M38 28v8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  bulb: `<path d="M32 6c-12 0-20 9-20 19 0 8 5 12 8 16 1 2 2 4 2 7h20c0-3 1-5 2-7 3-4 8-8 8-16 0-10-8-19-20-19z" fill="url(#og-glass)" ${line}/>
    <path d="M26 46c0-8-2-12 6-18 8 6 6 10 6 18" fill="none" stroke="#8797A6" stroke-width="2"/><rect x="22" y="48" width="20" height="10" rx="2" fill="#C9D3DC" ${line}/><path d="M22 52h20" stroke="${INK}" stroke-width="1.5"/>`,
  'bulb-on': `<circle cx="32" cy="26" r="30" fill="url(#og-glow)"/><path d="M32 6c-12 0-20 9-20 19 0 8 5 12 8 16 1 2 2 4 2 7h20c0-3 1-5 2-7 3-4 8-8 8-16 0-10-8-19-20-19z" fill="url(#og-sun)" ${line}/>
    <path d="M26 46c0-8-2-12 6-18 8 6 6 10 6 18" fill="none" stroke="#fff" stroke-width="2"/><rect x="22" y="48" width="20" height="10" rx="2" fill="#C9D3DC" ${line}/>${shine(24, 16)}`,
  wire: `<path d="M6 40c10-20 18 8 26-8s18-12 26 4" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M6 40c10-20 18 8 26-8s18-12 26 4" fill="none" stroke="#FF7A5C" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="6" cy="40" r="3.5" fill="#FFC928" ${line}/><circle cx="58" cy="36" r="3.5" fill="#FFC928" ${line}/>`,
  switch: `<rect x="6" y="38" width="52" height="14" rx="4" fill="#2B3F52" ${line}/><circle cx="16" cy="38" r="4" fill="#FFC928" ${line}/><circle cx="48" cy="38" r="4" fill="#FFC928" ${line}/>
    <path d="M16 38l28-18" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M16 38l28-18" stroke="#C9D3DC" stroke-width="3" stroke-linecap="round"/>`,
  soap: `<rect x="8" y="22" width="48" height="28" rx="12" fill="url(#og-pink)" ${line}/><circle cx="20" cy="16" r="5" fill="url(#og-glass)" ${line}/><circle cx="32" cy="10" r="3.5" fill="url(#og-glass)" ${line}/><circle cx="44" cy="15" r="4" fill="url(#og-glass)" ${line}/>${shine(22, 30, 8, 3, 0)}`,
  ice: `<path d="M12 24l20-10 20 10v22L32 56 12 46z" fill="url(#og-ice)" ${line}/><path d="M12 24l20 10 20-10M32 34v22" fill="none" stroke="#7CCBEB" stroke-width="2.2"/>${shine(22, 28, 5, 2.5, 30)}`,
  candle: `<path d="M32 4c6 8 6 14 0 18-6-4-6-10 0-18z" fill="url(#og-sun)" ${line}/><path d="M32 22v6" ${line}/>
    <rect x="22" y="28" width="20" height="30" rx="3" fill="#F5F0FF" ${line}/><path d="M24 30c0 6 4 6 4 12" fill="none" stroke="#DCCFF7" stroke-width="3"/>`,
  'fried-egg': `<path d="M10 36c-4-12 8-22 18-18 6-8 22-6 24 6 8 4 6 18-4 20-6 8-20 8-26 2-8 2-14-4-12-10z" fill="#fff" ${line}/><circle cx="32" cy="34" r="9" fill="url(#og-gold)" ${line}/>${shine(29, 30, 3, 2)}`,
  sugar: `<path d="M14 24l18-8 18 8v20l-18 8-18-8z" fill="#fff" ${line}/><path d="M14 24l18 8 18-8M32 32v20" fill="none" stroke="#C9D3DC" stroke-width="2.2"/>`,
  beaker: `<path d="M16 8h32M20 8v40c0 6 4 10 12 10s12-4 12-10V8" fill="url(#og-glass)" ${line}/><path d="M21 34h22v14c0 5-4 8-11 8s-11-3-11-8z" style="fill:var(--liquid,#A45CFF);transition:fill .4s" opacity=".85"/>
    <path d="M24 18h6M24 26h6" stroke="#8797A6" stroke-width="2"/>`,
  drop: `<path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0c0-10-10-20-18-34z" fill="url(#og-purple)" ${line}/>${shine(24, 38, 4, 7, 20)}`,
  water: `<path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0c0-10-10-20-18-34z" fill="url(#og-blue)" ${line}/>${shine(24, 38, 4, 7, 20)}`,
  flame: `<path d="M32 4c4 12 18 18 18 34a18 18 0 0 1-36 0c0-8 4-12 8-16 0 6 2 10 6 10 0-10-2-18 4-28z" fill="url(#og-sun)" ${line}/><path d="M32 34c4 4 8 8 6 14-2 4-10 4-12 0-2-6 4-8 6-14z" fill="#FF7A5C"/>`,
  sun: `<g stroke="#FF9F1C" stroke-width="4" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path d="M32 3v8" transform="rotate(${i * 45} 32 32)"/>`).join('')}</g>
    <circle cx="32" cy="32" r="16" fill="url(#og-sun)" ${line}/><circle cx="26" cy="30" r="1.8" fill="${INK}"/><circle cx="38" cy="30" r="1.8" fill="${INK}"/><path d="M26 37c3 3 9 3 12 0" fill="none" ${line}/>`,
  co2: `<circle cx="32" cy="32" r="24" fill="url(#og-grey)" ${line}/><text x="32" y="38" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="16" fill="#2B3F52">CO₂</text>${shine(22, 20)}`,
  o2: `<circle cx="32" cy="32" r="24" fill="url(#og-blue)" ${line}/><text x="32" y="38" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="17" fill="#fff">O₂</text>${shine(22, 20)}`,
  glucose: `<path d="M32 8l20 12v24L32 56 12 44V20z" fill="url(#og-gold)" ${line}/><text x="32" y="37" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="11" fill="#8A5A00">sugar</text>`,
  leaf: `<path d="M8 54C8 26 26 8 58 8c0 30-18 48-46 48z" fill="url(#og-leaf)" ${line}/><path d="M10 54L44 22M24 40h12M32 32l-2-10" fill="none" stroke="#16803A" stroke-width="2.5" stroke-linecap="round"/>${shine(30, 22, 8, 3, -40)}`,
  nucleus: `<circle cx="32" cy="32" r="20" fill="url(#og-purple)" ${line}/><circle cx="36" cy="28" r="6" fill="#6A1FD1" opacity=".7"/>${shine(24, 22)}`,
  chloroplast: `<ellipse cx="32" cy="32" rx="26" ry="14" fill="url(#og-leaf)" ${line}/><path d="M14 28h8M22 36h8M32 26h8M40 36h8" stroke="#16803A" stroke-width="4" stroke-linecap="round"/>`,
  vacuole: `<path d="M10 32c0-14 10-20 22-20s22 6 22 20-10 20-22 20-22-6-22-20z" fill="url(#og-ice)" ${line}/>${shine(22, 24, 7, 3)}`,
  wall: `<rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke="#1F9E4A" stroke-width="8"/><rect x="6" y="6" width="52" height="52" rx="8" fill="none" stroke="${INK}" stroke-width="2"/>`,
  mitochondrion: `<ellipse cx="32" cy="32" rx="26" ry="14" fill="url(#og-orange)" ${line}/><path d="M12 32c4-8 6 8 10 0s6 8 10 0 6 8 10 0 6 8 8 0" fill="none" stroke="#B84300" stroke-width="2.5"/>`,
  mouth: `<path d="M6 32c8-12 18-14 26-8 8-6 18-4 26 8-8 12-18 16-26 16S14 44 6 32z" fill="url(#og-red)" ${line}/><path d="M6 32c10 4 42 4 52 0" fill="none" ${line}/><rect x="22" y="30" width="20" height="5" rx="1" fill="#fff"/>`,
  stomach: `<path d="M22 6v10c-10 4-14 14-10 26 4 12 18 18 30 14 10-4 14-14 10-22-4-6-12-6-16-2-4 2-8 0-8-6V6" fill="url(#og-pink)" ${line}/>${shine(20, 32, 4, 7, 10)}`,
  intestine: `<path d="M10 14h44c6 0 6 10 0 10H14c-6 0-6 10 0 10h40c6 0 6 10 0 10H14c-6 0-6 10 0 10h44" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
    <path d="M10 14h44c6 0 6 10 0 10H14c-6 0-6 10 0 10h40c6 0 6 10 0 10H14c-6 0-6 10 0 10h44" fill="none" stroke="#FFB3C7" stroke-width="5.5" stroke-linecap="round"/>`,
  ruler: `<rect x="2" y="22" width="60" height="20" rx="2" fill="url(#og-gold)" ${line}/><path d="M10 22v8M18 22v5M26 22v8M34 22v5M42 22v8M50 22v5M58 22v8" stroke="${INK}" stroke-width="2"/>`,
  clock: `<circle cx="32" cy="32" r="24" fill="#fff" ${line}/><circle cx="32" cy="32" r="20" fill="none" stroke="#3BB4FF" stroke-width="3"/><path d="M32 18v14l9 6" fill="none" ${line}/>`,
  book: `<path d="M6 14c10-4 18-2 26 4 8-6 16-8 26-4v38c-10-4-18-2-26 4-8-6-16-8-26-4z" fill="#fff" ${line}/><path d="M32 18v38" ${line}/><path d="M12 24h14M12 30h14M38 24h14M38 30h14M12 36h10" stroke="#9DB3BD" stroke-width="2"/>`,
  magnifier: `<circle cx="26" cy="26" r="16" fill="url(#og-glass)" stroke="${INK}" stroke-width="5"/><path d="M38 38l18 18" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M38 38l18 18" stroke="#C0392B" stroke-width="5" stroke-linecap="round"/>${shine(20, 20)}`,
  tick: `<circle cx="32" cy="32" r="24" fill="url(#og-teal)" ${line}/><path d="M20 33l8 8 16-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${shine(23, 20)}`,
  cross: `<circle cx="32" cy="32" r="24" fill="url(#og-red)" ${line}/><path d="M23 23l18 18M41 23L23 41" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${shine(23, 20)}`,
  pencil: `<path d="M12 52l4-14 30-30 10 10-30 30z" fill="url(#og-gold)" ${line}/><path d="M42 12l10 10" stroke="${INK}" stroke-width="2.6"/><path d="M46 8l4-4 10 10-4 4z" fill="#FF8FB1" ${line}/><path d="M12 52l4-14 10 10z" fill="#F2D29B" ${line}/><path d="M12 52l2-6 4 4z" fill="${INK}"/>`,
  speech: `<path d="M8 14c0-4 3-7 7-7h34c4 0 7 3 7 7v22c0 4-3 7-7 7H28l-12 12v-12h-1c-4 0-7-3-7-7z" fill="#fff" ${line}/><circle cx="22" cy="25" r="3" fill="#3BB4FF"/><circle cx="32" cy="25" r="3" fill="#FF7A5C"/><circle cx="42" cy="25" r="3" fill="#FFC928"/>`,
  scale: `<path d="M32 10v42M18 56h28" ${line}/><path d="M10 20h44" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M14 20l-8 16h16zM50 20l-8 16h16z" fill="none" stroke="${INK}" stroke-width="2"/>
    <path d="M4 36a10 6 0 0 0 20 0zM40 36a10 6 0 0 0 20 0z" fill="url(#og-gold)" ${line}/><circle cx="32" cy="10" r="4" fill="url(#og-gold)" ${line}/>`,
  thermometer: `<rect x="26" y="6" width="12" height="40" rx="6" fill="#fff" ${line}/><circle cx="32" cy="50" r="9" fill="url(#og-red)" ${line}/><rect x="29.5" y="20" width="5" height="28" rx="2.5" fill="#E5484D"/>`,
  people: `<circle cx="22" cy="20" r="8" fill="#8A5230" ${line}/><circle cx="42" cy="20" r="8" fill="#E9A449" ${line}/><path d="M8 56c0-12 6-20 14-20s14 8 14 20z" fill="url(#og-blue)" ${line}/><path d="M28 56c0-12 6-20 14-20s14 8 14 20z" fill="url(#og-pink)" ${line}/>`,
  graph: `<rect x="6" y="6" width="52" height="52" rx="6" fill="#fff" ${line}/><path d="M14 14v36h36" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M16 46l10-10 8 6 14-20" fill="none" stroke="#FF7A5C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // Everyday things from the science sorts.
  clip: `<path d="M22 52V16a10 10 0 0 1 20 0v30a6 6 0 0 1-12 0V22" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M22 52V16a10 10 0 0 1 20 0v30a6 6 0 0 1-12 0V22" fill="none" stroke="#C9D3DC" stroke-width="3.4" stroke-linecap="round"/>`,
  band: `<ellipse cx="32" cy="34" rx="23" ry="14" fill="none" stroke="${INK}" stroke-width="9"/><ellipse cx="32" cy="34" rx="23" ry="14" fill="none" stroke="#FF7A5C" stroke-width="5"/><path d="M18 26c4-2 8-3 12-3" stroke="#FFD0C2" stroke-width="2" stroke-linecap="round"/>`,
  foil: `<path d="M8 20l14-8 12 6 14-6 8 12-4 14 6 12-14 8-12-6-14 4-8-12 4-12z" fill="url(#og-grey)" ${line}/><path d="M22 12l4 18 8-12M34 18l2 20 14-8M12 44l14-14 10 14" fill="none" stroke="#8797A6" stroke-width="2"/>${shine(22, 22)}`,
  stick: `<path d="M10 52L54 12M34 34l9 9" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M10 52L54 12M34 34l9 9" stroke="#C98A4A" stroke-width="5.5" stroke-linecap="round"/>`,
  nail: `<rect x="14" y="8" width="36" height="7" rx="3" fill="url(#og-grey)" ${line}/><path d="M28 15h8v32l-4 12-4-12z" fill="url(#og-grey)" ${line}/>
    <g fill="#B5541C"><circle cx="31" cy="26" r="3"/><circle cx="34" cy="36" r="2.5"/><circle cx="30.5" cy="44" r="2"/><ellipse cx="22" cy="11.5" rx="4" ry="2"/></g>`,
  gate: `<path d="M20 56V12M32 56V8M44 56V12" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M8 56V22M56 56V22M8 24h48M8 40h48" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <g fill="#C2611F"><circle cx="20" cy="42" r="3"/><circle cx="44" cy="30" r="3.5"/><circle cx="32" cy="50" r="2.5"/><circle cx="55" cy="38" r="3"/><circle cx="9" cy="30" r="2.5"/></g>`,
  butter: `<ellipse cx="32" cy="48" rx="27" ry="8" fill="url(#og-grey)" ${line}/><path d="M14 30l20-8 18 6v12l-20 8-18-6z" fill="#FFE98A" ${line}/><path d="M14 30l18 6 20-8M32 36v12" fill="none" stroke="#E0B500" stroke-width="2"/><path d="M18 42c-1 4 1 6 0 9" stroke="#FFE98A" stroke-width="3" stroke-linecap="round"/>${shine(26, 30)}`,
  bread: `<path d="M12 28c-6-10 4-20 20-20s26 10 20 20v26H12z" fill="url(#og-dough)" ${line}/><path d="M18 29c-3-6 3-13 14-13s17 7 14 13v19H18z" fill="#FFE7B0"/><path d="M22 30h20M22 38h20" stroke="#C9822F" stroke-width="2.6" stroke-linecap="round"/>`,
  bottle: `<path d="M26 6h12v10c0 4 8 6 8 14v26c0 3-2 4-4 4H22c-2 0-4-1-4-4V30c0-8 8-10 8-14z" fill="url(#og-glass)" ${line}/><path d="M20 36h24v20c0 2-1 2-2 2H22c-1 0-2 0-2-2z" fill="#F0C060" opacity=".85"/>
    <rect x="22" y="38" width="20" height="10" rx="2" fill="#fff" ${line}/><rect x="25" y="2" width="14" height="6" rx="2" fill="url(#og-red)" ${line}/>`,
  toothpaste: `<path d="M6 22h34l12 6v8l-12 6H6l3-10z" fill="#fff" ${line}/><rect x="52" y="27" width="8" height="10" rx="2" fill="url(#og-blue)" ${line}/><path d="M14 28h18" stroke="#3BB4FF" stroke-width="4" stroke-linecap="round"/><path d="M14 36h12" stroke="#FF7A6B" stroke-width="3" stroke-linecap="round"/>`,
  milk: `<path d="M16 22l6-12h20l6 12v34H16z" fill="#fff" ${line}/><path d="M16 22h32M22 10l4 12" fill="none" ${line}/><path d="M17.3 36h29.4v12H17.3z" fill="url(#og-blue)" opacity=".85"/><path d="M26 42h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  salt: `<path d="M18 26h28v28c0 2-2 4-4 4H22c-2 0-4-2-4-4z" fill="url(#og-glass)" ${line}/><path d="M20 36h24v18c0 1-1 2-2 2H22c-1 0-2-1-2-2z" fill="#fff"/><path d="M18 26c0-10 6-16 14-16s14 6 14 16z" fill="url(#og-grey)" ${line}/>
    <g fill="${INK}"><circle cx="27" cy="19" r="1.7"/><circle cx="37" cy="19" r="1.7"/><circle cx="32" cy="15" r="1.7"/></g>`,
  chalk: `<path d="M10 40l8-18 18-6 16 10 2 18-14 10-22-2z" fill="#F7F4EC" ${line}/><path d="M18 22l6 14 12-20M24 36l20 8" fill="none" stroke="#D8D2C2" stroke-width="2"/>${shine(26, 24)}`,
  powder: `<path d="M6 52c6-14 14-24 26-24s20 10 26 24z" fill="#F7F4EC" ${line}/><g fill="#D8D2C2"><circle cx="24" cy="44" r="1.6"/><circle cx="34" cy="38" r="1.6"/><circle cx="42" cy="46" r="1.6"/><circle cx="30" cy="48" r="1.4"/></g>
    <g fill="#F7F4EC" stroke="${INK}" stroke-width="1.5"><circle cx="12" cy="57" r="1.8"/><circle cx="54" cy="58" r="1.8"/><circle cx="47" cy="59" r="1.4"/></g>`,
  bus: `<rect x="4" y="14" width="56" height="32" rx="6" fill="url(#og-gold)" ${line}/><path d="M10 20h10v10H10zM24 20h10v10H24zM38 20h10v10H38zM52 20h5v16h-5z" fill="#CFF3FF" ${line}/>
    <circle cx="16" cy="47" r="6" fill="${INK}"/><circle cx="48" cy="47" r="6" fill="${INK}"/><circle cx="16" cy="47" r="2.4" fill="#C9D3DC"/><circle cx="48" cy="47" r="2.4" fill="#C9D3DC"/>`,
  car: `<path d="M6 42v-8c0-3 2-5 5-6l8-2 8-10h16l8 10 5 2c2 1 2 3 2 6v8z" fill="url(#og-red)" ${line}/><path d="M24 26l6-8h6v8zM40 26v-8h2l6 8z" fill="#CFF3FF" ${line}/>
    <circle cx="18" cy="44" r="7" fill="${INK}"/><circle cx="46" cy="44" r="7" fill="${INK}"/><circle cx="18" cy="44" r="2.6" fill="#C9D3DC"/><circle cx="46" cy="44" r="2.6" fill="#C9D3DC"/>`,
  log: `<path d="M10 24h40a8 14 0 0 1 0 28H10z" fill="url(#og-wood)" ${line}/><ellipse cx="10" cy="38" rx="8" ry="14" fill="#F2D29B" ${line}/><ellipse cx="10" cy="38" rx="4" ry="7" fill="none" stroke="#C79A5B" stroke-width="2"/><path d="M24 30h18M30 44h16" stroke="#8A5230" stroke-width="2" stroke-linecap="round"/>`,
  tyre: `<circle cx="32" cy="32" r="24" fill="${INK}"/><circle cx="32" cy="32" r="12" fill="url(#og-grey)" ${line}/><path d="M32 9v6M32 49v6M9 32h6M49 32h6M16 16l4 4M44 44l4 4M48 16l-4 4M20 44l-4 4" stroke="#6B5545" stroke-width="3"/>`,

  // ---------- pieces for the maths puzzle book ----------
  melon: `<circle cx="32" cy="34" r="24" fill="url(#og-leaf)" ${line}/><path d="M32 10c-9 12-9 36 0 48M32 10c9 12 9 36 0 48M32 10c-22 8-22 40 0 48M32 10c22 8 22 40 0 48" fill="none" stroke="#0F6B33" stroke-width="2.6"/><path d="M32 10c0-3 2-5 5-5" fill="none" ${line}/>${shine(21, 23, 6, 3.5)}`,
  pineapple: `<path d="M32 22c-3-8-10-10-14-16 8 0 11 3 12 6 0-5 1-8 2-11 1 3 2 6 2 11 1-3 4-6 12-6-4 6-11 8-14 16z" fill="url(#og-leaf)" ${line}/><ellipse cx="32" cy="42" rx="16" ry="20" fill="url(#og-gold)" ${line}/>
    <path d="M18 34l22 26M16 44l14 17M26 24l21 25M46 34L24 60M48 44L34 61M38 24L17 49" stroke="#A86A00" stroke-width="1.5" opacity=".7"/>${shine(25, 32, 4, 3)}`,
  'crate-empty': `<path d="M8 18h48l4 8H4z" fill="#6B3A16" ${line}/><path d="M4 26h56l-3 32H7z" fill="url(#og-wood)" ${line}/><path d="M5 36h54M6 47h52" stroke="${INK}" stroke-width="2.2"/><path d="M14 26l1 32M50 26l-1 32" stroke="#7C4316" stroke-width="5" opacity=".55"/>
    <path d="M18 30h24M20 41h20M22 52h18" stroke="#FBD9A0" stroke-width="1.6" stroke-linecap="round" opacity=".7"/><g fill="#C9D3DC" stroke="${INK}" stroke-width="1"><circle cx="11" cy="31" r="1.5"/><circle cx="53" cy="31" r="1.5"/><circle cx="12" cy="53" r="1.5"/><circle cx="52" cy="53" r="1.5"/></g>`,
  'coin-silver': `<circle cx="32" cy="32" r="24" fill="url(#og-grey)" ${line}/><circle cx="32" cy="32" r="17" fill="none" stroke="#8797A6" stroke-width="2.5"/>${shine(23, 20)}`,
  domino: `<rect x="2" y="16" width="60" height="32" rx="6" fill="#FFF8E6" ${line}/><path d="M32 18v28" stroke="#C9B58A" stroke-width="2.5"/>`,
  tile: `<rect x="7" y="7" width="50" height="50" rx="9" fill="url(#og-wood)" ${line}/><path d="M14 20c12-3 24 2 36-1M13 33c14 3 24-3 38 0M14 46c12-2 22 2 36-1" fill="none" stroke="#7C4316" stroke-width="1.6" opacity=".45"/>${shine(19, 15, 6, 2.5, -10)}`,
  key: `<circle cx="18" cy="24" r="12" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="18" cy="24" r="12" fill="none" stroke="#FFC928" stroke-width="5"/><path d="M27 33l27 24M46 50l6-7M39 44l6-7" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M27 33l27 24M46 50l6-7M39 44l6-7" stroke="#FFC928" stroke-width="4" stroke-linecap="round"/>`,
  padlock: `<path d="M19 30V20c0-17 26-17 26 0v10" fill="none" stroke="${INK}" stroke-width="10"/><path d="M19 30V20c0-17 26-17 26 0v10" fill="none" stroke="#C9D3DC" stroke-width="5"/><rect x="10" y="28" width="44" height="31" rx="8" fill="url(#og-gold)" ${line}/><circle cx="32" cy="41" r="4.5" fill="${INK}"/><path d="M32 42v9" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${shine(19, 35, 5, 2.5)}`,
  'padlock-open': `<path d="M19 30V16c0-17 26-17 26-2" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M19 30V16c0-17 26-17 26-2" fill="none" stroke="#C9D3DC" stroke-width="5" stroke-linecap="round"/><rect x="10" y="28" width="44" height="31" rx="8" fill="url(#og-teal)" ${line}/><path d="M22 44l7 7 14-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  chest: `<path d="M6 30c0-14 8-20 26-20s26 6 26 20z" fill="url(#og-wood)" ${line}/><rect x="6" y="30" width="52" height="27" rx="3" fill="url(#og-wood)" ${line}/><path d="M16 12v45M48 12v45" stroke="${INK}" stroke-width="7"/><path d="M16 13v43M48 13v43" stroke="#FFC928" stroke-width="3.5"/><rect x="26" y="26" width="12" height="13" rx="3" fill="url(#og-gold)" ${line}/><circle cx="32" cy="32" r="2" fill="${INK}"/>`,
  'chest-open': `<path d="M8 22c0-12 8-17 24-17s24 5 24 17z" fill="#6B3A16" ${line}/><path d="M10 34c2-10 8-8 12-12 4 4 8-2 12 1 5-4 8 2 11 2 5 0 8 4 9 9z" fill="url(#og-gold)" ${line}/><rect x="6" y="32" width="52" height="26" rx="3" fill="url(#og-wood)" ${line}/><path d="M16 33v24M48 33v24" stroke="#FFC928" stroke-width="3.5"/><rect x="26" y="30" width="12" height="11" rx="3" fill="url(#og-gold)" ${line}/>${shine(24, 27, 3, 1.5)}`,
  brush: `<path d="M58 6L34 34" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M58 6L34 34" stroke="#E7A35E" stroke-width="4.5" stroke-linecap="round"/><path d="M28 30l9 8-5 6-9-8z" fill="url(#og-grey)" ${line}/><path d="M23 36l9 8c-4 10-14 15-26 14 6-5 5-18 17-22z" fill="url(#og-blue)" ${line}/>`,
  'scale-stand': `<path d="M32 4l5 8v36h-10V12z" fill="url(#og-gold)" ${line}/><path d="M10 59c2-8 12-11 22-11s20 3 22 11z" fill="url(#og-gold)" ${line}/>`,
  'scale-beam': `<rect x="3" y="28" width="58" height="8" rx="4" fill="url(#og-gold)" ${line}/><circle cx="32" cy="32" r="3" fill="${INK}"/>`,
  'scale-pan': `<path d="M32 6L8 40M32 6l24 34M32 6v34" stroke="${INK}" stroke-width="1.8"/><path d="M4 40h56c-2 10-14 15-28 15S6 50 4 40z" fill="url(#og-gold)" ${line}/>${shine(16, 45, 6, 2, 10)}`,
  machine: `<path d="M4 8h18l-6 12v8h-6v-8z" fill="url(#og-grey)" ${line}/><rect x="8" y="24" width="42" height="32" rx="5" fill="url(#og-wood)" ${line}/><path d="M50 36h8l4 12H50z" fill="url(#og-grey)" ${line}/><circle cx="29" cy="40" r="10" fill="#FFF8E6" ${line}/><path d="M12 28h10M12 52h10M38 28h8M38 52h8" stroke="#FFC928" stroke-width="3" stroke-linecap="round"/>`,
  gear: `<g fill="url(#og-gold)" ${line}>${Array.from({ length: 8 }, (_, i) => `<rect x="27" y="4" width="10" height="12" rx="2" transform="rotate(${i * 45} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="20"/></g><circle cx="32" cy="32" r="8" fill="#FFF8E6" ${line}/>${shine(23, 22, 5, 2.5)}`,
  jug: `<path d="M14 8h30l4 6-4 6v32c0 4-3 7-7 7H21c-4 0-7-3-7-7z" fill="url(#og-glass)" ${line}/><path d="M44 22c16-4 16 22 0 20" fill="none" stroke="${INK}" stroke-width="5"/><path d="M15 34h28v18c0 4-2 6-6 6H21c-4 0-6-2-6-6z" fill="#3BB4FF" opacity=".7"/>`,
  'frog-jump': `<path d="M18 40C6 42 4 52 2 58M24 44c-8 4-10 10-12 16" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M18 40C6 42 4 52 2 58M24 44c-8 4-10 10-12 16" fill="none" stroke="#3CC94B" stroke-width="4" stroke-linecap="round"/><ellipse cx="34" cy="32" rx="20" ry="12" fill="url(#og-frog)" transform="rotate(-28 34 32)" ${line}/>
    <path d="M44 34l14 4M40 38l12 10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M44 34l14 4M40 38l12 10" stroke="#3CC94B" stroke-width="3.6" stroke-linecap="round"/><circle cx="44" cy="14" r="7" fill="url(#og-frog)" ${line}/><circle cx="45" cy="13.5" r="3.8" fill="#fff" ${line}/><circle cx="46.5" cy="13.5" r="1.7" fill="${INK}"/><path d="M46 26c4 0 7-2 9-4" fill="none" ${line}/>`,
  stone: `<path d="M4 40c0-12 12-18 28-18s28 6 28 18-12 14-28 14S4 52 4 40z" fill="url(#og-grey)" ${line}/><path d="M12 32c4-4 12-6 18-5" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M44 47c5 0 9-2 11-5" stroke="#5CBF5A" stroke-width="5" stroke-linecap="round"/>`,
  crocodile: `<path d="M2 36c8-8 14-8 22-8 4-8 10-8 12-1 10 0 20 3 26 13-6 8-16 10-28 10H14c8-2 12-4 14-7-10 1-19-1-26-7z" fill="url(#og-leaf)" ${line}/><path d="M8 38l3 4 3-4 3 4 3-4 3 4" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="30" cy="24" r="4" fill="#fff" ${line}/><circle cx="29" cy="24" r="1.8" fill="${INK}"/><path d="M40 29l3-5 4 6 4-4 3 7" fill="url(#og-leaf)" ${line}/>`,
  parrot: `<path d="M30 8c12 0 18 10 18 22 0 14-8 24-16 28-2-6-12-10-12-26 0-14 2-24 10-24z" fill="url(#og-red)" ${line}/><path d="M34 26c10 2 14 12 8 26-8-4-14-14-8-26z" fill="url(#og-blue)" ${line}/><path d="M22 14c-8 0-12 6-8 12 4-2 6-4 9-5z" fill="#FFC928" ${line}/><circle cx="29" cy="17" r="4.5" fill="#fff" ${line}/><circle cx="28.5" cy="17" r="1.9" fill="${INK}"/><path d="M32 58l4 5M30 55l-3 7" ${line}/>`,
  butterfly: `<path d="M31 30C22 8 4 10 5 24c1 10 14 12 25 10-10 2-16 8-12 16 5 8 13 0 13-12z" fill="url(#og-purple)" ${line}/><path d="M33 30C42 8 60 10 59 24c-1 10-14 12-25 10 10 2 16 8 12 16-5 8-13 0-13-12z" fill="url(#og-purple)" ${line}/><g fill="#FFE135"><circle cx="15" cy="22" r="3.5"/><circle cx="49" cy="22" r="3.5"/><circle cx="23" cy="46" r="2.5"/><circle cx="41" cy="46" r="2.5"/></g><path d="M32 22v28" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M31 22l-5-9M33 22l5-9" fill="none" ${line}/>`,
  goat: `<path d="M18 26c10-4 24-4 32 0 6 4 5 14 2 20H20c-4-6-4-14-2-20z" fill="#F7F0E4" ${line}/><path d="M36 24c8 0 16 2 16 10-6 6-14 2-16-10z" fill="#B5713A"/><path d="M22 44v14M30 46v12M42 46v12M49 44v14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M8 14c6-4 14-2 16 6l-2 12c-6 4-10 0-11-5-5 0-8-3-8-6z" fill="#B5713A" ${line}/><path d="M16 12c0-6 4-9 9-8M21 14c1-5 4-7 8-6" fill="none" ${line}/><circle cx="13" cy="19" r="1.8" fill="${INK}"/><path d="M11 28c-1 4 0 6 1 8" ${line}/>`,
  parachute: `<path d="M6 28C6 12 18 4 32 4s26 8 26 24c-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0z" fill="url(#og-red)" ${line}/><path d="M19 28C19 12 26 4 32 4s13 8 13 24c-4-4-9-4-13 0-4-4-9-4-13 0z" fill="#FFE135" ${line}/><path d="M6 28l20 18M58 28L38 46M19 28l10 18M45 28L35 46" stroke="${INK}" stroke-width="1.6"/><rect x="23" y="45" width="18" height="15" rx="2" fill="url(#og-wood)" ${line}/>`,
  'cake-round': `<circle cx="32" cy="32" r="28" fill="#FFF8F0" ${line}/><circle cx="32" cy="32" r="22" fill="none" stroke="#FF8FB1" stroke-width="4" stroke-dasharray="6 5.5" stroke-linecap="round"/>${shine(22, 20, 7, 3)}`,
  'cake-square': `<rect x="5" y="5" width="54" height="54" rx="7" fill="#FFC6DA" ${line}/><rect x="11" y="11" width="42" height="42" rx="4" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5.5" stroke-linecap="round"/>${shine(20, 18, 7, 3)}`,
  knife: `<path d="M24 36L58 12c4 8-4 22-22 28z" fill="url(#og-grey)" ${line}/><path d="M24 34l9 10-18 14c-5 2-10-3-8-8z" fill="url(#og-wood)" ${line}/><circle cx="17" cy="49" r="1.8" fill="${INK}"/>`,
  'paint-pot': `<path d="M10 20h44l-4 36c0 3-3 4-5 4H19c-3 0-5-1-5-4z" fill="url(#og-grey)" ${line}/><ellipse cx="32" cy="20" rx="22" ry="8" fill="url(#og-blue)" ${line}/><path d="M14 24c0 8 1 12 5 12s3-8 6-8 2 5 5 5" fill="#3BB4FF" ${line}/>`,
  seedling: `<path d="M8 56c4-10 14-14 24-14s20 4 24 14z" fill="#7C4316" ${line}/><path d="M32 44V24" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M32 44V24" stroke="#3CC94B" stroke-width="3" stroke-linecap="round"/><path d="M32 28C20 30 12 22 12 12c12-1 20 5 20 16z" fill="url(#og-leaf)" ${line}/><path d="M32 24c0-12 8-18 20-17 0 11-8 18-20 17z" fill="url(#og-leaf)" ${line}/>`,
  maize: `<path d="M32 4c10 8 12 28 6 46H26C20 32 22 12 32 4z" fill="url(#og-lemon)" ${line}/><path d="M26 14h12M24 21h16M23 28h18M23 35h18M24 42h16M32 6v42M27 12v36M37 12v36" stroke="#D9A400" stroke-width="1.5"/><path d="M14 28c0 16 6 26 16 32 2-10-2-24-16-32zM50 28c0 16-6 26-16 32-2-10 2-24 16-32z" fill="url(#og-leaf)" ${line}/>`,
  carrot: `<path d="M22 22c8-6 16-4 22 4-4 12-18 28-32 34-2-12 2-30 10-38z" fill="url(#og-orange)" ${line} transform="rotate(6 32 32)"/><path d="M36 24c-2-10 2-16 8-20 0 6 0 8-1 11 4-4 8-5 15-5-3 8-9 14-20 16z" fill="url(#og-leaf)" ${line}/><path d="M22 34l6 4M18 44l6 3M30 28l4 3" stroke="#C24E00" stroke-width="2" stroke-linecap="round"/>`,
  cup: `<path d="M10 14h36l-3 38c0 4-3 6-7 6H20c-4 0-7-2-7-6z" fill="url(#og-red)" ${line}/><ellipse cx="28" cy="14" rx="18" ry="5" fill="#8E1022" ${line}/><path d="M45 22c14-2 14 20-1 20" fill="none" stroke="${INK}" stroke-width="6"/><path d="M45 22c14-2 14 20-1 20" fill="none" stroke="#FF7A6B" stroke-width="2.5"/>${shine(18, 30, 2.5, 8, 5)}`,
  star: `<path d="M32 5l8.2 17.4 18.8 2.5-13.8 13.2 3.5 18.9L32 47.7 15.3 57l3.5-18.9L5 24.9l18.8-2.5z" fill="url(#og-gold)" ${line}/><path d="M32 13l5 11 12 2" fill="none" stroke="#FFF6C9" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>`,
  ribbon: `<path d="M2 22h60l-6 10 6 10H2l6-10z" fill="url(#og-blue)" ${line}/><path d="M10 27h44" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/>`,
};

export const OBJECTS = Object.keys(ART);

let added = false;
export function ensureObjects(doc = globalThis.document) {
  if (added || !doc?.body) return;
  added = true;
  const holder = doc.createElement('div');
  holder.setAttribute('aria-hidden', 'true');
  holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  holder.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><defs>${gradients}</defs>${
    Object.entries(ART).map(([name, body]) => `<symbol id="o-${name}" viewBox="0 0 64 64" overflow="visible">${body}</symbol>`).join('')}</svg>`;
  doc.body.prepend(holder);
}
if (globalThis.document) {
  if (document.body) ensureObjects();
  else document.addEventListener('DOMContentLoaded', () => ensureObjects(), { once: true });
}

const safe = name => OBJECTS.includes(name) ? name : 'orange';
const FOLDER = new URL('../assets/objects/', import.meta.url).href;
export const pictureURL = name => PICTURES[name] ? `${FOLDER}${name}.webp?v=${PICTURES[name][2]}` : null;

/** An object as a picture, or as inline SVG when it has none. `label` is read by screen readers; leave it out when the parent says it. */
export function obj(name, { label = '', className = '' } = {}) {
  const known = safe(name);
  const words = String(label).replace(/"/g, '&quot;');
  const cls = `obj obj-${known}${className ? ' ' + className : ''}`;
  const picture = pictureURL(known);
  if (picture) return `<img class="${cls} obj-picture" src="${picture}" width="${PICTURES[known][0]}" height="${PICTURES[known][1]}" alt="${words}" draggable="false" decoding="async">`;
  return `<svg class="${cls}" viewBox="0 0 64 64" ${label ? `role="img" aria-label="${words}"` : 'aria-hidden="true"'} focusable="false"><use href="#o-${known}"/></svg>`;
}

/** An object placed inside another SVG drawing. */
export function objIn(name, x, y, width, height = width, className = '') {
  const known = safe(name), picture = pictureURL(known);
  return `<${picture ? 'image' : 'use'} href="${picture ?? '#o-' + known}" ${className ? `class="${className}" ` : ''}x="${x}" y="${y}" width="${width}" height="${height}"/>`;
}
