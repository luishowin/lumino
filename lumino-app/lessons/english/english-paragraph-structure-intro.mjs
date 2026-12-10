export default {
  "id": "english-paragraph-structure-intro",
  "subject": "english",
  "topicId": "paragraph-structure",
  "kind": "introduction",
  "level": "beginner",
  "title": "Introduction to Paragraphs and opening sentences",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A paragraph begins with a bus fare and ends with a football score. What would help a reader follow the journey?",
    "tutorLine": "Look for the idea the details share."
  },
  "play": {
    "kind": "order",
    "prompt": "Put the sentences in order to make a clear paragraph.",
    "items": [
      "Then the bus broke down near the market.",
      "Getting to the match was an adventure.",
      "We ran the last kilometre and arrived at half-time.",
      "First, the bus fare had gone up to fifty shillings."
    ],
    "answer": [
      "Getting to the match was an adventure.",
      "First, the bus fare had gone up to fifty shillings.",
      "Then the bus broke down near the market.",
      "We ran the last kilometre and arrived at half-time."
    ],
    "tutorLine": "Which sentence tells us what it is all about?",
    "why": "The opening sentence sets the topic; the details follow in time order.",
    "bridge": "A good opening gives every detail a purpose."
  },
  "goal": [
    "Identify the main idea of a paragraph",
    "Choose an opening and details that develop one idea"
  ],
  "definitions": [
    {
      "term": "Topic sentence",
      "meaning": "A sentence expressing a paragraph’s main idea."
    },
    {
      "term": "Supporting detail",
      "meaning": "A fact, example or explanation that develops the main idea."
    },
    {
      "term": "Transition",
      "meaning": "A word or phrase showing a relationship between ideas."
    }
  ],
  "concept": [
    {
      "title": "Give details a purpose",
      "body": "A focused paragraph develops a central idea. Each detail gives the reader another reason or example.",
      "alt": "Imagine giving the paragraph a short heading. Check whether every sentence belongs under it.",
      "tutorLine": "Where would a reader expect the scores?"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Choose an opening",
      "steps": [
        "The details describe later buses and new weekend routes.",
        "“The bus service now offers more ways to travel” covers both changes."
      ],
      "tutorLine": "Look for the idea the details share."
    },
    {
      "kind": "real-world",
      "title": "Edit a club newsletter",
      "steps": [
        "A paragraph explains how the club saves water. One sentence lists last week’s football scores.",
        "Move the scores to a sports paragraph to keep the water-saving story focused."
      ],
      "tutorLine": "Where would a reader expect the scores?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "english-paragraph-structure-intro-term",
      "skillId": "paragraph-structure",
      "q": "Which term fits this description? A fact, example or explanation that develops the main idea.",
      "options": [
        "Supporting detail",
        "Conclusion",
        "Topic sentence",
        "Transition"
      ],
      "answer": 0,
      "why": "Supporting detail — A fact, example or explanation that develops the main idea."
    },
    {
      "type": "mcq",
      "id": "english-paragraph-structure-intro-apply",
      "skillId": "paragraph-structure",
      "q": "Which detail supports “Our library makes reading easier”?",
      "options": [
        "The market sells fruit",
        "The road is steep",
        "The library lends large-print books",
        "Our team won"
      ],
      "answer": 2,
      "why": "Large-print books directly show how access to reading improves."
    },
    {
      "type": "mcq",
      "id": "english-paragraph-structure-intro-check",
      "skillId": "paragraph-structure",
      "q": "A paragraph shifts to a different main idea. What usually helps?",
      "options": [
        "Remove all examples",
        "Start a new paragraph",
        "Repeat the first sentence",
        "Add a longer word"
      ],
      "answer": 1,
      "why": "A new paragraph signals the change of focus."
    },
    {
      "type": "play",
      "id": "english-paragraph-structure-intro-play-q",
      "skillId": "paragraph-structure",
      "q": "Sort the sentences: topic sentence or supporting detail?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "topic",
            "label": "Topic sentence",
            "obj": "book"
          },
          {
            "id": "detail",
            "label": "Supporting detail",
            "obj": "magnifier"
          }
        ],
        "items": [
          {
            "text": "Our school garden feeds the whole class.",
            "bin": "topic"
          },
          {
            "text": "We grow sukuma wiki and beans.",
            "bin": "detail"
          },
          {
            "text": "Market day is the busiest day in our town.",
            "bin": "topic"
          },
          {
            "text": "Traders arrive before sunrise.",
            "bin": "detail"
          },
          {
            "text": "Every Friday we pick ripe tomatoes.",
            "bin": "detail"
          },
          {
            "text": "Buses come in from every village.",
            "bin": "detail"
          }
        ]
      },
      "reveal": "Topic: the garden and market-day sentences. The rest are details",
      "why": "A topic sentence states the main idea; details give examples of it."
    },
    {
      "type": "explain",
      "id": "english-paragraph-structure-intro-explain",
      "skillId": "paragraph-structure",
      "q": "Why might “Lots of things happened” be a weak opening?",
      "input": [
        "type",
        "speech"
      ],
      "model": "It gives little guidance about the particular idea the following details will develop."
    }
  ],
  "summary": {
    "takeaways": [
      "A focused paragraph develops a central idea. Each detail gives the reader another reason or example.",
      "“The bus service now offers more ways to travel” covers both changes.",
      "Move the scores to a sports paragraph to keep the water-saving story focused."
    ],
    "formula": "Give each paragraph a clear focus."
  },
  "sandbox": null
};
