export default {
  "id": "chemistry-starter",
  "subject": "chemistry",
  "level": "beginner",
  "title": "Change that lasts",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "An ice cube melts beside an iron gate. The gate has orange flakes. Has each material become a different substance?",
    "tutorLine": "Ask what is present afterwards."
  },
  "play": {
    "hints": [
      "Is a new substance made in each change?",
      "Is melted ice still water?",
      "Can toast become bread again?"
    ],
    "kind": "sort",
    "prompt": "Ice melts and iron rusts. Sort each change: is a new substance made?",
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
        "text": "Ice cube melting",
        "bin": "physical",
        "obj": "ice"
      },
      {
        "text": "Iron gate rusting",
        "obj": "gate",
        "bin": "chemical"
      },
      {
        "text": "Water freezing",
        "bin": "physical",
        "obj": "water"
      },
      {
        "text": "Wood burning",
        "bin": "chemical",
        "obj": "flame"
      },
      {
        "text": "Butter softening",
        "obj": "butter",
        "bin": "physical"
      },
      {
        "text": "Bread toasting",
        "obj": "bread",
        "bin": "chemical"
      }
    ],
    "tutorLine": "New substance, or same stuff?",
    "why": "Rust, ash and toast are new substances. Melted ice is still water.",
    "bridge": "Let’s follow the substance."
  },
  "goal": [
    "Classify a change using the substance present afterwards",
    "Explain why a change in appearance alone gives limited evidence"
  ],
  "definitions": [
    {
      "term": "Substance",
      "meaning": "A material with its own chemical identity, such as water or iron."
    },
    {
      "term": "State",
      "meaning": "The solid, liquid or gas form of a substance."
    },
    {
      "term": "Physical change",
      "meaning": "A change that leaves the chemical identity of the substance the same."
    },
    {
      "term": "Chemical change",
      "meaning": "A change in which one or more new substances form."
    }
  ],
  "concept": [
    {
      "title": "Follow the substance",
      "scene": "ice-melt",
      "body": "Ice is solid water. A puddle made by melting ice is liquid water. The state changed while the substance stayed water.",
      "alt": "Picture the label on a sample jar. You would still write “water” on it after the ice melted.",
      "tutorLine": "Ask what is present afterwards.",
      "math": "solid water → liquid water"
    },
    {
      "title": "Look for a new substance",
      "scene": "rusting",
      "body": "Iron can react with oxygen and water to form rust. Rust has a different chemical identity from the iron it came from.",
      "alt": "Imagine sorting samples into drawers by substance. A bent iron nail belongs in the iron drawer. The rust scraped from its surface needs a different label.",
      "tutorLine": "A different appearance is a clue to investigate.",
      "math": "iron + oxygen + water → rust"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Classify a crushed ice cube",
      "steps": [
        "Before crushing, the cube is solid water.",
        "After crushing, each piece is still solid water.",
        "Only size and shape changed. This is a physical change."
      ],
      "tutorLine": "Think about the smallest piece you can see."
    },
    {
      "kind": "real-world",
      "title": "Inspect a workshop gate",
      "scene": "rusting",
      "steps": [
        "A dent changes the shape of an iron gate.",
        "A damp patch on the gate later develops rust.",
        "The dent is physical. The rust formed in a chemical change."
      ],
      "tutorLine": "Separate the two observations."
    },
    {
      "kind": "activity",
      "title": "Explore the City trail",
      "body": "Visit the City trail and return to finish your material-change checks.",
      "activityId": "city",
      "tutorLine": "Watch for materials you could describe before and after a change."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "chemistry-starter-apply",
      "visual": {"kind":"scene","name":"rusting","at":0.85,"still":true},
      "hints": [
        "Is rust the same substance as iron?",
        "What does iron react with to make rust?",
        "Is a change that makes a new substance physical or chemical?"
      ],
      "nudges": {
        "0": "Is rust just iron in a new shape?",
        "2": "Has the iron melted or boiled?",
        "3": "Did the iron and oxygen just sit side by side, or join up?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "An iron panel develops rust. What kind of change formed the rust?",
      "options": [
        "Physical change of shape",
        "Chemical change",
        "Physical change of state",
        "Mixing without a reaction"
      ],
      "answer": 1,
      "why": "Rust is a new substance formed when iron reacts with oxygen in the presence of water."
    },
    {
      "type": "mcq",
      "id": "chemistry-starter-recall",
      "hints": [
        "Which of these changes can be undone easily?",
        "After the change, is it still the same substance?",
        "Which change only changes the state?"
      ],
      "nudges": {
        "1": "Can you turn ash back into wood?",
        "2": "Is rust the same substance as iron?",
        "3": "Can a cooked egg be uncooked?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "Which example is a physical change?",
      "options": [
        "Melting ice",
        "Burning wood",
        "Rusting iron",
        "Cooking an egg"
      ],
      "answer": 0,
      "why": "The melted water has changed state and is still water."
    },
    {
      "type": "mcq",
      "id": "chemistry-starter-compare",
      "hints": [
        "What makes a change chemical?",
        "Which choices only describe size, shape or position?",
        "Which observation tells you something new was made?"
      ],
      "nudges": {
        "0": "Can a substance get smaller without changing what it is?",
        "1": "If you move a sample, does it become a new substance?",
        "2": "If you flatten clay, is it still clay?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "Which observation most directly establishes a chemical change?",
      "options": [
        "The sample got smaller",
        "The sample changed position",
        "The sample became flat",
        "A new substance was identified"
      ],
      "answer": 3,
      "why": "A chemical change is defined by the formation of a new substance."
    },
    {
      "type": "mcq",
      "id": "chemistry-starter-transfer",
      "hints": [
        "Does cutting change what the wire is made of?",
        "What changes when you cut a wire: its material or its length?",
        "Which choice is still copper?"
      ],
      "nudges": {
        "0": "Can scissors make a new metal?",
        "1": "Does cutting heat copper enough to make a gas?",
        "3": "Does a cut make a new substance, or just two new ends?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "A worker cuts copper wire into short pieces. What remains?",
      "options": [
        "A new metal",
        "Copper turned into gas",
        "Copper in shorter lengths",
        "A chemical product at every cut"
      ],
      "answer": 2,
      "why": "Cutting changes the dimensions of the wire. The material remains copper."
    },
    {
      "type": "mcq",
      "id": "chemistry-starter-mistake",
      "visual": {"kind":"scene","name":"boiling","at":0.55,"still":true},
      "hints": [
        "When water boils, what state does it change into?",
        "Is boiling a change of state, or a reaction?",
        "If no new substance forms, what must the gas be made of?"
      ],
      "nudges": {
        "0": "To make oxygen, water would have to break apart. Does a kettle do that?",
        "2": "To make hydrogen, water would have to break apart. Does boiling do that?",
        "3": "Can bubbles full of liquid float up?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "A learner says boiling water must be a chemical change because bubbles appear. What is in those bubbles during steady boiling?",
      "options": [
        "New oxygen made by boiling",
        "Water vapour",
        "New hydrogen made by boiling",
        "Liquid droplets only"
      ],
      "answer": 1,
      "why": "Boiling turns liquid water into water vapour. Bubbles can appear without a new substance forming."
    },
    {
      "type": "mcq",
      "id": "chemistry-starter-check",
      "hints": [
        "Which of these changes make a new substance?",
        "Can you find a pair with no new substance in either?",
        "Which pair contains only changes of shape or state?"
      ],
      "nudges": {
        "0": "Is rusting physical or chemical?",
        "1": "Is burning wood physical or chemical?",
        "2": "Does cooking an egg make a new substance?"
      },
      "skillId": "physical-and-chemical-change",
      "q": "Which pair shows two physical changes?",
      "options": [
        "Rusting iron and bending wire",
        "Burning wood and melting ice",
        "Cooking an egg and rusting iron",
        "Bending wire and freezing water"
      ],
      "answer": 3,
      "why": "Bending changes shape and freezing changes state. Both preserve the substances involved."
    },
    {
      "type": "play",
      "id": "chemistry-starter-play-q",
      "hints": [
        "Is rust the same stuff as iron?",
        "What kind of change makes a new substance?",
        "Which words make the sentence true?"
      ],
      "skillId": "physical-and-chemical-change",
      "q": "Complete the sentence.",
      "play": {
        "kind": "slots",
        "sentence": "Rust is a ___ substance, so rusting is a ___ change.",
        "slots": [
          {
            "id": "what",
            "label": "Substance",
            "accept": [
              "new"
            ]
          },
          {
            "id": "kind",
            "label": "Change",
            "accept": [
              "chemical"
            ]
          }
        ],
        "pieces": [
          {
            "id": "new",
            "text": "new"
          },
          {
            "id": "same",
            "text": "the same"
          },
          {
            "id": "chemical",
            "text": "chemical"
          },
          {
            "id": "physical",
            "text": "physical"
          }
        ]
      },
      "reveal": "Rust is a new substance, so rusting is a chemical change",
      "why": "A new substance means a chemical change."
    },
    {
      "type": "explain",
      "id": "chemistry-starter-explain",
      "hints": [
        "Is the broken cup still made of the same material?",
        "Was a new substance formed when it broke?",
        "Does being hard to fix make a change chemical?"
      ],
      "skillId": "physical-and-chemical-change",
      "q": "A ceramic cup breaks and is hard to put back together. Is that enough to call the break a chemical change? Explain.",
      "model": "No. The pieces are still ceramic. Whether a change is easy to reverse does not tell me that a new substance formed.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "A change of state can leave the substance the same.",
      "A chemical change forms a new substance.",
      "Use the identity of the material as evidence."
    ],
    "formula": "New substance formed → chemical change. Same substances throughout → physical change."
  },
  "sandbox": null
};
