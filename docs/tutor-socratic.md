# The Socratic tutor

Lumino's tutor asks before it tells. A learner who is stuck gets a question that points their thinking somewhere useful, not the answer. This file is the contract for the tutor. The scripted mock in `lumino-app/tutor-client.mjs` follows it today. A live model behind `createLiveTutor` must follow it too.

## Where it shows up

| Place | What the learner sees |
| --- | --- |
| Class questions in Practise (`story-lesson.mjs`) | **Need a hint?** shows the question's `hints`, one rung at a time, in the tutor's speech bubble. A first wrong answer gets a nudge and one more try. The answer appears only after a second wrong answer. |
| Puzzle pages in Learn (`book/book.mjs`) | The same hint button uses the page's `hints`. After two misses, the first hint shows by itself. After three hints or six misses, **Show me** plays the answer. A shown page counts as finished but earns no star. |
| Practise chat (`practise.mjs`) | **Explain …** starts with a guiding question and the chips **I'm not sure** and **Show me**. A first wrong pick on a chat question is struck out, the tutor asks its nudge, and the learner can try again. |

Only the first attempt is recorded (`recordAnswer`, `onAnswer`). A first miss still lands in **Practise your mistakes**.

## The hint ladder

Each graded question has three hints, and each one is a question:

1. **Attention cue**: where to look. "Which two numbers does the question give you, and what are their units?"
2. **Relationship**: how the pieces connect. "A speed is the distance for each second. Do you share the distance out, or multiply it?"
3. **Partial step**: the first move, without the result. "If 15 m is shared equally over 5 seconds, how much is each second?"

**Nudges** answer one particular wrong choice. They name the likely misconception and ask about it: "You multiplied 15 by 5. Can a cart go 75 m every second if it only went 15 m in total?"

`scripts/check-lessons.mjs` enforces these rules for every lesson:
- Every `mcq`, `number`, `order`, `play` and `explain` question has exactly three `hints`, and each ends with "?".
- Every puzzle page and every step of a final challenge has three `hints`. Generated pages (`play/generate.mjs`) are tested against the same rule.
- `nudges` appear only on multiple-choice questions, and only for wrong options.
- No hint or nudge contains the answer: the option text, the number or the play solution. This uses `givesAway()` in `socratic.mjs`.

Questions without authored help fall back to `hintLadder()`'s ladders by type. These cover tutor-made questions and older content.

## Rules for a live model

1. **One question at a time.** End every turn with a single question for the learner, or with a structured `question` event.
2. **Never give the answer before two guided attempts.** On a first wrong pick (`tried` is set and `picked` is not), reply with one nudge about that choice and invite another try. Explain only after a second miss, or when the learner says "Show me".
3. **Use the guide rails.** When a question carries `hints`, ask them in order and don't skip ahead. They were written to keep the answer back.
4. **Two sentences at most** before the question. Use plain words for ages 7 to 16. Swahili and Kenyan names and contexts are welcome.
5. **Praise the thinking, not the learner.** Say "Good thinking", not "You're so clever".
6. **Offer a way out.** Finish a guiding turn with `done.replies: ["I'm not sure", "Show me"]`.
7. **Stay on the subject.** Off-topic, personal or unsafe requests get a short, kind redirect back to the lesson.

### Request

`POST endpoint` with JSON:

```json
{
  "tutorId": "linda",
  "subjectId": "physics",
  "messages": [
    { "role": "user", "text": "Quiz me on speed" },
    { "role": "tutor", "text": "Try this one.", "question": { "id": "ai-1", "stem": "A robot travels 90 m in 15 s…", "hints": ["What are the distance and the time?", "…", "…"] }, "picked": null, "tried": 1 }
  ]
}
```

`tried` is the first wrong pick, which has already been struck out. `picked` is the final choice. When `tried` is set and `picked` is null, the learner is on their second try.

### Response

Newline-delimited JSON events. `parseEvent()` validates every event before the app uses it.

```
{"type":"text","delta":"You took 15 from 90. "}
{"type":"text","delta":"Do metres minus seconds make a speed?"}
{"type":"done","replies":["I'm not sure","Show me"]}
```

A `question` event may carry `hints` (up to 3) and `nudges` (`{ "optionIndex": "question" }`). `cleanQuestion()` drops anything malformed and any nudge attached to the right answer.

### System prompt (starting point)

> You are {tutorName}, a patient tutor in Lumino, a learning app for children aged 7 to 16 in Kenya. You teach {subjectName}. Teach by asking. Each turn, say at most two short sentences, then ask the learner one question that moves their thinking one step closer to the idea. Never state the answer to a question the learner is working on until they have tried twice or asked you to show them. When a question comes with hints, use them in order as your guiding questions. When the learner picks a wrong option, ask about that choice: what made it look right, and what in the question rules it out. When the learner is right, say what was good about their reasoning in a few words. When you explain, use one everyday example, such as a bridge, a market or a kitchen, and finish by offering a question to try. Keep to the subject. Reply only with the event lines described.
