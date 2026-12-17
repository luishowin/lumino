// Tutor client: the single seam between the Practise UI and whatever answers the learner.
//
// The UI only ever consumes an async iterable of events:
//   { type: 'text', delta }                       a chunk of the tutor's reply
//   { type: 'question', question }                a structured question the UI renders natively
//   { type: 'scene', name }                       a process scene from scenes.mjs to show beside the text
//   { type: 'done', replies? }                    the turn is complete; replies are up to 3 quick-reply chips
//
// question = { id, topicId, stem, options: string[], answer: number, explanation, hints?: string[], nudges?: { [index]: string } }
//
// The tutor is Socratic (docs/tutor-socratic.md): it asks before it tells. An explanation starts with a guiding
// question and the chips “I’m not sure” / “Show me”; a first wrong pick gets a nudge and one more try.
//
// Phase 1 ships a scripted stand-in (createMockTutor) that speaks this protocol.
// Phase 2 swaps in createLiveTutor, which reads the same events from a Worker endpoint.
// Nothing in practise.mjs changes when that happens.

import { LESSONS } from './content.mjs?v=106';
import { SUBJECTS, subjectById, topicById } from './curriculum.mjs?v=85';
import { RUNGS } from './socratic.mjs?v=105';
import { SCENES } from './scenes.mjs?v=105';

const sleep = (ms, signal) => new Promise((resolve, reject) => {
  if (signal?.aborted) return reject(new DOMException('Aborted', 'AbortError'));
  const timer = setTimeout(resolve, ms);
  signal?.addEventListener('abort', () => {
    clearTimeout(timer);
    reject(new DOMException('Aborted', 'AbortError'));
  }, { once: true });
});

// Extra questions per subject so "Another one" does not repeat the starter lesson straight away.
// Each is tagged with a real curriculum topic id so mistake tracking lines up with the roadmap.
const BANK = {
  math: [
    { topicId: 'place-value', stem: 'In 652, what is the 5 worth?', options: ['5', '50', '500'], answer: 1, explanation: 'The 5 is in the tens place, so it is worth 50.',
      hints: ['Counting from the right, which place is the 5 in?', 'How many tens does a digit in the tens place stand for?', 'How much are 5 bags of ten?'],
      nudges: { 0: 'If the 5 were worth just 5, it would be in the ones place. Is it?', 2: 'Which digit is in the hundreds place of 652?' } },
    { topicId: 'halves-and-quarters', stem: 'What is half of 14?', options: ['7', '12', '28'], answer: 0, explanation: 'Share 14 into 2 equal groups: 7 each.',
      hints: ['How many equal groups does halving make?', 'What is half of 10, and half of 4?', 'What do those two halves add up to?'],
      nudges: { 1: '12 is only 2 less than 14. Would the two halves be equal?', 2: '28 is double 14. Is half bigger or smaller than the whole?' } },
    { topicId: 'equal-groups', stem: 'There are 5 bags with 10 marbles each. How many marbles?', options: ['15', '50', '510'], answer: 1, explanation: '5 groups of 10 is 5 × 10 = 50.',
      hints: ['How many bags are there, and how many marbles in each?', 'Is this one bag plus another, or groups of the same size?', 'Can you count in tens five times?'],
      nudges: { 0: 'You added 5 and 10. Are there 10 marbles in total, or in each bag?', 2: 'You wrote 5 and 10 side by side. What do 5 lots of 10 make?' } },
  ],
  physics: [
    { topicId: 'speed-and-velocity', stem: 'A robot travels 90 m in 15 s. What is its average speed?', options: ['6 m/s', '75 m/s', '1350 m/s'], answer: 0, explanation: 'Average speed is distance ÷ time: 90 ÷ 15 = 6 m/s.',
      hints: ['What are the distance and the time?', 'A speed is the distance for each second. Do you divide or multiply?', 'How many fifteens make 90?'],
      nudges: { 1: 'You took 15 from 90. Do metres minus seconds make a speed?', 2: 'You multiplied. Could a robot go 1350 m each second?' } },
    { topicId: 'gravity', stem: 'Which force pulls a dropped spanner towards the ground?', options: ['Friction', 'Gravity', 'Magnetism'], answer: 1, explanation: 'Gravity pulls objects towards Earth.',
      hints: ['Does the spanner need to touch anything to fall?', 'Which force pulls everything towards Earth, even you?', 'Would a plastic spoon fall too?'],
      nudges: { 0: 'Friction acts when surfaces rub. Is the spanner rubbing on anything as it falls?', 2: 'A wooden spoon falls too. Does a magnet pull wood?' } },
    { topicId: 'friction', stem: 'What does friction do to a sliding crate?', options: ['Speeds it up', 'Slows it down', 'Has no effect'], answer: 1, explanation: 'Friction acts against the motion, so the crate slows down.',
      hints: ['Which way does friction push compared with the motion?', 'What happens to a crate you stop pushing?', 'Would a crate slide farther on ice or on carpet?'],
      nudges: { 0: 'Does a crate on carpet speed up by itself?', 2: 'Does a crate slide the same distance on ice and on carpet?' } },
  ],
  chemistry: [
    { topicId: 'physical-and-chemical-change', stem: 'Which one is a chemical change?', options: ['Water boiling', 'Iron rusting', 'Sugar dissolving'], answer: 1, explanation: 'Rust is a new substance. The other two keep the same substance.',
      hints: ['Which change makes a new substance?', 'Is boiled water still water? Is dissolved sugar still sugar?', 'Which change leaves something with a new colour that is hard to undo?'],
      nudges: { 0: 'When water boils, is the steam still water?', 2: 'If you dried out the tea, could you get the sugar back?' } },
    { topicId: 'changing-state', stem: 'What is it called when a liquid becomes a gas?', options: ['Melting', 'Freezing', 'Evaporating'], answer: 2, explanation: 'A liquid turning into a gas is evaporation (or boiling).',
      hints: ['What state does it start in, and what does it become?', 'Which of these changes start with a solid, or end with one?', 'What happens to a puddle on a hot day?'],
      nudges: { 0: 'Melting starts with a solid. Does this change start with a solid?', 1: 'Freezing makes a solid. Does this change end with a solid?' } },
    { topicId: 'atoms', stem: 'Which particle has a positive charge?', options: ['Electron', 'Proton', 'Neutron'], answer: 1, explanation: 'Protons are positive, electrons negative, neutrons neutral.',
      hints: ['Which particles sit in the nucleus?', 'Which particle has no charge at all?', 'Which particle is the opposite of the electron?'],
      nudges: { 0: 'Electrons are negative. Is that positive?', 2: 'Neutron sounds like “neutral”. What charge does it have?' } },
  ],
  biology: [
    { topicId: 'photosynthesis', stem: 'Where in a plant cell does photosynthesis happen?', options: ['Nucleus', 'Chloroplast', 'Cell wall'], answer: 1, explanation: 'Chloroplasts contain the chlorophyll that captures light.',
      hints: ['What does a plant need to capture to make food?', 'Which part of a plant cell is green?', 'Which part holds the chlorophyll?'],
      nudges: { 0: 'The nucleus controls the cell. Does it capture light?', 2: 'The wall supports the cell. Does it capture light?' } },
    { topicId: 'cell-structure', stem: 'Which part controls what enters and leaves a cell?', options: ['Cell membrane', 'Nucleus', 'Vacuole'], answer: 0, explanation: 'The membrane is the cell’s gatekeeper.',
      hints: ['What is at the very edge of every cell?', 'Which part works like a gatekeeper?', 'Which part do things pass through to get in?'],
      nudges: { 1: 'The nucleus is inside the cell. Can it guard the edge?', 2: 'The vacuole stores water. Does it guard the edge?' } },
    { topicId: 'food-webs', stem: 'In a food chain, what do we call an organism that makes its own food?', options: ['Consumer', 'Producer', 'Decomposer'], answer: 1, explanation: 'Producers, such as plants, make food using light energy.',
      hints: ['What does a plant use to make its food?', 'Does a consumer make food, or eat it?', 'Which word sounds like making something?'],
      nudges: { 0: 'A consumer eats other living things. Does a plant eat?', 2: 'Decomposers break down dead things. Is that making food from light?' } },
  ],
  english: [
    { topicId: 'parts-of-speech', stem: 'Which word is the verb in “The engine roars loudly”?', options: ['engine', 'roars', 'loudly'], answer: 1, explanation: 'A verb names the action. Here that is “roars”.',
      hints: ['Which word names the action?', 'Which word could you change to talk about yesterday?', 'Which word tells you how, and which tells you who?'],
      nudges: { 0: 'Engine names a thing. Can you do an engine?', 2: 'Loudly tells you how. Is it the action itself?' } },
    { topicId: 'punctuation', stem: 'Which sentence is punctuated correctly?', options: ['Its a long road.', 'It’s a long road.', 'Its’ a long road.'], answer: 1, explanation: 'It’s is the short form of “it is”, so it needs the apostrophe.',
      hints: ['Does the sentence mean “it is”, or “belonging to it”?', 'What does an apostrophe show when letters are missing?', 'Which letter is missing from “it is”, and where was it?'],
      nudges: { 0: 'Without an apostrophe, its means “belonging to it”. Does the sentence mean that?', 2: 'Which letter is missing? Should the apostrophe go after the s?' } },
    { topicId: 'paragraph-structure', stem: 'What does the last sentence of a paragraph usually do?', options: ['Starts a new topic', 'Wraps up the point', 'Lists sources'], answer: 1, explanation: 'A closing sentence ties the paragraph’s point together.',
      hints: ['What does the first sentence of a paragraph do?', 'How should a reader feel at the end of a paragraph?', 'Which choice ties the paragraph together?'],
      nudges: { 0: 'Would a new topic belong at the end of this paragraph, or in the next one?', 2: 'Do most paragraphs end with a list of sources?' } },
  ],
};

// “Explain …” in the mock: three guiding questions about the subject's starter idea, then the explanation.
export const GUIDES = {
  math: ['Think of 243 mangoes. Why might a shop pack them into crates of 100 and bags of 10?', 'In 243, which digit tells you how many crates of 100 there are?', 'So what job do you think each digit in a number does?'],
  physics: ['A cart slows down in the middle of a bridge. Does it go at one speed the whole way?', 'If you only knew the bridge length and the time, what could you work out?', 'What steady speed would cover the same distance in the same time?'],
  chemistry: ['When ice melts, is the puddle still water, or something new?', 'When iron rusts, are the orange flakes still iron?', 'So what question could you ask to tell a physical change from a chemical one?'],
  biology: ['A plant makes sugar. Where could the materials come from: the air, the soil or the light?', 'Which gas in the air contains carbon?', 'If light is not a material, what does it give the plant?'],
  english: ['Look at the details: filling a jug, wiping a table, setting out cups. What are they all for?', 'Could one sentence name that shared purpose?', 'Which works better as an opening: a sentence about one detail, or one that covers them all?'],
};
export const GUIDE_REPLIES = ['I’m not sure', 'Show me'];
// The picture that goes with each subject's first guiding question.
const GUIDE_SCENES = { math: 'regroup', physics: 'bridge-cart', chemistry: 'ice-melt', biology: 'photosynthesis', english: 'paragraph-burger' };

function bankFor(subjectId) {
  const subject = subjectById(subjectId) ?? SUBJECTS[0];
  const starter = LESSONS[subject.id];
  const starterQuestions = starter.quiz.filter(item => item.type === 'mcq').slice(0, 2).map((item, index) => ({
    topicId: subject.starterTopic,
    stem: item.q, options: item.options, answer: item.answer, explanation: item.why, key: `${subject.id}-starter-${index}`,
    ...(item.hints ? { hints: item.hints } : {}), ...(item.nudges ? { nudges: item.nudges } : {}),
  }));
  const extras = (BANK[subject.id] ?? []).map((item, index) => ({ ...item, key: `${subject.id}-bank-${index}` }));
  return [...extras, ...starterQuestions];
}

const lastUserText = messages => [...messages].reverse().find(message => message.role === 'user')?.text ?? '';
const askedKeys = messages => new Set(messages.filter(message => message.question).map(message => message.question.key));

function pickQuestion(subjectId, messages, { harder = false } = {}) {
  const bank = bankFor(subjectId);
  const asked = askedKeys(messages);
  const fresh = bank.filter(item => !asked.has(item.key));
  const pool = fresh.length ? fresh : bank;
  const chosen = harder ? pool[pool.length - 1] : pool[0];
  const subject = subjectById(subjectId) ?? SUBJECTS[0];
  return { ...chosen, id: `ai-${chosen.key}-${asked.size}`, subject: subject.id };
}

function voice(tutorId) {
  return tutorId === 'linda'
    ? {
        open: 'Let’s take this one step at a time.',
        quiz: 'Here is a question to check the idea.',
        next: 'Good. Here is another.',
        harder: 'Let’s raise the difficulty a little.',
        nudge: 'Tell me what you would like to work on, or ask for a question.',
        thinking: 'Good thinking.',
        unsure: 'That’s fine. Let’s make it smaller.',
        tellAll: 'Here is how it fits together.',
      }
    : {
        open: 'Sure, let’s dig in.',
        quiz: 'Try this one.',
        next: 'Nice. Here’s another one.',
        harder: 'Alright, let’s turn it up a notch.',
        nudge: 'Tell me what you’d like to work on, or just ask for a question.',
        thinking: 'Nice idea.',
        unsure: 'No worries. Try this one instead.',
        tellAll: 'Here’s how it all fits.',
      };
}

const UNSURE = /(not sure|don.?t know|no idea|unsure|stuck|confused)/;
const SHOW = /(show me|tell me|just explain|give me the answer)/;
const sentence = text => /[.!?…]$/.test(text.trim()) ? text.trim() : `${text.trim()}.`;

// The worked explanation that closes a guided turn, or answers “Show me”.
function explanation(subject, talk, lead = '') {
  const lesson = LESSONS[subject.id];
  const example = lesson.examples?.[0];
  const steps = example ? ` For example: ${sentence(example.steps.join(' '))}` : '';
  return { text: `${lead ? lead + ' ' : ''}${talk.tellAll} ${sentence(lesson.concept[0].body)}${steps} Want a question to try it out?`, question: null };
}

function planReply({ tutorId, subjectId, messages }) {
  const text = lastUserText(messages).toLowerCase();
  const subject = subjectById(subjectId) ?? SUBJECTS[0];
  const talk = voice(tutorId);
  const guide = GUIDES[subject.id] ?? GUIDES.math;
  const wantsQuestion = /(quiz|question|test me|another|next|practi[sc]e|mistake|again)/.test(text);
  const wantsHarder = /(harder|difficult|challenge)/.test(text);
  const wantsExplain = /(explain|why|how|what is|what’s|what's|differently|simply|stuck|help)/.test(text);
  const isFirst = messages.filter(message => message.role === 'user').length <= 1;

  // Mid-explanation: the last tutor turn asked one of the guiding questions.
  const lastTutor = [...messages].reverse().find(message => message.role === 'tutor');
  const rung = lastTutor && !lastTutor.question ? guide.findIndex(line => lastTutor.text.includes(line)) : -1;
  if (rung >= 0 && !wantsQuestion && !wantsHarder) {
    const lead = UNSURE.test(text) ? '' : talk.thinking;
    if (SHOW.test(text) || rung >= Math.min(guide.length, RUNGS) - 1) return explanation(subject, talk, lead);
    return { text: `${UNSURE.test(text) ? talk.unsure : talk.thinking} ${guide[rung + 1]}`, question: null, replies: GUIDE_REPLIES };
  }
  if (wantsExplain && !wantsHarder) {
    // Ask before telling: the learner gets a guiding question, and can always say “Show me”.
    return { text: `${talk.open} ${guide[0]}`, question: null, replies: GUIDE_REPLIES, scene: GUIDE_SCENES[subject.id] };
  }
  if (wantsHarder) {
    return { text: talk.harder, question: pickQuestion(subject.id, messages, { harder: true }) };
  }
  if (wantsQuestion || isFirst) {
    return { text: isFirst ? `${talk.open} ${talk.quiz}` : talk.next, question: pickQuestion(subject.id, messages) };
  }
  return { text: talk.nudge, question: null };
}

// Splits text into word-sized deltas so the UI can stream them.
function* chunks(text) {
  for (const part of text.match(/\S+\s*/g) ?? []) yield part;
}

export function createMockTutor({ wordDelay = 28, startDelay = 450 } = {}) {
  return {
    kind: 'mock',
    async *send({ tutorId, subjectId, messages, signal }) {
      const plan = planReply({ tutorId, subjectId, messages });
      if (startDelay) await sleep(startDelay, signal);
      for (const delta of chunks(plan.text)) {
        yield { type: 'text', delta };
        if (wordDelay) await sleep(wordDelay, signal);
      }
      signal?.throwIfAborted();
      // The UI puts the picture above the words, whenever it arrives.
      if (plan.scene) yield { type: 'scene', name: plan.scene };
      if (plan.question) {
        if (startDelay) await sleep(Math.min(startDelay, 250), signal);
        yield { type: 'question', question: plan.question };
      }
      yield plan.replies ? { type: 'done', replies: plan.replies } : { type: 'done' };
    },
  };
}

// Phase 2 will implement this against a Worker endpoint that streams newline-delimited JSON
// events in the same shape. It is written now so the contract is explicit and testable.
export function createLiveTutor({ endpoint, fetchImpl = globalThis.fetch } = {}) {
  return {
    kind: 'live',
    async *send({ tutorId, subjectId, messages, signal }) {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          tutorId, subjectId,
          // tried: a first wrong pick, so the model knows to nudge rather than explain; hints guide its questions.
          messages: messages.map(({ role, text, question, picked, tried }) => ({
            role, text, ...(question ? { question: { id: question.id, stem: question.stem, ...(question.hints ? { hints: question.hints } : {}) }, picked, tried } : {}),
          })),
        }),
        signal,
      });
      if (!response.ok || !response.body) throw new Error(`Tutor unavailable (${response.status})`);
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let newline;
        while ((newline = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, newline).trim();
          buffer = buffer.slice(newline + 1);
          if (line) yield parseEvent(line);
        }
      }
      if (buffer.trim()) yield parseEvent(buffer.trim());
    },
  };
}

// The model is not trusted: every event is validated before the UI sees it.
export function parseEvent(line) {
  let event;
  try { event = JSON.parse(line); } catch { throw new Error('Tutor sent an unreadable reply'); }
  if (event?.type === 'text' && typeof event.delta === 'string') return { type: 'text', delta: event.delta.slice(0, 2000) };
  if (event?.type === 'scene') {
    if (typeof event.name !== 'string' || !Object.hasOwn(SCENES, event.name)) throw new Error('Tutor asked for a picture the app does not have');
    return { type: 'scene', name: event.name };
  }
  if (event?.type === 'done') {
    const replies = cleanReplies(event.replies);
    return replies ? { type: 'done', replies } : { type: 'done' };
  }
  if (event?.type === 'question') {
    const question = cleanQuestion(event.question);
    if (!question) throw new Error('Tutor sent a question the app could not read');
    return { type: 'question', question };
  }
  throw new Error('Tutor sent an unknown event');
}

/** Quick-reply chips: at most three short strings, or null. */
export function cleanReplies(replies) {
  if (!Array.isArray(replies)) return null;
  const clean = replies.filter(reply => typeof reply === 'string' && reply.trim()).map(reply => reply.trim().slice(0, 40)).slice(0, 3);
  return clean.length ? clean : null;
}

const cleanLine = line => typeof line === 'string' && line.trim() ? line.trim().slice(0, 240) : null;

// Returns a trimmed, well-formed question, or null. Used for live model output and for saved sessions.
export function cleanQuestion(q) {
  const ok = q && typeof q.stem === 'string' && q.stem.trim() && Array.isArray(q.options)
    && q.options.length >= 2 && q.options.length <= 5 && q.options.every(option => typeof option === 'string' && option.trim())
    && Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length
    && typeof q.explanation === 'string';
  if (!ok) return null;
  const question = {
    id: String(q.id ?? `ai-${Date.now()}`).slice(0, 80),
    key: typeof q.key === 'string' ? q.key.slice(0, 80) : undefined,
    topicId: typeof q.topicId === 'string' ? q.topicId.slice(0, 60) : 'general',
    stem: q.stem.slice(0, 600), options: q.options.map(option => option.slice(0, 200)),
    answer: q.answer, explanation: q.explanation.slice(0, 800),
  };
  const hints = Array.isArray(q.hints) ? q.hints.map(cleanLine).filter(Boolean).slice(0, RUNGS) : [];
  if (hints.length) question.hints = hints;
  const nudges = Object.entries(q.nudges && typeof q.nudges === 'object' ? q.nudges : {})
    .filter(([index, line]) => +index !== q.answer && q.options[+index] !== undefined && cleanLine(line));
  if (nudges.length) question.nudges = Object.fromEntries(nudges.map(([index, line]) => [+index, cleanLine(line)]));
  return question;
}

export function tutorTopicName(subjectId, topicId) {
  const subject = subjectById(subjectId);
  return (subject && topicById(subject, topicId)?.name) || null;
}
