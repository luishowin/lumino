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
  "book": {
    "word": "SWITCH",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-ci-loop",
        "title": "Close the loop",
        "art": "bulb-on",
        "prompt": "The lamp is dark. Drag the parts into the gaps to close the loop.",
        "play": {
          "kind": "slots",
          "scene": "circuit",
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
          ]
        },
        "hints": [
          "What does charge need to go all the way round?",
          "Which parts let charge flow through them?",
          "Is there still a gap anywhere in the loop?"
        ],
        "why": "Current only flows round a complete loop."
      },
      {
        "id": "phy-ci-gap",
        "title": "Test the gap",
        "art": "clip",
        "prompt": "Which things let charge flow through the gap? Sort them.",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "conductor",
              "label": "Lamp lights"
            },
            {
              "id": "insulator",
              "label": "Lamp stays dark"
            }
          ],
          "items": [
            {
              "obj": "foil",
              "text": "Foil",
              "bin": "conductor"
            },
            {
              "obj": "band",
              "text": "Rubber band",
              "bin": "insulator"
            },
            {
              "obj": "key",
              "text": "Brass key",
              "bin": "conductor"
            },
            {
              "obj": "stick",
              "text": "Wooden stick",
              "bin": "insulator"
            },
            {
              "obj": "coin-silver",
              "text": "Coin",
              "bin": "conductor"
            },
            {
              "obj": "ribbon",
              "text": "Ribbon",
              "bin": "insulator"
            }
          ]
        },
        "hints": [
          "What are wires made of inside?",
          "Is this thing made of metal?",
          "Would you be safe holding it near a plug socket?"
        ],
        "why": "Metals conduct. Rubber, wood and cloth are insulators."
      },
      {
        "id": "phy-ci-jobs",
        "title": "Who does what?",
        "art": "battery",
        "prompt": "Join each part of the circuit to its job.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "Cell",
              "pushes the charge round"
            ],
            [
              "Switch",
              "opens and closes a gap"
            ],
            [
              "Lamp",
              "gives out light"
            ],
            [
              "Wire",
              "carries the current"
            ]
          ]
        },
        "hints": [
          "Which part is the energy source?",
          "Which part can you click on and off?",
          "Which part is there just to join the others?"
        ],
        "why": "The cell pushes, the wires carry, the switch controls and the lamp lights."
      },
      {
        "id": "phy-ci-lies",
        "title": "Which lamps lie?",
        "art": "bulb",
        "prompt": "Two labels say the lamp is on when it can’t be. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Is the loop complete?",
          "items": [
            {
              "show": {
                "obj": "switch",
                "text": "Switch closed"
              },
              "says": "Lamp on"
            },
            {
              "show": {
                "obj": "switch",
                "text": "Switch open"
              },
              "says": "Lamp on",
              "fix": "Lamp off"
            },
            {
              "show": {
                "obj": "foil",
                "text": "Foil in the gap"
              },
              "says": "Lamp on"
            },
            {
              "show": {
                "obj": "band",
                "text": "Rubber in the gap"
              },
              "says": "Lamp on",
              "fix": "Lamp off"
            },
            {
              "show": {
                "obj": "wire",
                "text": "Wire cut"
              },
              "says": "Lamp off"
            }
          ]
        },
        "hints": [
          "Can charge get all the way round this loop?",
          "What does an open switch do to the loop?",
          "Does rubber let charge through?"
        ],
        "why": "A lamp lights only when the loop is complete."
      },
      {
        "id": "phy-ci-words",
        "title": "Fill the gaps",
        "art": "pencil",
        "prompt": "Drag the words into the sentence to make it true.",
        "play": {
          "kind": "slots",
          "sentence": "The ___ pushes charge round. Open the ___ and the ___ goes dark.",
          "slots": [
            {
              "id": "push",
              "label": "Pusher",
              "accept": [
                "cell"
              ]
            },
            {
              "id": "gap",
              "label": "Gap",
              "accept": [
                "switch"
              ]
            },
            {
              "id": "out",
              "label": "Goes dark",
              "accept": [
                "lamp"
              ]
            }
          ],
          "pieces": [
            {
              "id": "cell",
              "obj": "battery",
              "text": "cell"
            },
            {
              "id": "switch",
              "obj": "switch",
              "text": "switch"
            },
            {
              "id": "lamp",
              "obj": "bulb",
              "text": "lamp"
            },
            {
              "id": "rubber",
              "obj": "band",
              "text": "rubber"
            }
          ]
        },
        "hints": [
          "Which part is the energy source?",
          "Which part can you open?",
          "What stops working when the loop is broken?"
        ],
        "why": "A cell drives current only round a closed loop."
      },
      {
        "id": "phy-ci-volts",
        "title": "Power the lamp",
        "art": "battery",
        "prompt": "This lamp needs 6 volts. Each cell gives 2 V. Load just enough cells.",
        "play": {
          "kind": "collect",
          "target": 6,
          "unit": "V",
          "items": [
            {
              "obj": "battery",
              "value": 2,
              "label": "2 V",
              "count": 5
            }
          ]
        },
        "hints": [
          "How many volts does one cell give?",
          "How many volts do two cells give in a line?",
          "How many twos make 6?"
        ],
        "why": "Cells in a line add their volts: 2 + 2 + 2 = 6 V."
      }
    ],
    "final": {
      "title": "The broken torch",
      "art": "bulb-on",
      "why": "Foil is a metal, so it can close the loop and light the lamp.",
      "steps": [
        {
          "prompt": "The torch has lost a wire. Which of these could bridge the gap?",
          "play": {
            "kind": "sort",
            "bins": [
              {
                "id": "yes",
                "label": "Bridges the gap"
              },
              {
                "id": "no",
                "label": "Won’t work"
              }
            ],
            "items": [
              {
                "obj": "nail",
                "text": "Iron nail",
                "bin": "yes"
              },
              {
                "obj": "foil",
                "text": "Foil",
                "bin": "yes"
              },
              {
                "obj": "clip",
                "text": "Paper clip",
                "bin": "yes"
              },
              {
                "obj": "stick",
                "text": "Stick",
                "bin": "no"
              },
              {
                "obj": "band",
                "text": "Rubber band",
                "bin": "no"
              },
              {
                "obj": "chalk",
                "text": "Chalk",
                "bin": "no"
              }
            ]
          },
          "hints": [
            "What are wires made of inside?",
            "Which of these are metal?",
            "Which would you hold safely near electricity?"
          ]
        },
        {
          "prompt": "Rebuild the torch. Use foil for the missing link.",
          "play": {
            "kind": "slots",
            "scene": "circuit",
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
                  "foil"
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
                "id": "foil",
                "obj": "foil",
                "text": "Foil"
              },
              {
                "id": "band",
                "obj": "band",
                "text": "Rubber band"
              }
            ]
          },
          "hints": [
            "What does every circuit need to push the charge?",
            "Which gap does the foil fill?",
            "Is there any gap left in the loop?"
          ]
        }
      ]
    }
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
