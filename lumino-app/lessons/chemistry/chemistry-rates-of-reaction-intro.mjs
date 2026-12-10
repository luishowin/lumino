export default {
  "id": "chemistry-rates-of-reaction-intro",
  "subject": "chemistry",
  "topicId": "rates-of-reaction",
  "kind": "introduction",
  "level": "advanced",
  "title": "Introduction to Rates of reaction",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Two samples finish making the same volume of gas. What would tell you which reaction was faster at the start?",
    "tutorLine": "Use a change in volume and the matching change in time."
  },
  "play": {
    "kind": "sort",
    "prompt": "Chalk fizzes in acid. Which set-ups react faster?",
    "bins": [
      {
        "id": "fast",
        "label": "Faster",
        "obj": "flame"
      },
      {
        "id": "slow",
        "label": "Slower",
        "obj": "clock"
      }
    ],
    "items": [
      {
        "text": "Powdered chalk",
        "bin": "fast"
      },
      {
        "text": "One big lump of chalk",
        "bin": "slow"
      },
      {
        "text": "Warm acid",
        "bin": "fast"
      },
      {
        "text": "Cold acid",
        "bin": "slow"
      },
      {
        "text": "Concentrated acid",
        "bin": "fast"
      },
      {
        "text": "Dilute acid",
        "bin": "slow"
      }
    ],
    "tutorLine": "More collisions, faster reaction.",
    "why": "More surface, more heat and more particles all mean more collisions each second.",
    "bridge": "Now let’s read rate from a graph."
  },
  "goal": [
    "Calculate an average reaction rate",
    "Interpret changing slope on a product–time graph"
  ],
  "definitions": [
    {
      "term": "Rate",
      "meaning": "Change in a measured quantity per unit time."
    },
    {
      "term": "Gradient",
      "meaning": "Vertical change divided by horizontal change on a graph."
    },
    {
      "term": "Catalyst",
      "meaning": "A substance that increases reaction rate and is chemically unchanged overall."
    }
  ],
  "concept": [
    {
      "title": "Read change over time",
      "body": "A steeper upward section of a product–time graph means product is accumulating faster on the same axes.",
      "alt": "Compare the rise over the same short time interval on each curve.",
      "tutorLine": "Look separately at slope and final height."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Measure a gas",
      "steps": [
        "A reaction produces 24 cm³ of gas in 8 s.",
        "Its average rate over this interval is 3 cm³/s."
      ],
      "tutorLine": "Use a change in volume and the matching change in time."
    },
    {
      "kind": "real-world",
      "title": "Compare two trials",
      "steps": [
        "Two curves level off at 50 cm³, but one rises more steeply at first.",
        "Both give the same final volume. The steeper initial curve indicates a faster start."
      ],
      "tutorLine": "Look separately at slope and final height."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "chemistry-rates-of-reaction-intro-term",
      "skillId": "rates-of-reaction",
      "q": "Which term fits this description? Vertical change divided by horizontal change on a graph.",
      "options": [
        "Gradient",
        "Yield",
        "Rate",
        "Catalyst"
      ],
      "answer": 0,
      "why": "Gradient — Vertical change divided by horizontal change on a graph."
    },
    {
      "type": "mcq",
      "id": "chemistry-rates-of-reaction-intro-apply",
      "skillId": "rates-of-reaction",
      "q": "Volume rises from 10 to 22 cm³ in 4 s. Average rate?",
      "options": [
        "8 cm³/s",
        "3 cm³/s",
        "5.5 cm³/s",
        "12 cm³/s"
      ],
      "answer": 1,
      "why": "Divide the increase of 12 by 4."
    },
    {
      "type": "mcq",
      "id": "chemistry-rates-of-reaction-intro-check",
      "skillId": "rates-of-reaction",
      "q": "A horizontal product–time line means…",
      "options": [
        "Product doubles",
        "Rate is greatest",
        "No measured increase in product",
        "Time has stopped"
      ],
      "answer": 2,
      "why": "The measured quantity stays constant as time passes."
    },
    {
      "type": "play",
      "id": "chemistry-rates-of-reaction-intro-play-q",
      "skillId": "rates-of-reaction",
      "q": "Rank the reactions by how fast they start, fastest first.",
      "play": {
        "kind": "order",
        "items": [
          "Lump in cold acid",
          "Powder in hot acid",
          "Powder in cold acid"
        ],
        "answer": [
          "Powder in hot acid",
          "Powder in cold acid",
          "Lump in cold acid"
        ]
      },
      "reveal": "Powder in hot acid, powder in cold acid, lump in cold acid",
      "why": "Heat and a large surface area both speed up the start of a reaction."
    },
    {
      "type": "explain",
      "id": "chemistry-rates-of-reaction-intro-explain",
      "skillId": "rates-of-reaction",
      "q": "Why compare initial slopes using the same axis scales?",
      "input": [
        "type",
        "speech"
      ],
      "model": "The visual steepness depends on the scales. Compare changes in the same units over time."
    }
  ],
  "summary": {
    "takeaways": [
      "A steeper upward section of a product–time graph means product is accumulating faster on the same axes.",
      "Its average rate over this interval is 3 cm³/s.",
      "Both give the same final volume. The steeper initial curve indicates a faster start."
    ],
    "formula": "Average rate = change in quantity ÷ elapsed time"
  },
  "sandbox": null
};
