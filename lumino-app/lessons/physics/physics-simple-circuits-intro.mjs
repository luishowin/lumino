export default {
  "id": "physics-simple-circuits-intro",
  "subject": "physics",
  "topicId": "simple-circuits",
  "kind": "introduction",
  "level": "beginner-plus",
  "title": "Introduction to Simple circuits",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Why does opening a single switch put out a lamp across the room?",
    "tutorLine": "Try tracing the return path."
  },
  "play": {
    "hints": [
      "What does charge need to go all the way round?",
      "Which parts let charge flow through them?",
      "Is there still a gap anywhere in the loop?"
    ],
    "kind": "slots",
    "scene": "circuit",
    "prompt": "The lamp is dark. Drag the parts into the gaps to close the loop.",
    "result": [
      "bulb-on"
    ],
    "slots": [
      {
        "id": "power",
        "label": "Power",
        "accept": [
          "cell"
        ]
      },
      {
        "id": "lamp",
        "label": "Lamp",
        "accept": [
          "bulb"
        ]
      },
      {
        "id": "control",
        "label": "Switch",
        "accept": [
          "switch"
        ]
      },
      {
        "id": "link",
        "label": "Link",
        "accept": [
          "wire"
        ]
      }
    ],
    "pieces": [
      {
        "id": "cell",
        "obj": "battery",
        "text": "Cell"
      },
      {
        "id": "bulb",
        "obj": "bulb",
        "text": "Lamp"
      },
      {
        "id": "switch",
        "obj": "switch",
        "text": "Switch"
      },
      {
        "id": "wire",
        "obj": "wire",
        "text": "Wire"
      }
    ],
    "tutorLine": "Every gap needs filling, or nothing flows.",
    "why": "Current only flows round a complete loop.",
    "bridge": "One gap anywhere stops the current. Let’s follow the loop."
  },
  "goal": [
    "Trace a complete conducting path",
    "Distinguish current from potential difference"
  ],
  "definitions": [
    {
      "term": "Circuit",
      "meaning": "A network of connected electrical components."
    },
    {
      "term": "Current",
      "meaning": "Charge passing a point per unit time."
    },
    {
      "term": "Potential difference",
      "meaning": "Energy transferred per unit charge between two points."
    }
  ],
  "concept": [
    {
      "title": "Follow the loop",
      "scene": "circuit",
      "body": "A cell can drive a steady current around a closed conducting loop.",
      "alt": "Trace a wire from one terminal through the lamp and back to the other terminal.",
      "tutorLine": "Look for a connection at both ends of the cell."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Find the break",
      "scene": "circuit",
      "steps": [
        "Trace a series loop from the cell to the lamp and switch.",
        "An open switch breaks the loop so the current stops."
      ],
      "tutorLine": "Try tracing the return path."
    },
    {
      "kind": "real-world",
      "title": "A torch flickers",
      "steps": [
        "A loose battery contact interrupts the path.",
        "Restoring contact completes the loop and lets the lamp light."
      ],
      "tutorLine": "Look for a connection at both ends of the cell."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "physics-simple-circuits-intro-term",
      "hints": [
        "The description talks about charge passing a point. Is that something moving, or something blocking?",
        "Which choice is a flow, like water passing along a pipe?",
        "Which choice would you measure in amps?"
      ],
      "nudges": {
        "1": "Resistance slows the flow. Does the description talk about slowing anything?",
        "2": "A circuit is the whole loop. Is the description the loop, or what flows round it?",
        "3": "Potential difference is the push from the cell. Is the description a push, or a flow?"
      },
      "skillId": "simple-circuits",
      "q": "Which term fits this description? Charge passing a point per unit time.",
      "options": [
        "Current",
        "Resistance",
        "Circuit",
        "Potential difference"
      ],
      "answer": 0,
      "why": "Current — Charge passing a point per unit time."
    },
    {
      "type": "mcq",
      "id": "physics-simple-circuits-intro-apply",
      "visual": {"kind":"scene","name":"circuit","at":0,"still":true},
      "hints": [
        "What must fill the gap for charge to flow across it?",
        "Which materials let charge flow through them?",
        "Is a switch touching both contacts when it is open, or when it is closed?"
      ],
      "nudges": {
        "0": "In an open switch, are the metal contacts touching?",
        "2": "Does plastic let charge flow, or block it?",
        "3": "Can charge jump across air in a simple lamp circuit?"
      },
      "skillId": "simple-circuits",
      "q": "What closes the gap in a simple lamp circuit?",
      "options": [
        "An open switch",
        "A closed conducting switch",
        "A plastic strip",
        "An air gap"
      ],
      "answer": 1,
      "why": "A closed switch connects the conducting contacts."
    },
    {
      "type": "mcq",
      "id": "physics-simple-circuits-intro-check",
      "hints": [
        "Does a lamp use up charge, or does the charge keep flowing round?",
        "In a single loop, how many paths can the charge take?",
        "If charge piled up or vanished at the lamp, what would happen over time?"
      ],
      "nudges": {
        "0": "If nothing flowed after the lamp, would the lamp stay lit?",
        "1": "Can the lamp add charge to the loop?",
        "3": "Where would the other half of the charge go?"
      },
      "skillId": "simple-circuits",
      "q": "In a steady single-loop circuit, current just after the lamp is…",
      "options": [
        "Zero",
        "Larger than before",
        "Equal to current just before it",
        "Always half"
      ],
      "answer": 2,
      "why": "Charge flows at the same rate throughout a steady series loop."
    },
    {
      "type": "play",
      "id": "physics-simple-circuits-intro-play-q",
      "hints": [
        "What must a material let through it to light the lamp?",
        "Which of these are metals?",
        "Why are wires wrapped in plastic or rubber?"
      ],
      "skillId": "simple-circuits",
      "q": "Which of these would let the lamp light if you put it in the gap?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "conductor",
            "label": "Lets current through",
            "obj": "bulb-on"
          },
          {
            "id": "insulator",
            "label": "Blocks current",
            "obj": "bulb"
          }
        ],
        "items": [
          {
            "text": "Copper wire",
            "obj": "wire",
            "bin": "conductor"
          },
          {
            "text": "Plastic ruler",
            "obj": "ruler",
            "bin": "insulator"
          },
          {
            "text": "Steel paper clip",
            "obj": "clip",
            "bin": "conductor"
          },
          {
            "text": "Rubber band",
            "obj": "band",
            "bin": "insulator"
          },
          {
            "text": "Aluminium foil",
            "obj": "foil",
            "bin": "conductor"
          },
          {
            "text": "Dry wooden stick",
            "obj": "stick",
            "bin": "insulator"
          }
        ]
      },
      "reveal": "Conductors: copper wire, steel clip, foil. Insulators: plastic ruler, rubber band, dry wood",
      "why": "Metals conduct. Plastic, rubber and dry wood are insulators."
    },
    {
      "type": "explain",
      "id": "physics-simple-circuits-intro-explain",
      "hints": [
        "Where does charge go after it passes through the lamp?",
        "Does the circuit need to be a loop?",
        "What happens to the flow if one connection is missing?"
      ],
      "skillId": "simple-circuits",
      "q": "Why does the lamp need two connections?",
      "input": [
        "type",
        "speech"
      ],
      "model": "They form part of a complete path between the cell terminals."
    }
  ],
  "summary": {
    "takeaways": [
      "A cell can drive a steady current around a closed conducting loop.",
      "An open switch breaks the loop so the current stops.",
      "Restoring contact completes the loop and lets the lamp light."
    ],
    "formula": "Trace the complete loop."
  },
  "sandbox": null
};
