// Speech input (dictation) and output (read-aloud) shared by lessons and practice.

const MESSAGES = {
  'no-speech': "I didn't hear anything. Tap the mic and try again.",
  'aborted': '',
  'audio-capture': "I can't find a microphone. You can type instead.",
  'not-allowed': 'The microphone is blocked. Allow it in your browser settings, or type instead.',
  'service-not-allowed': 'Voice typing is turned off on this device. On iPhone or iPad, turn on Siri & Dictation in Settings, or type instead.',
  'network': 'Voice typing needs the internet. You can type instead.',
  'language-not-supported': "Voice typing doesn't work in this language here. You can type instead.",
};
export const speechMessage = code => MESSAGES[code] ?? 'Voice typing stopped. Tap the mic to try again, or type instead.';

export function speechLang(nav = globalThis.navigator) {
  const lang = nav?.language || '';
  return /^en-[A-Z]{2}$/i.test(lang) ? lang : 'en-US';
}

export const recognitionSupported = (scope = globalThis) => !!(scope.SpeechRecognition || scope.webkitSpeechRecognition);

/**
 * A toggleable dictation session.
 * onText(finalText, interimText) — finalText is what has been settled during this session.
 * onState(state, message) — state is 'idle' | 'starting' | 'listening' | 'error'.
 */
export function createDictation({ onText, onState, Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition,
  lang = speechLang(), silenceMs = 8000, timers = globalThis } = {}) {
  let mic = null, finalText = '', wanted = false, restarts = 0, silence = null, ended = null, error = '';

  const clearSilence = () => { if (silence) timers.clearTimeout(silence); silence = null; };
  const armSilence = () => { clearSilence(); silence = timers.setTimeout(() => stop(), silenceMs); };
  const set = (state, message = '') => onState?.(state, message);

  function open() {
    const instance = new Recognition();
    instance.lang = lang;
    instance.continuous = true;
    instance.interimResults = true;
    instance.maxAlternatives = 1;
    instance.onaudiostart = () => { if (mic === instance) { set('listening'); armSilence(); } };
    instance.onresult = e => {
      if (mic !== instance) return;
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const text = e.results[i][0].transcript.trim();
        if (!text) continue;
        if (e.results[i].isFinal) finalText = [finalText, text].filter(Boolean).join(' ');
        else interim = [interim, text].filter(Boolean).join(' ');
      }
      onText?.(finalText, interim);
      armSilence();
    };
    instance.onerror = e => {
      if (mic !== instance) return;
      if (e.error === 'no-speech' && finalText) return; // a pause after speaking is fine
      wanted = false;
      error = speechMessage(e.error);
      if (error) set('error', error);
    };
    instance.onend = () => {
      if (mic !== instance) return;
      // iOS ends sessions on its own; reopen once if the child still has the mic on.
      if (wanted && restarts < 1) {
        restarts++;
        try { mic = open(); mic.start(); return; } catch { /* fall through */ }
      }
      mic = null;
      wanted = false;
      clearSilence();
      onText?.(finalText, '');
      if (error) set('error', error); else set('idle');
      ended?.();
      ended = null;
    };
    return instance;
  }

  function start() {
    abort();
    finalText = '';
    error = '';
    wanted = true;
    restarts = 0;
    try {
      globalThis.speechSynthesis?.cancel?.();
      mic = open();
      set('starting');
      mic.start();
    } catch {
      mic = null;
      wanted = false;
      set('error', speechMessage());
    }
  }

  /** Stop gracefully so the last words are still delivered. Resolves once settled (or after a short timeout). */
  function stop(timeout = 800) {
    wanted = false;
    clearSilence();
    if (!mic) return Promise.resolve(finalText);
    return new Promise(resolve => {
      const timer = timers.setTimeout(() => { finish(); }, timeout);
      const finish = () => {
        timers.clearTimeout(timer);
        if (mic) { const m = mic; mic = null; detach(m); try { m.abort(); } catch {} onText?.(finalText, ''); set('idle'); }
        ended = null;
        resolve(finalText);
      };
      ended = finish;
      try { mic.stop(); } catch { finish(); }
    });
  }

  function detach(m) { m.onresult = m.onerror = m.onend = m.onaudiostart = null; }

  /** Stop immediately and drop anything unprocessed (leaving the card, closing the lesson). */
  function abort() {
    wanted = false;
    clearSilence();
    ended = null;
    if (mic) { const m = mic; mic = null; detach(m); try { m.abort(); } catch {} }
  }

  return { start, stop, abort, get active() { return !!mic; } };
}

let voices = [];
function loadVoices() { try { voices = globalThis.speechSynthesis?.getVoices?.() ?? []; } catch { voices = []; } }
if (globalThis.speechSynthesis) {
  loadVoices();
  globalThis.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}

function pickVoice(lang) {
  const english = voices.filter(v => /^en[-_]/i.test(v.lang));
  return english.find(v => v.lang.replace('_', '-') === lang && v.localService)
    ?? english.find(v => v.lang.replace('_', '-') === lang)
    ?? english.find(v => v.localService) ?? english[0] ?? null;
}

/** Read text aloud at a child-friendly pace. Returns false if unavailable. */
export function say(text, { lang = speechLang(), rate = .95 } = {}) {
  const synth = globalThis.speechSynthesis;
  if (!synth || !globalThis.SpeechSynthesisUtterance || !text) return false;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;
  const voice = pickVoice(lang);
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
  return true;
}

export const hush = () => globalThis.speechSynthesis?.cancel?.();
