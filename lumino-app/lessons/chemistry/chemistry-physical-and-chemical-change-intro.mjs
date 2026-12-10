export default {
  "id": "chemistry-physical-and-chemical-change-intro",
  "subject": "chemistry",
  "topicId": "physical-and-chemical-change",
  "kind": "introduction",
  "level": "beginner",
  "title": "Introduction to Physical and chemical change",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A jeweller can reshape silver wire or let its surface tarnish. Both change what you see. Would a polishing cloth and a pair of pliers do the same job?",
    "tutorLine": "Track the material as well as its appearance."
  },
  "play": {
    "kind": "sort",
    "prompt": "Is a new substance made? Sort each change.",
    "bins": [
      {
        "id": "physical",
        "label": "Physical change",
        "obj": "ice"
      },
      {
        "id": "chemical",
        "label": "Chemical change: new substance",
        "obj": "flame"
      }
    ],
    "items": [
      {
        "text": "Ice melting",
        "bin": "physical",
        "obj": "ice"
      },
      {
        "text": "Candle wax burning",
        "bin": "chemical",
        "obj": "candle"
      },
      {
        "text": "Sugar dissolving in tea",
        "bin": "physical",
        "obj": "sugar"
      },
      {
        "text": "Frying an egg",
        "bin": "chemical",
        "obj": "fried-egg"
      },
      {
        "text": "Bending silver wire",
        "bin": "physical"
      },
      {
        "text": "Silver tarnishing",
        "bin": "chemical"
      }
    ],
    "tutorLine": "Ask: is there a new substance?",
    "why": "Chemical changes make new substances; physical changes do not.",
    "bridge": "Let’s count the atoms to see why."
  },
  "goal": [
    "Describe a physical change and a chemical change using particles",
    "Use the names of reactants and products to explain whether a new substance formed"
  ],
  "definitions": [
    {
      "term": "Physical change",
      "meaning": "A change that keeps the same substances."
    },
    {
      "term": "Product",
      "meaning": "A substance formed in a chemical reaction."
    },
    {
      "term": "Reactant",
      "meaning": "A substance consumed in a chemical reaction."
    }
  ],
  "concept": [
    {
      "title": "Account for the atoms",
      "body": "A chemical change rearranges atoms into different substances.",
      "alt": "Imagine rebuilding models from the same set of atoms. The pieces stay, but a different arrangement can make a different substance.",
      "tutorLine": "Track the atoms across the change."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Read a word equation",
      "steps": [
        "Iron + sulfur → iron sulfide. The names on the left describe the starting substances.",
        "Iron sulfide is the product. Its particles contain atoms from both reactants."
      ],
      "tutorLine": "Follow the atoms from left to right."
    },
    {
      "kind": "real-world",
      "title": "Compare two changes to silver",
      "steps": [
        "Bending wire changes its shape while leaving the silver atoms in the metal.",
        "Tarnishing forms a layer of another substance, often silver sulfide, on the surface."
      ],
      "tutorLine": "In which case would you find a new substance at the surface?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "chemistry-physical-and-chemical-change-intro-term",
      "skillId": "physical-and-chemical-change",
      "q": "Which term fits this description? A substance formed in a chemical reaction.",
      "options": [
        "Reactant",
        "Product",
        "Mixture",
        "Physical change"
      ],
      "answer": 1,
      "why": "Product — A substance formed in a chemical reaction."
    },
    {
      "type": "mcq",
      "id": "chemistry-physical-and-chemical-change-intro-apply",
      "skillId": "physical-and-chemical-change",
      "q": "Which change forms a new substance?",
      "options": [
        "Breaking glass",
        "Freezing water",
        "Rusting iron",
        "Bending copper"
      ],
      "answer": 2,
      "why": "Rust contains compounds formed when iron reacts."
    },
    {
      "type": "mcq",
      "id": "chemistry-physical-and-chemical-change-intro-check",
      "skillId": "physical-and-chemical-change",
      "q": "Water boils and bubbles appear. The bubbles contain…",
      "options": [
        "Hydrogen only",
        "Water vapour",
        "Oxygen only",
        "A new metal"
      ],
      "answer": 1,
      "why": "Water has changed state while retaining its chemical identity."
    },
    {
      "type": "play",
      "id": "chemistry-physical-and-chemical-change-intro-play-q",
      "skillId": "physical-and-chemical-change",
      "q": "Sort these changes: physical or chemical?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "physical",
            "label": "Physical change",
            "obj": "ice"
          },
          {
            "id": "chemical",
            "label": "Chemical change: new substance",
            "obj": "flame"
          }
        ],
        "items": [
          {
            "text": "Water boiling",
            "bin": "physical",
            "obj": "water"
          },
          {
            "text": "Iron rusting",
            "bin": "chemical"
          },
          {
            "text": "Chopping wood",
            "bin": "physical"
          },
          {
            "text": "Baking a cake",
            "bin": "chemical",
            "obj": "egg"
          },
          {
            "text": "Salt dissolving",
            "bin": "physical"
          },
          {
            "text": "Milk going sour",
            "bin": "chemical"
          }
        ]
      },
      "reveal": "Physical: boiling, chopping, salt dissolving. Chemical: rusting, baking, milk souring",
      "why": "Rusting, baking and souring make new substances."
    },
    {
      "type": "explain",
      "id": "chemistry-physical-and-chemical-change-intro-explain",
      "skillId": "physical-and-chemical-change",
      "q": "Why is a change of appearance insufficient evidence of a reaction?",
      "input": [
        "type",
        "speech"
      ],
      "model": "A dent or a change of state can alter appearance while leaving the same substance."
    }
  ],
  "summary": {
    "takeaways": [
      "A physical change can alter shape or state while keeping the same substance.",
      "Atoms rearrange during a chemical reaction.",
      "Reactants are the starting substances and products are the substances formed."
    ],
    "formula": "Identify the substances before and after."
  },
  "sandbox": null
};
