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
    "hints": [
      "For each change, is anything new made?",
      "After the change, could you get the original back?",
      "Which card are you surest about?"
    ],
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
        "obj": "wire",
        "bin": "physical"
      },
      {
        "text": "Silver tarnishing",
        "obj": "coin",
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
      "scene": "atoms-rearrange",
      "body": "A chemical change rearranges atoms into different substances.",
      "alt": "Imagine rebuilding models from the same set of atoms. The pieces stay, but a different arrangement can make a different substance.",
      "tutorLine": "Track the atoms across the change."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Read a word equation",
      "scene": "atoms-rearrange",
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
      "hints": [
        "Is the substance in the description there before the reaction, or after it?",
        "What do we call what comes out at the end of a process?",
        "In “A + B → C”, which side is C on, and what is it called?"
      ],
      "nudges": {
        "0": "A reactant goes into a reaction. Is that before or after?",
        "2": "In a mixture, are new substances formed?",
        "3": "Does a physical change form a new substance?"
      },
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
      "hints": [
        "Which changes only change shape or state?",
        "After the change, is it still the same stuff?",
        "Which one leaves behind something new, with a different colour and feel?"
      ],
      "nudges": {
        "0": "Is broken glass still glass?",
        "1": "Is ice still water?",
        "3": "Is bent copper still copper?"
      },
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
      "visual": {"kind":"scene","name":"boiling","at":0.5,"still":true},
      "hints": [
        "Is boiling a change of state, or a reaction?",
        "When liquid water turns into a gas, what is the gas made of?",
        "Has any new substance been made?"
      ],
      "nudges": {
        "0": "To get hydrogen, water would have to be broken apart. Does a kettle do that?",
        "2": "Would boiling split water into new substances?",
        "3": "Is there any metal in water?"
      },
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
      "hints": [
        "What question decides it: is a new substance made?",
        "After boiling or chopping, is it still the same stuff?",
        "Can baked bread or sour milk turn back into what they were?"
      ],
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
            "obj": "nail",
            "bin": "chemical"
          },
          {
            "text": "Chopping wood",
            "obj": "log",
            "bin": "physical"
          },
          {
            "text": "Baking a cake",
            "bin": "chemical",
            "obj": "egg"
          },
          {
            "text": "Salt dissolving",
            "obj": "salt",
            "bin": "physical"
          },
          {
            "text": "Milk going sour",
            "obj": "milk",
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
      "visual": {"kind":"scene","name":"dissolving","at":0.55,"still":true},
      "hints": [
        "Can something look different and still be the same substance?",
        "What evidence shows a new substance was made?",
        "Could you test the stuff before and after?"
      ],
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
