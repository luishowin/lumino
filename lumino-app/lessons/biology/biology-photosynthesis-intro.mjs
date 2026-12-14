export default {
  "id": "biology-photosynthesis-intro",
  "subject": "biology",
  "topicId": "photosynthesis",
  "kind": "introduction",
  "level": "beginner",
  "title": "Introduction to Photosynthesis",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A young tree gains dry mass as it grows. How can some of that mass come from the air?",
    "tutorLine": "Distinguish a source of energy from a source of atoms."
  },
  "play": {
    "hints": [
      "What gives the leaf its energy?",
      "Which gas does the leaf take from the air?",
      "What do the roots bring up to the leaf?"
    ],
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
    ],
    "prompt": "Help the leaf make sugar. Drag in what it needs.",
    "tutorLine": "Energy, plus two materials.",
    "why": "Light energy turns carbon dioxide and water into glucose and oxygen.",
    "bridge": "So some of a tree’s mass comes from the air! Let’s see how."
  },
  "goal": [
    "Identify the inputs and products of photosynthesis",
    "Explain how light energy supports plant growth"
  ],
  "definitions": [
    {
      "term": "Glucose",
      "meaning": "A sugar plants make during photosynthesis."
    },
    {
      "term": "Chlorophyll",
      "meaning": "A green pigment that absorbs light for photosynthesis."
    },
    {
      "term": "Chloroplast",
      "meaning": "A cell structure where photosynthesis takes place."
    }
  ],
  "concept": [
    {
      "title": "Build sugars using light",
      "scene": "photosynthesis",
      "body": "Plants use light energy to make glucose from carbon dioxide and water, releasing oxygen.",
      "alt": "Follow the carbon from the air into sugar and then into new plant material.",
      "tutorLine": "Consider what else the leaf needs."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Trace the carbon",
      "steps": [
        "Roots absorb water while carbon dioxide enters a leaf through small pores.",
        "Carbon atoms from carbon dioxide become part of glucose."
      ],
      "tutorLine": "Distinguish a source of energy from a source of atoms."
    },
    {
      "kind": "real-world",
      "title": "Compare a shaded leaf",
      "steps": [
        "A leaf receives less light under a dense canopy.",
        "When light limits the rate, extra light can increase sugar production."
      ],
      "tutorLine": "Consider what else the leaf needs."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "biology-photosynthesis-intro-term",
      "hints": [
        "The description is a green pigment. Which choices are pigments?",
        "Is a chloroplast a pigment, or the place that holds one?",
        "Which choice is the green stuff itself?"
      ],
      "nudges": {
        "0": "Starch is stored food. Does it absorb light?",
        "1": "Glucose is made in photosynthesis. Does it absorb light?",
        "2": "A chloroplast is a structure in the cell. What green substance does it contain?"
      },
      "skillId": "photosynthesis",
      "q": "Which term fits this description? A green pigment that absorbs light for photosynthesis.",
      "options": [
        "Starch",
        "Glucose",
        "Chloroplast",
        "Chlorophyll"
      ],
      "answer": 3,
      "why": "Chlorophyll — A green pigment that absorbs light for photosynthesis."
    },
    {
      "type": "mcq",
      "id": "biology-photosynthesis-intro-apply",
      "hints": [
        "Which inputs are materials, and which is energy?",
        "Which choices contain carbon atoms?",
        "Which gas does the leaf take in from the air?"
      ],
      "nudges": {
        "0": "Is sunlight made of atoms, or is it energy?",
        "2": "Does oxygen contain any carbon?",
        "3": "Water is H₂O. Does it contain carbon?"
      },
      "skillId": "photosynthesis",
      "q": "Which supplies carbon for glucose?",
      "options": [
        "Sunlight",
        "Carbon dioxide",
        "Oxygen",
        "Water"
      ],
      "answer": 1,
      "why": "Carbon dioxide contains the carbon atoms incorporated into sugar."
    },
    {
      "type": "mcq",
      "id": "biology-photosynthesis-intro-check",
      "hints": [
        "Which choices are materials, and which gives energy?",
        "What does chlorophyll absorb?",
        "What does a plant stop getting when it is dark?"
      ],
      "nudges": {
        "0": "Glucose is made in photosynthesis. Is it an input or an output?",
        "1": "Is soil an energy source?",
        "3": "Is oxygen taken in, or given out?"
      },
      "skillId": "photosynthesis",
      "q": "Which is an energy input?",
      "options": [
        "Glucose",
        "Soil",
        "Light",
        "Oxygen"
      ],
      "answer": 2,
      "why": "Light supplies the energy for photosynthesis."
    },
    {
      "type": "play",
      "id": "biology-photosynthesis-intro-play-q",
      "hints": [
        "What does the leaf need to make sugar?",
        "What does the leaf make?",
        "Which gas do we breathe in that leaves give out?"
      ],
      "skillId": "photosynthesis",
      "q": "Sort the substances: does the leaf take it in, or give it out?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "in",
            "label": "Taken in",
            "obj": "leaf"
          },
          {
            "id": "out",
            "label": "Made and given out",
            "obj": "o2"
          }
        ],
        "items": [
          {
            "text": "Carbon dioxide",
            "bin": "in",
            "obj": "co2"
          },
          {
            "text": "Glucose",
            "bin": "out",
            "obj": "glucose"
          },
          {
            "text": "Water",
            "bin": "in",
            "obj": "water"
          },
          {
            "text": "Oxygen",
            "bin": "out",
            "obj": "o2"
          }
        ]
      },
      "reveal": "In: carbon dioxide, water. Out: glucose, oxygen",
      "why": "Carbon dioxide + water → glucose + oxygen."
    },
    {
      "type": "explain",
      "id": "biology-photosynthesis-intro-explain",
      "hints": [
        "What does photosynthesis need besides water?",
        "What is missing in darkness?",
        "Can water give the plant energy?"
      ],
      "skillId": "photosynthesis",
      "q": "Why does supplying water alone fail to support photosynthesis in darkness?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Water supplies material. Photosynthesis also requires light energy."
    }
  ],
  "summary": {
    "takeaways": [
      "Plants use light energy to make glucose from carbon dioxide and water, releasing oxygen.",
      "Carbon atoms from carbon dioxide become part of glucose.",
      "When light limits the rate, extra light can increase sugar production."
    ],
    "formula": "Carbon dioxide + water → glucose + oxygen, using light energy"
  },
  "sandbox": null
};
