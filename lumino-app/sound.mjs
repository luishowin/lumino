// 16-bit style sound effects and short jingles, made in the browser with Web Audio.
// No sound files: everything is square, triangle and noise voices with short envelopes, so it works offline.
// Browsers only allow sound after a tap, so the first pointerdown unlocks the audio context.

const prefs = { sfx: true, music: true };
let ctx = null, master = null, noise = null, duck = 1;

export function setSound({ sfx = prefs.sfx, music = prefs.music } = {}) {
  prefs.sfx = Boolean(sfx);
  prefs.music = Boolean(music);
}
export const soundOn = () => prefs.sfx;

function audio() {
  if (ctx) return ctx;
  const Context = globalThis.AudioContext ?? globalThis.webkitAudioContext;
  if (!Context) return null;
  ctx = new Context();
  master = ctx.createGain();
  master.gain.value = .13;
  // A gentle low-pass keeps the square waves bright but never harsh.
  const soften = ctx.createBiquadFilter();
  soften.type = 'lowpass';
  soften.frequency.value = 5200;
  master.connect(soften).connect(ctx.destination);
  return ctx;
}

export function unlock() {
  const context = audio();
  if (context?.state === 'suspended') context.resume().catch(() => {});
}

if (typeof document !== 'undefined') {
  const first = () => unlock();
  document.addEventListener('pointerdown', first, { capture: true, passive: true });
  document.addEventListener('keydown', first, { capture: true });
}

/** Lower the volume while the device voice reads aloud, so speech stays clear. */
export function duckFor(speaking) {
  duck = speaking ? .35 : 1;
  if (master && ctx) master.gain.setTargetAtTime(.13 * duck, ctx.currentTime, .05);
}

const NOTE = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
/** 'C5' → frequency in Hz. Numbers pass through. */
export function hz(note) {
  if (typeof note === 'number') return note;
  const [, name, octave] = /^([A-G]#?)(\d)$/.exec(note);
  return 440 * 2 ** ((NOTE[name] + (Number(octave) + 1) * 12 - 69) / 12);
}

function tone(freq, start, length, { type = 'square', volume = .6, slide, attack = .005, release = .06 } = {}) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(hz(freq), start);
  if (slide) osc.frequency.exponentialRampToValueAtTime(hz(slide), start + length);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + attack);
  gain.gain.setValueAtTime(volume, start + Math.max(attack, length - release));
  gain.gain.linearRampToValueAtTime(0, start + length);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + length + .02);
}

function hiss(start, length, { volume = .25, from = 3000, to = 600 } = {}) {
  if (!noise) {
    noise = ctx.createBuffer(1, ctx.sampleRate * .5, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(from, start);
  filter.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.linearRampToValueAtTime(0, start + length);
  source.connect(filter).connect(gain).connect(master);
  source.start(start);
  source.stop(start + length);
}

// Each recipe schedules notes from time t. `n` lets a sound vary, e.g. the count chirp rises with each item.
const EFFECTS = {
  tap: t => tone('A5', t, .04, { volume: .35 }),
  pick: t => tone('C5', t, .09, { slide: 'C6', volume: .4 }),
  drop: t => { tone('G4', t, .08, { slide: 'C4', type: 'triangle', volume: .9 }); hiss(t, .05, { volume: .12 }); },
  snap: t => { tone('E6', t, .03, { volume: .35 }); tone('B6', t + .03, .05, { volume: .3 }); },
  count: (t, n = 0) => { const f = hz('C5') * 2 ** (Math.min(n, 14) * 2 / 12); tone(f, t, .07, { volume: .4 }); tone(f * 2, t + .05, .06, { volume: .2 }); },
  wrong: t => { tone('E4', t, .1, { volume: .4 }); tone('C4', t + .1, .18, { volume: .4, slide: 'A3' }); },
  right: t => { tone('E6', t, .08, { volume: .4 }); tone('B6', t + .08, .2, { volume: .35, release: .15 }); },
  swish: t => hiss(t, .12, { volume: .16, from: 1200, to: 4000 }),
  node: t => ['C6', 'E6', 'G6'].forEach((n, i) => tone(n, t + i * .045, .07, { volume: .25 })),
  star: (t, n = 0) => { const f = hz('E6') * 2 ** (n * 4 / 12); tone(f, t, .07, { volume: .35 }); tone(f * 1.5, t + .06, .16, { volume: .25, release: .12 }); },
  unlock: t => ['G5', 'C6'].forEach((n, i) => tone(n, t + i * .07, .1, { volume: .3 })),
};

// Short tunes: [note or null for a rest, beats]. Lead on square, bass on triangle.
const JINGLES = {
  solved: { tempo: .11, lead: [['C5', 1], ['E5', 1], ['G5', 1], ['C6', 3]], bass: [['C3', 3], ['G3', 3]] },
  complete: {
    tempo: .13,
    lead: [['G4', 1], ['C5', 1], ['E5', 1], ['G5', 2], ['E5', 1], ['G5', 3], [null, 1],
      ['A5', 1], ['G5', 1], ['F5', 1], ['E5', 1], ['D5', 1], ['E5', 1], ['C5', 4]],
    bass: [['C3', 4], ['E3', 4], ['F3', 4], ['G3', 2], ['G2', 2], ['C3', 4]],
  },
  start: { tempo: .09, lead: [['C5', 1], ['G5', 1], ['C6', 2]], bass: [['C3', 4]] },
};

export function sfx(name, n) {
  if (!prefs.sfx || !EFFECTS[name] || !audio() || ctx.state !== 'running') return;
  EFFECTS[name](ctx.currentTime + .005, n);
}

export function jingle(name) {
  const song = JINGLES[name];
  if (!prefs.music || !song || !audio() || ctx.state !== 'running') return;
  const begin = ctx.currentTime + .02;
  for (const [part, type, volume] of [['lead', 'square', .45], ['bass', 'triangle', .9]]) {
    let t = begin;
    for (const [note, beats] of song[part]) {
      const length = beats * song.tempo;
      if (note) tone(note, t, length * .92, { type, volume, release: Math.min(.08, length / 3) });
      t += length;
    }
  }
}

export const SOUND_NAMES = Object.keys(EFFECTS);
export const JINGLE_NAMES = Object.keys(JINGLES);
