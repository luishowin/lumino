export default {
  "id": "physics-momentum-intro",
  "subject": "physics",
  "topicId": "momentum",
  "kind": "introduction",
  "level": "advanced",
  "title": "Introduction to Momentum",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Two loaded trolleys roll at the same speed. Which would need a larger push to stop in the same time?",
    "tutorLine": "Write the direction beside the value."
  },
  "book": {
    "word": "IMPACT",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-mm-load",
        "title": "Load the trolley",
        "art": "parcel",
        "prompt": "Trolley A: 40 kg at 2 m/s. Load trolley B (10 kg, 2 m/s) with parcels to match its momentum.",
        "play": {
          "kind": "collect",
          "container": "cart",
          "containerLabel": "Trolley B",
          "start": 10,
          "target": 40,
          "unit": "kg",
          "items": [
            {
              "obj": "parcel",
              "value": 10,
              "label": "10 kg",
              "count": 3
            },
            {
              "obj": "parcel",
              "value": 5,
              "label": "5 kg",
              "count": 2
            }
          ]
        },
        "hints": [
          "What is trolley A’s momentum?",
          "Both trolleys move at the same speed. What must match for the momentum to match?",
          "How much more mass does trolley B need?"
        ],
        "why": "40 kg × 2 m/s = 80 kg m/s for both trolleys."
      },
      {
        "id": "phy-mm-multiply",
        "title": "Multiply it",
        "art": "cart",
        "prompt": "Join each mass and velocity to its momentum.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "2 kg at 3 m/s",
              "6 kg m/s"
            ],
            [
              "5 kg at 2 m/s",
              "10 kg m/s"
            ],
            [
              "4 kg at 4 m/s",
              "16 kg m/s"
            ],
            [
              "1 kg at 8 m/s",
              "8 kg m/s"
            ]
          ]
        },
        "hints": [
          "What do you do with the mass and the velocity?",
          "What is 2 lots of 3?",
          "Do the units on the right look like kg and m/s together?"
        ],
        "why": "Momentum = mass × velocity."
      },
      {
        "id": "phy-mm-which-way",
        "title": "Which way?",
        "art": "ball",
        "prompt": "Right is positive. Sort each momentum by its sign.",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "plus",
              "label": "Positive (→)"
            },
            {
              "id": "minus",
              "label": "Negative (←)"
            }
          ],
          "items": [
            {
              "obj": "cart",
              "text": "Cart rolls right",
              "bin": "plus"
            },
            {
              "obj": "ball",
              "text": "Ball rolls left",
              "bin": "minus"
            },
            {
              "obj": "bus",
              "text": "Bus reverses left",
              "bin": "minus"
            },
            {
              "obj": "runner",
              "text": "Runner sprints right",
              "bin": "plus"
            },
            {
              "obj": "parcel",
              "text": "Trolley pushed left",
              "bin": "minus"
            },
            {
              "obj": "bike",
              "text": "Bike rides right",
              "bin": "plus"
            }
          ]
        },
        "hints": [
          "Which direction did we call positive?",
          "Which way is this thing moving?",
          "What sign goes with the other direction?"
        ],
        "why": "Momentum has a direction, so it carries a sign."
      },
      {
        "id": "phy-mm-dominoes",
        "title": "Momentum dominoes",
        "art": "domino",
        "prompt": "Lay the dominoes so each momentum matches the mass and speed before it.",
        "play": {
          "kind": "chain",
          "tiles": [
            [
              "Start",
              "3 kg at 4 m/s"
            ],
            [
              "12 kg m/s",
              "2 kg at 5 m/s"
            ],
            [
              "10 kg m/s",
              "6 kg at 3 m/s"
            ],
            [
              "18 kg m/s",
              "5 kg at 1 m/s"
            ],
            [
              "5 kg m/s",
              "End"
            ]
          ]
        },
        "hints": [
          "What is the mass on this domino?",
          "What is its speed?",
          "What do you get when you multiply them?"
        ],
        "why": "3 × 4 = 12, 2 × 5 = 10, 6 × 3 = 18 and 5 × 1 = 5."
      },
      {
        "id": "phy-mm-stick",
        "title": "Stick together",
        "art": "cart",
        "prompt": "A 2 kg cart at 6 m/s hits a still 4 kg cart. They stick. Drag to their speed.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 8,
          "tick": 1,
          "target": 2,
          "unit": "m/s",
          "start": 6
        },
        "hints": [
          "How much momentum is there before they crash?",
          "What is the mass of the two carts stuck together?",
          "What speed gives 6 kg that same momentum?"
        ],
        "why": "2 × 6 = 12 kg m/s before. 6 kg × 2 m/s = 12 kg m/s after."
      },
      {
        "id": "phy-mm-signs",
        "title": "Add with signs",
        "art": "magnifier",
        "prompt": "Two totals forgot the signs. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That total is right. Check the signs.",
          "items": [
            {
              "show": {
                "obj": "cart",
                "text": "+6 and −2"
              },
              "says": "Total +4"
            },
            {
              "show": {
                "obj": "cart",
                "text": "+5 and −5"
              },
              "says": "Total +10",
              "fix": "Total 0"
            },
            {
              "show": {
                "obj": "cart",
                "text": "−3 and −4"
              },
              "says": "Total −7"
            },
            {
              "show": {
                "obj": "cart",
                "text": "+8 and −3"
              },
              "says": "Total +11",
              "fix": "Total +5"
            },
            {
              "show": {
                "obj": "cart",
                "text": "+2 and +2"
              },
              "says": "Total +4"
            }
          ]
        },
        "hints": [
          "Are the two carts moving the same way or opposite ways?",
          "What happens when you add a negative number?",
          "Can two equal and opposite momenta cancel out?"
        ],
        "why": "Opposite directions cancel: +5 and −5 make 0."
      }
    ],
    "final": {
      "title": "Crash test",
      "art": "parcel",
      "why": "6 kg × 2 m/s = 12 kg m/s, shared by 12 kg: 1 m/s.",
      "steps": [
        {
          "prompt": "Weigh the parcel trolley.",
          "play": {
            "kind": "weigh",
            "unknowns": [
              {
                "obj": "parcel",
                "name": "parcel trolley",
                "is": 6
              }
            ],
            "weights": [
              1,
              2,
              5
            ],
            "max": 10,
            "unit": "kg"
          },
          "hints": [
            "Which way does the scale tip?",
            "Which weights make the pans level?",
            "What do the weights on the level pan add up to?"
          ]
        },
        {
          "prompt": "It rolls right at 2 m/s. Drag to its momentum in kg m/s.",
          "play": {
            "kind": "track",
            "obj": "parcel",
            "from": 0,
            "to": 20,
            "tick": 1,
            "labelEvery": 2,
            "target": 12,
            "unit": "kg m/s"
          },
          "hints": [
            "What is the trolley’s mass?",
            "What is its velocity?",
            "What is the mass times the velocity?"
          ]
        },
        {
          "prompt": "It hits a still 6 kg trolley and they stick. Drag to their speed.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 4,
            "tick": 1,
            "target": 1,
            "unit": "m/s",
            "start": 2
          },
          "hints": [
            "How much momentum is there before the crash?",
            "How heavy are the two trolleys together?",
            "What speed gives that mass the same momentum?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Calculate momentum with a direction",
    "Use a system total to analyse a collision"
  ],
  "definitions": [
    {
      "term": "Velocity",
      "meaning": "Speed in a stated direction."
    },
    {
      "term": "Momentum",
      "meaning": "Mass multiplied by velocity."
    },
    {
      "term": "Impulse",
      "meaning": "Change in momentum caused by a force acting over time."
    }
  ],
  "concept": [
    {
      "title": "Choose a positive direction",
      "scene": "collision",
      "body": "Momentum has direction. Add signed momenta before comparing totals.",
      "alt": "Two equal trolleys moving in opposite directions can have zero total momentum.",
      "tutorLine": "Count both trolleys before and after."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Count a trolley’s momentum",
      "steps": [
        "Take right as positive. A 2 kg trolley moves right at 3 m/s.",
        "Its momentum is +6 kg m/s."
      ],
      "tutorLine": "Write the direction beside the value."
    },
    {
      "kind": "real-world",
      "title": "Couple two trolleys",
      "scene": "collision",
      "steps": [
        "The moving trolley joins a stationary 1 kg trolley with negligible external impulse.",
        "The 3 kg pair shares +6 kg m/s and moves right at 2 m/s."
      ],
      "tutorLine": "Count both trolleys before and after."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "physics-momentum-intro-term",
      "hints": [
        "The description multiplies two quantities. What are they?",
        "Which choice depends on both how heavy and how fast something is?",
        "Which quantity is measured in kg m/s?"
      ],
      "nudges": {
        "0": "Impulse is a change in this quantity. Does the description talk about a change?",
        "2": "Force is measured in newtons. Is mass times velocity measured in newtons?",
        "3": "Velocity is one part of the product. What is it multiplied by?"
      },
      "skillId": "momentum",
      "q": "Which term fits this description? Mass multiplied by velocity.",
      "options": [
        "Impulse",
        "Momentum",
        "Force",
        "Velocity"
      ],
      "answer": 1,
      "why": "Momentum — Mass multiplied by velocity."
    },
    {
      "type": "mcq",
      "id": "physics-momentum-intro-apply",
      "hints": [
        "Which way is positive, and which way is the cart moving?",
        "What sign should the velocity have if the cart moves left?",
        "What do you get when you multiply 4 kg by that signed velocity?"
      ],
      "nudges": {
        "0": "The size is right. Which way is the cart moving, and is that the positive way?",
        "1": "You used the velocity only. What should the velocity be multiplied by?",
        "2": "Has the mass been included? And which way is the cart moving?"
      },
      "skillId": "momentum",
      "q": "A 4 kg cart moves left at 2 m/s. Right is positive. Its momentum is…",
      "options": [
        "+8 kg m/s",
        "−2 kg m/s",
        "+2 kg m/s",
        "−8 kg m/s"
      ],
      "answer": 3,
      "why": "Use a velocity of −2 m/s."
    },
    {
      "type": "mcq",
      "id": "physics-momentum-intro-check",
      "hints": [
        "What could push or pull on the whole group of objects from outside?",
        "If nothing outside acts on the group, can its total change?",
        "Which choice talks about pushes from outside the group?"
      ],
      "nudges": {
        "0": "Can two objects at the same speed still have different momentum?",
        "2": "Do objects that bounce apart still share their momentum?",
        "3": "Does the rule work for one object only, or for a whole group?"
      },
      "skillId": "momentum",
      "q": "When does total momentum stay constant?",
      "options": [
        "Whenever speeds match",
        "When net external impulse is zero",
        "Only if objects stick",
        "Only for one object"
      ],
      "answer": 1,
      "why": "Only a net external impulse changes the total."
    },
    {
      "type": "play",
      "id": "physics-momentum-intro-play-q",
      "hints": [
        "What two things do you multiply to find momentum?",
        "Which item is lightest and slowest?",
        "Work out mass × speed for each. Which is biggest?"
      ],
      "skillId": "momentum",
      "q": "Put these in order of momentum, smallest first.",
      "play": {
        "kind": "order",
        "items": [
          "Bike: 20 kg at 5 m/s",
          "Ball: 0.5 kg at 10 m/s",
          "Runner: 60 kg at 3 m/s",
          "Cart: 10 kg at 2 m/s"
        ],
        "answer": [
          "Ball: 0.5 kg at 10 m/s",
          "Cart: 10 kg at 2 m/s",
          "Bike: 20 kg at 5 m/s",
          "Runner: 60 kg at 3 m/s"
        ]
      },
      "reveal": "Ball, cart, bike, runner",
      "why": "Mass × speed: 5, 20, 100 and 180 kg m/s."
    },
    {
      "type": "explain",
      "id": "physics-momentum-intro-explain",
      "hints": [
        "Does momentum have a direction?",
        "What happens when you add a positive number to an equal negative number?",
        "What if the trolleys move in opposite directions with equal momentum?"
      ],
      "skillId": "momentum",
      "q": "How can total momentum be zero while both trolleys move?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Equal momenta in opposite directions cancel in the signed sum."
    }
  ],
  "summary": {
    "takeaways": [
      "Momentum has direction. Add signed momenta before comparing totals.",
      "Its momentum is +6 kg m/s.",
      "The 3 kg pair shares +6 kg m/s and moves right at 2 m/s."
    ],
    "formula": "Momentum = mass × velocity"
  },
  "sandbox": null
};
