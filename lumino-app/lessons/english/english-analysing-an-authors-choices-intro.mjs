export default {
  "id": "english-analysing-an-authors-choices-intro",
  "subject": "english",
  "topicId": "analysing-an-authors-choices",
  "kind": "introduction",
  "level": "advanced",
  "title": "Introduction to Analysing an author’s choices",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "“The rain drummed on the roof.” How does that verb change the scene compared with “fell”?",
    "tutorLine": "Name the particular sound the verb suggests."
  },
  "play": {
    "kind": "slots",
    "prompt": "Pick the verb that makes the rain sound loud and steady.",
    "sentence": "The rain ___ on the roof.",
    "slots": [
      {
        "id": "verb",
        "label": "Verb",
        "accept": [
          "drummed"
        ]
      }
    ],
    "pieces": [
      {
        "id": "fell",
        "text": "fell"
      },
      {
        "id": "drummed",
        "text": "drummed"
      },
      {
        "id": "was",
        "text": "was"
      }
    ],
    "nope": "Does that word make a sound?",
    "tutorLine": "Which word can you hear?",
    "why": "“Drummed” adds sound and rhythm.",
    "bridge": "Authors pick words for their effect. Let’s look closer."
  },
  "goal": [
    "Select a revealing word or phrase",
    "Explain how a language choice shapes meaning in context"
  ],
  "definitions": [
    {
      "term": "Diction",
      "meaning": "A writer’s choice of words."
    },
    {
      "term": "Connotation",
      "meaning": "An association a word carries beyond its literal meaning."
    },
    {
      "term": "Tone",
      "meaning": "The attitude conveyed by a voice or passage."
    }
  ],
  "concept": [
    {
      "title": "Look closely at the wording",
      "body": "A strong analysis connects a precise choice to an effect that fits the passage.",
      "alt": "Try substituting a more neutral word and noticing what sound, image or attitude disappears.",
      "tutorLine": "Which property of a snake fits the line?"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Compare two verbs",
      "steps": [
        "Compare “the rain drummed” with “the rain fell”.",
        "“Drummed” evokes repeated striking sounds and makes the roof seem noisy."
      ],
      "tutorLine": "Name the particular sound the verb suggests."
    },
    {
      "kind": "real-world",
      "title": "Read a review",
      "steps": [
        "A reviewer says the queue “snaked around the hall”.",
        "The verb helps readers picture a long, bending line and emphasises its extent."
      ],
      "tutorLine": "Which property of a snake fits the line?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "english-analysing-an-authors-choices-intro-term",
      "skillId": "analysing-an-authors-choices",
      "q": "Which term fits this description? An association a word carries beyond its literal meaning.",
      "options": [
        "Diction",
        "Tone",
        "Connotation",
        "Imagery"
      ],
      "answer": 2,
      "why": "Connotation — An association a word carries beyond its literal meaning."
    },
    {
      "type": "mcq",
      "id": "english-analysing-an-authors-choices-intro-apply",
      "skillId": "analysing-an-authors-choices",
      "q": "Which comment analyses “the door groaned”?",
      "options": [
        "It uses two short words",
        "It is about a door",
        "It makes the door sound strained as it moves",
        "The writer likes doors"
      ],
      "answer": 2,
      "why": "It connects the sound of the verb to a plausible impression."
    },
    {
      "type": "mcq",
      "id": "english-analysing-an-authors-choices-intro-check",
      "skillId": "analysing-an-authors-choices",
      "q": "Which approach best tests a word’s effect?",
      "options": [
        "Count pages",
        "Compare a neutral substitute in context",
        "List every adjective",
        "Retell the entire plot"
      ],
      "answer": 1,
      "why": "Substitution helps isolate what the original word contributes."
    },
    {
      "type": "play",
      "id": "english-analysing-an-authors-choices-intro-play-q",
      "skillId": "analysing-an-authors-choices",
      "q": "Sort the verbs: vivid, or plain?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "vivid",
            "label": "Vivid: shows how"
          },
          {
            "id": "plain",
            "label": "Plain"
          }
        ],
        "items": [
          {
            "text": "crept",
            "bin": "vivid"
          },
          {
            "text": "went",
            "bin": "plain"
          },
          {
            "text": "whispered",
            "bin": "vivid"
          },
          {
            "text": "said",
            "bin": "plain"
          },
          {
            "text": "gobbled",
            "bin": "vivid"
          },
          {
            "text": "ate",
            "bin": "plain"
          }
        ]
      },
      "reveal": "Vivid: crept, whispered, gobbled. Plain: went, said, ate",
      "why": "Vivid verbs show how an action happens."
    },
    {
      "type": "explain",
      "id": "english-analysing-an-authors-choices-intro-explain",
      "skillId": "analysing-an-authors-choices",
      "q": "Why quote the verb itself when explaining the rain scene?",
      "input": [
        "type",
        "speech"
      ],
      "model": "It anchors the interpretation in the exact choice that creates the repeated, percussive sound."
    }
  ],
  "summary": {
    "takeaways": [
      "A strong analysis connects a precise choice to an effect that fits the passage.",
      "“Drummed” evokes repeated striking sounds and makes the roof seem noisy.",
      "The verb helps readers picture a long, bending line and emphasises its extent."
    ],
    "formula": "Quote the choice, explain its associations, and connect them to the passage."
  },
  "sandbox": null
};
