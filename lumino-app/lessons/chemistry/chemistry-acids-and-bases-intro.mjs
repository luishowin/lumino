export default {
  "id": "chemistry-acids-and-bases-intro",
  "subject": "chemistry",
  "topicId": "acids-and-bases",
  "kind": "introduction",
  "level": "intermediate",
  "title": "Introduction to Acids and bases",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "An acidic solution and an alkaline solution can move each other’s pH towards neutral. What happens to their ions?",
    "tutorLine": "Identify which ions form water."
  },
  "play": {
    "hints": [
      "What pH do you start at?",
      "How much does each drop raise the pH?",
      "How many steps is it from 3 up to 7?"
    ],
    "kind": "collect",
    "prompt": "The beaker holds acid at pH 3. In this model each drop of alkali raises the pH by 1. Add drops until it is neutral, pH 7.",
    "container": "beaker",
    "containerLabel": "Beaker",
    "start": 3,
    "target": 7,
    "unit": "pH",
    "boxLabel": "Alkali drops",
    "items": [
      {
        "obj": "drop",
        "count": 6
      }
    ],
    "colors": [
      [
        0,
        "#F0313F"
      ],
      [
        5,
        "#FF8A1F"
      ],
      [
        6,
        "#FFE135"
      ],
      [
        7,
        "#3CC94B"
      ],
      [
        8,
        "#3BB4FF"
      ],
      [
        9,
        "#6A1FD1"
      ]
    ],
    "tutorLine": "Watch the colour: green means neutral.",
    "why": "Four drops took pH 3 up to 7. Too many and it turns alkaline.",
    "bridge": "Acid and alkali cancel out. Let’s see what the ions do."
  },
  "goal": [
    "Interpret pH in aqueous solutions",
    "Predict the products of neutralisation with a hydroxide"
  ],
  "definitions": [
    {
      "term": "Acid",
      "meaning": "A substance that produces hydrogen ions in water."
    },
    {
      "term": "Alkali",
      "meaning": "A soluble base that produces hydroxide ions in water."
    },
    {
      "term": "Neutralisation",
      "meaning": "A reaction between an acid and a base."
    }
  ],
  "concept": [
    {
      "title": "Account for ions",
      "scene": "neutralise",
      "body": "In acid–alkali neutralisation, hydrogen ions react with hydroxide ions to make water.",
      "alt": "Pair each H⁺ with one OH⁻ and count the two hydrogens and one oxygen in the product.",
      "tutorLine": "Read the value against the neutral point."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Name the products",
      "scene": "neutralise",
      "steps": [
        "Hydrochloric acid reacts with sodium hydroxide.",
        "The products are sodium chloride and water."
      ],
      "tutorLine": "Identify which ions form water."
    },
    {
      "kind": "real-world",
      "title": "Read a water sample",
      "steps": [
        "A sample at room temperature has pH 5.",
        "It is acidic. A neutral sample at the same temperature is near pH 7."
      ],
      "tutorLine": "Read the value against the neutral point."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "chemistry-acids-and-bases-intro-term",
      "hints": [
        "Does the description mention hydroxide ions or hydrogen ions?",
        "Which choices name a kind of substance?",
        "Soap is one of these. Which one is it?"
      ],
      "nudges": {
        "0": "Acids make hydrogen ions. Does the description say hydrogen?",
        "1": "Neutralisation is a reaction. Is the description a reaction or a substance?",
        "3": "A salt is made in neutralisation. Does a salt make hydroxide ions?"
      },
      "skillId": "acids-and-bases",
      "q": "Which term fits this description? A soluble base that produces hydroxide ions in water.",
      "options": [
        "Acid",
        "Neutralisation",
        "Alkali",
        "Salt"
      ],
      "answer": 2,
      "why": "Alkali — A soluble base that produces hydroxide ions in water."
    },
    {
      "type": "mcq",
      "id": "chemistry-acids-and-bases-intro-apply",
      "hints": [
        "What pH is neutral?",
        "Are alkalis above or below neutral?",
        "Which choice is above neutral?"
      ],
      "nudges": {
        "0": "Is 3 below or above neutral?",
        "1": "What is pH 7 called?",
        "3": "Is pH 1 strongly acidic or strongly alkaline?"
      },
      "skillId": "acids-and-bases",
      "q": "Which pH is alkaline at room temperature?",
      "options": [
        "3",
        "7",
        "10",
        "1"
      ],
      "answer": 2,
      "why": "An alkaline solution has a pH above 7 at room temperature."
    },
    {
      "type": "mcq",
      "id": "chemistry-acids-and-bases-intro-check",
      "hints": [
        "What does H⁺ bring, and what does OH⁻ bring?",
        "How many hydrogens and oxygens are there altogether?",
        "Put the atoms together. Which choice has exactly those atoms?"
      ],
      "nudges": {
        "0": "Where would the hydrogen atoms go if only O₂ formed?",
        "1": "Where would the oxygen go if only H₂ formed?",
        "2": "Are there any sodium or chlorine atoms in H⁺ and OH⁻?"
      },
      "skillId": "acids-and-bases",
      "q": "Which particle forms when H⁺ reacts with OH⁻?",
      "options": [
        "O₂",
        "H₂",
        "NaCl",
        "H₂O"
      ],
      "answer": 3,
      "why": "The two ions combine to form a water molecule."
    },
    {
      "type": "play",
      "id": "chemistry-acids-and-bases-intro-play-q",
      "hints": [
        "Which of these taste sour?",
        "Which of these feel soapy?",
        "Which have a pH of 7?"
      ],
      "skillId": "acids-and-bases",
      "q": "Sort each substance: acid, neutral or alkali?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "acid",
            "label": "Acid: pH below 7",
            "obj": "lemon"
          },
          {
            "id": "neutral",
            "label": "Neutral: pH 7",
            "obj": "water"
          },
          {
            "id": "alkali",
            "label": "Alkali: pH above 7",
            "obj": "soap"
          }
        ],
        "items": [
          {
            "text": "Lemon juice",
            "bin": "acid",
            "obj": "lemon"
          },
          {
            "text": "Soap",
            "bin": "alkali",
            "obj": "soap"
          },
          {
            "text": "Pure water",
            "bin": "neutral",
            "obj": "water"
          },
          {
            "text": "Vinegar",
            "obj": "bottle",
            "bin": "acid"
          },
          {
            "text": "Toothpaste",
            "obj": "toothpaste",
            "bin": "alkali"
          },
          {
            "text": "Salt water",
            "obj": "salt",
            "bin": "neutral"
          }
        ]
      },
      "reveal": "Acid: lemon juice, vinegar. Neutral: pure water, salt water. Alkali: soap, toothpaste",
      "why": "Sour things tend to be acids; soaps and toothpaste are mild alkalis."
    },
    {
      "type": "explain",
      "id": "chemistry-acids-and-bases-intro-explain",
      "hints": [
        "Did enough alkali go in to use up all the acid?",
        "What pH would the mixture show if acid were left over?",
        "How could you tell when it is exactly neutral?"
      ],
      "skillId": "acids-and-bases",
      "q": "Why might a mixture still be acidic after some alkali is added?",
      "input": [
        "type",
        "speech"
      ],
      "model": "The acid can be in excess, leaving hydrogen ions after the hydroxide ions have reacted."
    }
  ],
  "summary": {
    "takeaways": [
      "In acid–alkali neutralisation, hydrogen ions react with hydroxide ions to make water.",
      "The products are sodium chloride and water.",
      "It is acidic. A neutral sample at the same temperature is near pH 7."
    ],
    "formula": "H⁺ + OH⁻ → H₂O"
  },
  "sandbox": null
};
