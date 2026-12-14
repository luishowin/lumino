export default {
  "id": "biology-starter",
  "subject": "biology",
  "level": "beginner",
  "title": "Power from light",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A plant near a window grows new leaves. Where does it get the materials and energy to make sugar?",
    "tutorLine": "Separate what goes in from what is made."
  },
  "play": {
    "hints": [
      "How many carbon atoms does one glucose need?",
      "How many carbon atoms does each carbon dioxide bring?",
      "How many carbon dioxides make enough?"
    ],
    "kind": "collect",
    "prompt": "One glucose needs 6 carbon atoms, and each carbon dioxide brings one. Drag carbon dioxide into the leaf until it can make one glucose.",
    "container": "leaf",
    "containerLabel": "Leaf",
    "target": 6,
    "unit": "CO₂",
    "boxLabel": "Air",
    "items": [
      {
        "obj": "co2",
        "count": 8
      }
    ],
    "tutorLine": "Six carbons make one sugar.",
    "why": "6 CO₂ supply the 6 carbon atoms in one glucose.",
    "bridge": "The air is a building material! Let’s trace it."
  },
  "goal": [
    "Identify the materials and energy source for photosynthesis",
    "Predict how darkness affects sugar production by photosynthesis"
  ],
  "definitions": [
    {
      "term": "Photosynthesis",
      "meaning": "The process plants use to make sugars using light energy."
    },
    {
      "term": "Glucose",
      "meaning": "A sugar plants make during photosynthesis."
    },
    {
      "term": "Carbon dioxide",
      "meaning": "A gas in the air that supplies carbon for making sugar."
    },
    {
      "term": "Chlorophyll",
      "meaning": "The green substance in plants that absorbs light energy."
    },
    {
      "term": "Oxygen",
      "meaning": "A gas released during photosynthesis."
    }
  ],
  "concept": [
    {
      "title": "Trace the materials",
      "scene": "photosynthesis",
      "body": "A leaf takes in carbon dioxide from the air. Water absorbed by the roots reaches the leaves. The plant uses both materials to make glucose and releases oxygen.",
      "alt": "Imagine sorting four labels at the leaf door. Carbon dioxide and water go on the “in” side. Glucose and oxygen go on the “made here” side.",
      "tutorLine": "Separate what goes in from what is made.",
      "math": "carbon dioxide + water → glucose + oxygen"
    },
    {
      "title": "Find the energy source",
      "body": "Chlorophyll absorbs light. This energy drives photosynthesis. In darkness the plant can use stored food, but photosynthesis stops.",
      "alt": "Think of a workshop with supplies on the shelf. The materials can still be there when the power goes off, even though production stops.",
      "tutorLine": "Keep the energy source separate from the materials.",
      "math": "Light energy drives sugar production."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Predict the effect of shade and darkness",
      "steps": [
        "A green leaf has water and carbon dioxide available.",
        "The leaf is moved into complete darkness.",
        "It lacks light energy, so it stops making new glucose by photosynthesis."
      ],
      "tutorLine": "Which requirement has changed?"
    },
    {
      "kind": "real-world",
      "title": "Explain a windowsill display",
      "steps": [
        "A gardener places a watered plant where light reaches its leaves.",
        "Its roots supply water. Its leaves take in carbon dioxide.",
        "With light energy the plant can use both to make sugar."
      ],
      "tutorLine": "Trace each input to its source."
    },
    {
      "kind": "activity",
      "title": "Explore the Rainforest trail",
      "body": "Visit the Rainforest trail, then return to trace what plants need.",
      "activityId": "rainforest",
      "tutorLine": "Look for places where light reaches the leaves."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "biology-starter-apply",
      "visual": {"kind":"scene","name":"photosynthesis","at":0,"still":true},
      "hints": [
        "What does photosynthesis need that darkness takes away?",
        "Can a plant still use food it stored earlier?",
        "Which process needs light to keep going?"
      ],
      "nudges": {
        "0": "Does darkness dry the soil?",
        "2": "Can the plant use stored sugar without light?",
        "3": "Does darkness remove carbon dioxide from the air?"
      },
      "skillId": "photosynthesis",
      "q": "A garden stays in complete darkness. Which process stops?",
      "options": [
        "Water remaining in the soil",
        "Making glucose by photosynthesis",
        "The plant using stored sugar",
        "Carbon dioxide being present in the air"
      ],
      "answer": 1,
      "why": "Photosynthesis requires light energy. Stored sugar can still be used in the dark."
    },
    {
      "type": "mcq",
      "id": "biology-starter-recall",
      "hints": [
        "Which gas do we breathe out?",
        "Which gas has carbon in it?",
        "Plants give out one gas. Is that the one they take in?"
      ],
      "nudges": {
        "1": "Oxygen is given out by plants. Is it taken in for photosynthesis?",
        "2": "Nitrogen is in the air, but is it used to make sugar?",
        "3": "Do plants take hydrogen gas from the air?"
      },
      "skillId": "photosynthesis",
      "q": "Which gas do plants take in for photosynthesis?",
      "options": [
        "Carbon dioxide",
        "Oxygen",
        "Nitrogen",
        "Hydrogen"
      ],
      "answer": 0,
      "why": "Carbon dioxide supplies carbon used to make sugar."
    },
    {
      "type": "mcq",
      "id": "biology-starter-compare",
      "hints": [
        "Is a raw material matter, or energy?",
        "Where does a plant get its water?",
        "Which gas supplies the carbon for sugar?"
      ],
      "nudges": {
        "0": "Glucose and oxygen are products. Are they used up, or made?",
        "1": "Is light a material, or energy?",
        "2": "Does chlorophyll get used up, or does it absorb light?"
      },
      "skillId": "photosynthesis",
      "q": "Which pair gives the two raw materials for photosynthesis?",
      "options": [
        "Glucose and oxygen",
        "Light and glucose",
        "Water and chlorophyll",
        "Water and carbon dioxide"
      ],
      "answer": 3,
      "why": "Water and carbon dioxide supply matter. Chlorophyll absorbs the light energy used in the process."
    },
    {
      "type": "mcq",
      "id": "biology-starter-transfer",
      "hints": [
        "What is glucose made of?",
        "Which input supplies the carbon atoms?",
        "If that input is missing, what is the plant short of?"
      ],
      "nudges": {
        "0": "The plant is watered. Does it lack water?",
        "1": "Does chlorophyll disappear without carbon dioxide?",
        "3": "Is light a material, or energy?"
      },
      "skillId": "photosynthesis",
      "q": "A watered plant has light but no carbon dioxide available. Why can it no longer make glucose by photosynthesis?",
      "options": [
        "Its leaves have no water",
        "Its chlorophyll disappears immediately",
        "It lacks a source of carbon for the sugar",
        "Light has become a raw material"
      ],
      "answer": 2,
      "why": "Carbon dioxide supplies the carbon in the sugar. Light provides energy."
    },
    {
      "type": "mcq",
      "id": "biology-starter-mistake",
      "hints": [
        "Is light a substance made of atoms?",
        "What does light give the plant?",
        "Where do the atoms in sugar come from?"
      ],
      "nudges": {
        "0": "Does light contain carbon atoms?",
        "2": "Is water a raw material that the plant still needs?",
        "3": "Is light released as a gas?"
      },
      "skillId": "photosynthesis",
      "q": "A learner lists sunlight as a substance that becomes part of a sugar molecule. What should change?",
      "options": [
        "List light as the source of carbon",
        "List light as the energy source",
        "Replace water with light",
        "List light as a gas released"
      ],
      "answer": 1,
      "why": "Light supplies energy. The materials for making glucose come from carbon dioxide and water."
    },
    {
      "type": "mcq",
      "id": "biology-starter-check",
      "hints": [
        "What does photosynthesis make?",
        "Which side of the word equation is the product side?",
        "Which gas does the leaf release?"
      ],
      "nudges": {
        "0": "Are water and light made, or used?",
        "1": "Is chlorophyll made during photosynthesis, or used?",
        "2": "Is carbon dioxide made, or used?"
      },
      "skillId": "photosynthesis",
      "q": "Which pair is produced during photosynthesis?",
      "options": [
        "Water and light",
        "Oxygen and chlorophyll",
        "Carbon dioxide and glucose",
        "Glucose and oxygen"
      ],
      "answer": 3,
      "why": "The word equation puts glucose and oxygen on the product side."
    },
    {
      "type": "play",
      "id": "biology-starter-play-q",
      "hints": [
        "What gives the leaf energy?",
        "Which gas does the leaf take in?",
        "What comes up from the roots?"
      ],
      "skillId": "photosynthesis",
      "q": "Drag in what the leaf needs to make sugar.",
      "play": {
        "kind": "slots",
        "center": "leaf",
        "result": [
          "glucose",
          "o2"
        ],
        "slots": [
          {
            "id": "light",
            "label": "Energy from…",
            "accept": [
              "sun"
            ]
          },
          {
            "id": "air",
            "label": "From the air",
            "accept": [
              "co2"
            ]
          },
          {
            "id": "roots",
            "label": "From the roots",
            "accept": [
              "water"
            ]
          }
        ],
        "pieces": [
          {
            "id": "sun",
            "obj": "sun",
            "text": "Sunlight"
          },
          {
            "id": "co2",
            "obj": "co2",
            "text": "Carbon dioxide"
          },
          {
            "id": "water",
            "obj": "water",
            "text": "Water"
          },
          {
            "id": "o2",
            "obj": "o2",
            "text": "Oxygen"
          }
        ]
      },
      "reveal": "Sunlight, carbon dioxide and water",
      "why": "Light energy, carbon dioxide and water make glucose and oxygen."
    },
    {
      "type": "explain",
      "id": "biology-starter-explain",
      "hints": [
        "What does water give the plant: energy or material?",
        "What does light give the plant?",
        "Can one input do the job of the other?"
      ],
      "skillId": "photosynthesis",
      "q": "Explain why watering a plant cannot replace light for photosynthesis.",
      "model": "Water supplies material. Light supplies energy absorbed by chlorophyll. A plant needs both roles filled to make sugar by photosynthesis.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Water and carbon dioxide supply materials.",
      "Chlorophyll absorbs light energy.",
      "Glucose and oxygen are products."
    ],
    "formula": "Carbon dioxide + water → glucose + oxygen (using light energy)"
  },
  "sandbox": null
};
