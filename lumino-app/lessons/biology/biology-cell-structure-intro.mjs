export default {
  "id": "biology-cell-structure-intro",
  "subject": "biology",
  "topicId": "cell-structure",
  "kind": "introduction",
  "level": "beginner-plus",
  "title": "Introduction to Cell structure",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Under a microscope, a leaf and a cheek both show tiny compartments. Which features help you tell them apart?",
    "tutorLine": "Use more than the outline as evidence."
  },
  "play": {
    "hints": [
      "Which part controls the cell?",
      "Which part makes food from light?",
      "Which part gives the cell a stiff shape?"
    ],
    "kind": "slots",
    "scene": "grid",
    "prompt": "Build a plant cell. Drop each part on its job.",
    "slots": [
      {
        "id": "control",
        "label": "Controls the cell",
        "accept": [
          "nucleus"
        ]
      },
      {
        "id": "food",
        "label": "Makes food using light",
        "accept": [
          "chloroplast"
        ]
      },
      {
        "id": "firm",
        "label": "Firm outer layer",
        "accept": [
          "wall"
        ]
      },
      {
        "id": "sap",
        "label": "Stores cell sap",
        "accept": [
          "vacuole"
        ]
      }
    ],
    "pieces": [
      {
        "id": "nucleus",
        "obj": "nucleus",
        "text": "Nucleus"
      },
      {
        "id": "chloroplast",
        "obj": "chloroplast",
        "text": "Chloroplast"
      },
      {
        "id": "wall",
        "obj": "wall",
        "text": "Cell wall"
      },
      {
        "id": "vacuole",
        "obj": "vacuole",
        "text": "Vacuole"
      }
    ],
    "tutorLine": "Match each part to its job.",
    "why": "Plant cells have a wall, chloroplasts and a large vacuole as well as a nucleus.",
    "bridge": "Now let’s compare plant and animal cells."
  },
  "goal": [
    "Identify common cell structures",
    "Connect plant cell features with their functions"
  ],
  "definitions": [
    {
      "term": "Cell membrane",
      "meaning": "A boundary controlling movement of substances into and out of a cell."
    },
    {
      "term": "Nucleus",
      "meaning": "The structure containing most genetic material in a typical plant or animal cell."
    },
    {
      "term": "Cell wall",
      "meaning": "A firm supporting layer outside a plant cell membrane."
    }
  ],
  "concept": [
    {
      "title": "Compare structures",
      "scene": "cells",
      "body": "Typical plant and animal cells both contain cytoplasm, a membrane and a nucleus. Plant cells also have a cell wall.",
      "alt": "Start with the features shared by both cells, then look outside the membrane for a wall.",
      "tutorLine": "Relate each structure to the cell’s job."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Identify a leaf cell",
      "scene": "cells",
      "steps": [
        "A cell drawing has a cell wall, a large permanent vacuole and chloroplasts.",
        "The combination fits a photosynthetic plant cell."
      ],
      "tutorLine": "Use more than the outline as evidence."
    },
    {
      "kind": "real-world",
      "title": "Look at a root cell",
      "steps": [
        "Many root cells grow below ground and lack chloroplasts.",
        "A plant cell can have a wall even if it does not photosynthesise."
      ],
      "tutorLine": "Relate each structure to the cell’s job."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "biology-cell-structure-intro-term",
      "hints": [
        "Where are the cell’s instructions kept?",
        "Which structure is like the cell’s control centre?",
        "Which choice sits inside the cell and holds the DNA?"
      ],
      "nudges": {
        "0": "The membrane controls what goes in and out. Does it hold the genetic material?",
        "1": "The wall supports the cell. Does it hold the genetic material?",
        "3": "Cytoplasm is the jelly where reactions happen. Is that the main store of DNA?"
      },
      "skillId": "cell-structure",
      "q": "Which term fits this description? The structure containing most genetic material in a typical plant or animal cell.",
      "options": [
        "Cell membrane",
        "Cell wall",
        "Nucleus",
        "Cytoplasm"
      ],
      "answer": 2,
      "why": "Nucleus — The structure containing most genetic material in a typical plant or animal cell."
    },
    {
      "type": "mcq",
      "id": "biology-cell-structure-intro-apply",
      "hints": [
        "What is the boundary that things pass through?",
        "Which structure decides what goes in and out?",
        "Which structure surrounds every cell, plant or animal?"
      ],
      "nudges": {
        "1": "A wall lets most things through. Does it choose what passes?",
        "2": "The nucleus controls activities. Does it touch the outside?",
        "3": "Chlorophyll absorbs light. Is it a boundary?"
      },
      "skillId": "cell-structure",
      "q": "Which structure controls exchange with the surroundings?",
      "options": [
        "Cell membrane",
        "Cell wall alone",
        "Nucleus",
        "Chlorophyll"
      ],
      "answer": 0,
      "why": "The membrane regulates movement across the cell boundary."
    },
    {
      "type": "mcq",
      "id": "biology-cell-structure-intro-check",
      "hints": [
        "What is outside the membrane in a plant cell?",
        "Which structure is stiff and gives support?",
        "Which choice is in plant cells but not animal cells, outside the membrane?"
      ],
      "nudges": {
        "0": "Is the nucleus inside or outside the membrane?",
        "1": "Is cytoplasm inside or outside the membrane?",
        "3": "Chloroplasts are inside the cell. What is outside?"
      },
      "skillId": "cell-structure",
      "q": "Which feature supports a typical plant cell from outside its membrane?",
      "options": [
        "Nucleus",
        "Cytoplasm",
        "Cell wall",
        "Chloroplast"
      ],
      "answer": 2,
      "why": "The wall provides support outside the membrane."
    },
    {
      "type": "play",
      "id": "biology-cell-structure-intro-play-q",
      "hints": [
        "Which parts do animal cells have too?",
        "Which part makes plant cells rigid?",
        "Which parts help plants make food or store water?"
      ],
      "skillId": "cell-structure",
      "q": "Sort the parts: plant cells only, or both plant and animal cells?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "plant",
            "label": "Plant cells only",
            "obj": "leaf"
          },
          {
            "id": "both",
            "label": "Plant and animal cells"
          }
        ],
        "items": [
          {
            "text": "Cell wall",
            "bin": "plant",
            "obj": "wall"
          },
          {
            "text": "Nucleus",
            "bin": "both",
            "obj": "nucleus"
          },
          {
            "text": "Chloroplast",
            "bin": "plant",
            "obj": "chloroplast"
          },
          {
            "text": "Cell membrane",
            "bin": "both"
          },
          {
            "text": "Large permanent vacuole",
            "bin": "plant",
            "obj": "vacuole"
          },
          {
            "text": "Cytoplasm",
            "bin": "both"
          }
        ]
      },
      "reveal": "Plant only: wall, chloroplast, large vacuole. Both: nucleus, membrane, cytoplasm",
      "why": "Animal cells have no wall, chloroplasts or large vacuole."
    },
    {
      "type": "explain",
      "id": "biology-cell-structure-intro-explain",
      "hints": [
        "What do chloroplasts need to work?",
        "Does a root get light underground?",
        "Would a root cell need to make food?"
      ],
      "skillId": "cell-structure",
      "q": "Why might a root cell lack chloroplasts?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Many root cells receive little light and perform jobs such as absorption instead of photosynthesis."
    }
  ],
  "summary": {
    "takeaways": [
      "Typical plant and animal cells both contain cytoplasm, a membrane and a nucleus. Plant cells also have a cell wall.",
      "The combination fits a photosynthetic plant cell.",
      "A plant cell can have a wall even if it does not photosynthesise."
    ],
    "formula": "Use structures and their functions to identify cells."
  },
  "sandbox": null
};
