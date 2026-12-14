export default {
  "id": "english-making-inferences-intro",
  "subject": "english",
  "topicId": "making-inferences",
  "kind": "introduction",
  "level": "beginner-plus",
  "title": "Introduction to Making inferences",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "“Mina folded the invitation and put it back without opening the gate.” What can you reasonably suggest about her feelings?",
    "tutorLine": "Which action most clearly supports that reading?"
  },
  "play": {
    "hints": [
      "Which cards say what is in the text?",
      "Which cards guess what is going on?",
      "Could you point to the words on the page?"
    ],
    "kind": "sort",
    "prompt": "Sort the cards: a clue from the text, or an inference we work out?",
    "bins": [
      {
        "id": "clue",
        "label": "Clue: the text says it",
        "obj": "book"
      },
      {
        "id": "inference",
        "label": "Inference: we work it out",
        "obj": "magnifier"
      }
    ],
    "items": [
      {
        "text": "Mina folded the invitation.",
        "bin": "clue"
      },
      {
        "text": "Mina feels unsure about going in.",
        "bin": "inference"
      },
      {
        "text": "She did not open the gate.",
        "bin": "clue"
      },
      {
        "text": "She may not want to be seen.",
        "bin": "inference"
      },
      {
        "text": "Her hands were shaking.",
        "bin": "clue"
      },
      {
        "text": "She is nervous about the party.",
        "bin": "inference"
      }
    ],
    "tutorLine": "Is it written down, or worked out?",
    "why": "Inferences are ideas we build from clues in the text.",
    "bridge": "Good inferences always point back to a clue."
  },
  "goal": [
    "Distinguish a stated detail from an inference",
    "Support an interpretation with a precise clue"
  ],
  "definitions": [
    {
      "term": "Explicit detail",
      "meaning": "Information stated directly in a text."
    },
    {
      "term": "Inference",
      "meaning": "An interpretation reached by reasoning from clues."
    },
    {
      "term": "Evidence",
      "meaning": "A specific detail supporting an interpretation."
    }
  ],
  "concept": [
    {
      "title": "Connect clue and claim",
      "scene": "inference",
      "body": "An inference explains what a detail suggests. Its strength depends on how well the clue supports the claim.",
      "alt": "Ask what the action could mean, then test that reading against the rest of the text.",
      "tutorLine": "Avoid inventing a reason for the absence."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Interpret hesitation",
      "scene": "inference",
      "steps": [
        "Mina reaches the gate, pauses and folds the invitation.",
        "The pause and decision to turn back suggest uncertainty about going in."
      ],
      "tutorLine": "Which action most clearly supports that reading?"
    },
    {
      "kind": "real-world",
      "title": "Read a short message",
      "steps": [
        "“I kept your seat until the lights went down.”",
        "The speaker likely expected someone to arrive. The saved seat supports that inference."
      ],
      "tutorLine": "Avoid inventing a reason for the absence."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "english-making-inferences-intro-term",
      "hints": [
        "Is the description about something the text says, or something you work out?",
        "Which choice means reading between the lines?",
        "What does a detective do with clues?"
      ],
      "nudges": {
        "0": "Evidence is the clue itself. Is that what you reason towards?",
        "2": "A quotation copies words exactly. Does that need reasoning?",
        "3": "An explicit detail is stated plainly. Do you need to work it out?"
      },
      "skillId": "making-inferences",
      "q": "Which term fits this description? An interpretation reached by reasoning from clues.",
      "options": [
        "Evidence",
        "Inference",
        "Quotation",
        "Explicit detail"
      ],
      "answer": 1,
      "why": "Inference — An interpretation reached by reasoning from clues."
    },
    {
      "type": "mcq",
      "id": "english-making-inferences-intro-apply",
      "hints": [
        "Which choices just repeat what the sentence says?",
        "Why might someone check a clock again and again?",
        "Which choice explains a reason behind the action?"
      ],
      "nudges": {
        "0": "The sentence names the clock. Is that worked out, or stated?",
        "1": "Is that already stated in the sentence?",
        "2": "Is the number of checks stated, or worked out?"
      },
      "skillId": "making-inferences",
      "q": "“Ben checked the clock three times.” Which is an inference?",
      "options": [
        "A clock is mentioned",
        "Ben checked it",
        "He checked three times",
        "He may be anxious about time"
      ],
      "answer": 3,
      "why": "Anxiety is a plausible interpretation of the repeated action."
    },
    {
      "type": "mcq",
      "id": "english-making-inferences-intro-check",
      "hints": [
        "What does a reluctant person do before saying yes?",
        "Which choices tell you anything about the speaker?",
        "Which clue shows hesitation?"
      ],
      "nudges": {
        "0": "Does the length of the page tell you about the speaker?",
        "2": "Does a title tell you how the speaker feels?",
        "3": "Does a place name show feelings?"
      },
      "skillId": "making-inferences",
      "q": "Which best supports a claim that a speaker is reluctant?",
      "options": [
        "The page is short",
        "A long pause before agreeing",
        "The title has two words",
        "A place name"
      ],
      "answer": 1,
      "why": "The pause can signal hesitation before the decision."
    },
    {
      "type": "play",
      "id": "english-making-inferences-intro-play-q",
      "hints": [
        "How do you sound when you are happy?",
        "How might you close a door when you are cross?",
        "What do people do when they are frightened?"
      ],
      "skillId": "making-inferences",
      "q": "Match each clue to the feeling it suggests.",
      "play": {
        "kind": "slots",
        "scene": "grid",
        "slots": [
          {
            "id": "door",
            "label": "He slammed the door.",
            "accept": [
              "angry"
            ]
          },
          {
            "id": "hum",
            "label": "She hummed as she skipped.",
            "accept": [
              "happy"
            ]
          },
          {
            "id": "eyes",
            "label": "His voice was a whisper and his eyes darted around.",
            "accept": [
              "scared"
            ]
          }
        ],
        "pieces": [
          {
            "id": "angry",
            "text": "Angry"
          },
          {
            "id": "happy",
            "text": "Happy"
          },
          {
            "id": "scared",
            "text": "Scared"
          },
          {
            "id": "bored",
            "text": "Bored"
          }
        ]
      },
      "reveal": "Slammed door: angry. Humming: happy. Whisper and darting eyes: scared",
      "why": "Actions and voices are clues to how a character feels."
    },
    {
      "type": "explain",
      "id": "english-making-inferences-intro-explain",
      "hints": [
        "Can you be sure what Mina feels?",
        "Could the action have another reason?",
        "Why might a careful reader leave room for doubt?"
      ],
      "skillId": "making-inferences",
      "q": "Why say “may suggest” when interpreting Mina’s action?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Her behaviour supports hesitation, but the narrator does not state her exact feelings."
    }
  ],
  "summary": {
    "takeaways": [
      "An inference explains what a detail suggests. Its strength depends on how well the clue supports the claim.",
      "The pause and decision to turn back suggest uncertainty about going in.",
      "The speaker likely expected someone to arrive. The saved seat supports that inference."
    ],
    "formula": "Link a precise clue to a plausible interpretation."
  },
  "sandbox": null
};
