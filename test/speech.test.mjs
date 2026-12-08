import assert from 'node:assert/strict';
import test from 'node:test';
import { createDictation, speechLang, speechMessage } from '../lumino-app/speech.mjs';

class FakeRecognition {
  static instances = [];
  constructor() { FakeRecognition.instances.push(this); this.started = false; this.stopped = false; this.aborted = false; }
  start() { this.started = true; }
  stop() { this.stopped = true; }
  abort() { this.aborted = true; }
  emit(results, resultIndex = 0) {
    this.onresult?.({ resultIndex, results: results.map(([transcript, isFinal]) => Object.assign([{ transcript }], { isFinal })) });
  }
}

const fakeTimers = () => {
  const pending = new Map(); let id = 0;
  return {
    setTimeout(fn, ms) { pending.set(++id, { fn, ms }); return id; },
    clearTimeout(t) { pending.delete(t); },
    fire(ms) { for (const [k, t] of [...pending]) if (t.ms === ms) { pending.delete(k); t.fn(); } },
  };
};

function setup() {
  FakeRecognition.instances = [];
  const log = { text: [], states: [] };
  const timers = fakeTimers();
  const d = createDictation({ Recognition: FakeRecognition, lang: 'en-GB', timers,
    onText: (f, i) => log.text.push([f, i]), onState: (s, m) => log.states.push([s, m]) });
  return { d, log, timers, mic: () => FakeRecognition.instances.at(-1) };
}

test('configures recognition for live, continuous dictation', () => {
  const { d, mic, log } = setup();
  d.start();
  assert.equal(mic().continuous, true);
  assert.equal(mic().interimResults, true);
  assert.equal(mic().lang, 'en-GB');
  assert.deepEqual(log.states.at(-1), ['starting', '']);
  mic().onaudiostart();
  assert.deepEqual(log.states.at(-1), ['listening', '']);
});

test('shows interim text live and commits final text', () => {
  const { d, mic, log } = setup();
  d.start();
  mic().emit([['three plus', false]]);
  assert.deepEqual(log.text.at(-1), ['', 'three plus']);
  mic().emit([['three plus four', true], ['is seven', false]]);
  assert.deepEqual(log.text.at(-1), ['three plus four', 'is seven']);
});

test('stop uses stop() and keeps the last words', async () => {
  const { d, mic } = setup();
  d.start();
  const m = mic();
  const done = d.stop();
  assert.equal(m.stopped, true);
  assert.equal(m.aborted, false);
  m.emit([['the answer is ten', true]]);
  m.onend();
  assert.equal(await done, 'the answer is ten');
  assert.equal(d.active, false);
});

test('stop resolves after a timeout if the engine never ends', async () => {
  const { d, mic, timers } = setup();
  d.start();
  const m = mic();
  const done = d.stop(800);
  timers.fire(800);
  assert.equal(await done, '');
  assert.equal(m.aborted, true);
});

test('abort drops the session immediately', () => {
  const { d, mic } = setup();
  d.start();
  d.abort();
  assert.equal(mic().aborted, true);
  assert.equal(d.active, false);
});

test('maps errors to friendly messages and keeps them after end', () => {
  const { d, mic, log } = setup();
  d.start();
  mic().onerror({ error: 'not-allowed' });
  mic().onend();
  assert.equal(log.states.at(-1)[0], 'error');
  assert.match(log.states.at(-1)[1], /blocked/);
  assert.match(speechMessage('service-not-allowed'), /Siri & Dictation/);
  assert.match(speechMessage('network'), /internet/);
  assert.match(speechMessage('weird'), /try again/);
});

test('a pause after speaking is not an error', () => {
  const { d, mic, log } = setup();
  d.start();
  mic().emit([['five', true]]);
  mic().onerror({ error: 'no-speech' });
  assert.notEqual(log.states.at(-1)[0], 'error');
});

test('reopens once when the engine ends on its own while still listening', () => {
  const { d, mic } = setup();
  d.start();
  const first = mic();
  first.emit([['one', true]]);
  first.onend();
  assert.equal(FakeRecognition.instances.length, 2);
  assert.equal(mic().started, true);
  assert.equal(d.active, true);
  mic().onend();
  assert.equal(FakeRecognition.instances.length, 2);
  assert.equal(d.active, false);
});

test('auto-stops after silence', () => {
  const { d, mic, timers } = setup();
  d.start();
  mic().onaudiostart();
  timers.fire(8000);
  assert.equal(mic().stopped, true);
});

test('picks a regional English tag', () => {
  assert.equal(speechLang({ language: 'en-KE' }), 'en-KE');
  assert.equal(speechLang({ language: 'sw' }), 'en-US');
  assert.equal(speechLang({}), 'en-US');
});
