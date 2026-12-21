export default {
  "id": "physics-speed-units",
  "subject": "physics",
  "level": "beginner",
  "title": "Read a speed and its units",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "Two carts pass the same mark. One travels four metres each second. What would you need to know about the other cart to say which is faster?",
    "tutorLine": "Say the distance first, then the time."
  },
  "book": {
    "word": "METRES",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-su-two-seconds",
        "title": "Two seconds",
        "art": "cart",
        "prompt": "This cart travels 4 metres each second. Drag it to where it will be after 2 seconds.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 16,
          "tick": 1,
          "labelEvery": 2,
          "target": 8,
          "unit": "m",
          "info": "4 m/s means 4 metres every second"
        },
        "hints": [
          "How far does the cart go in one second?",
          "How many seconds will it travel?",
          "Where is the cart after the first second?"
        ],
        "why": "4 m each second for 2 seconds is 8 m."
      },
      {
        "id": "phy-su-readings",
        "title": "What does it measure?",
        "art": "ruler",
        "prompt": "Sort each reading: is it a distance, a time or a speed?",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "distance",
              "label": "Distance"
            },
            {
              "id": "time",
              "label": "Time"
            },
            {
              "id": "speed",
              "label": "Speed"
            }
          ],
          "items": [
            {
              "text": "12 m",
              "bin": "distance"
            },
            {
              "text": "3 s",
              "bin": "time"
            },
            {
              "text": "5 m/s",
              "bin": "speed"
            },
            {
              "text": "9 km",
              "bin": "distance"
            },
            {
              "text": "2 h",
              "bin": "time"
            },
            {
              "text": "40 km/h",
              "bin": "speed"
            },
            {
              "text": "15 min",
              "bin": "time"
            },
            {
              "text": "30 cm",
              "bin": "distance"
            }
          ]
        },
        "hints": [
          "Which units tell you how far?",
          "Which units tell you how long?",
          "Does the unit have a slash with a length on top and a time underneath?"
        ],
        "why": "A speed pairs a distance with a time, so its unit has both."
      },
      {
        "id": "phy-su-say-it",
        "title": "Say it aloud",
        "art": "speech",
        "prompt": "Join each speed to the way you say it.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "3 m/s",
              "3 metres per second"
            ],
            [
              "50 km/h",
              "50 kilometres per hour"
            ],
            [
              "20 cm/s",
              "20 centimetres per second"
            ],
            [
              "8 km/s",
              "8 kilometres per second"
            ]
          ]
        },
        "hints": [
          "What does the letter before the slash stand for?",
          "How do you read the slash?",
          "Is the h for hour or for second?"
        ],
        "why": "Read the slash as “per”: a distance per unit of time."
      },
      {
        "id": "phy-su-slowest",
        "title": "Slowest first",
        "art": "runner",
        "prompt": "Put the movers in order of speed, slowest first.",
        "play": {
          "kind": "order",
          "items": [
            {
              "obj": "bike",
              "text": "9 m/s"
            },
            {
              "obj": "ball",
              "text": "3 m/s"
            },
            {
              "obj": "car",
              "text": "25 m/s"
            },
            {
              "obj": "runner",
              "text": "6 m/s"
            }
          ],
          "answer": [
            "3 m/s",
            "6 m/s",
            "9 m/s",
            "25 m/s"
          ]
        },
        "hints": [
          "Are all the speeds in the same units?",
          "Which one covers the fewest metres each second?",
          "Which one covers the most?"
        ],
        "why": "In the same units, the bigger number is the faster speed."
      },
      {
        "id": "phy-su-dominoes",
        "title": "Distance dominoes",
        "art": "domino",
        "prompt": "Lay the dominoes so each distance matches the speed and time before it.",
        "play": {
          "kind": "chain",
          "tiles": [
            [
              "Start",
              "3 m/s for 2 s"
            ],
            [
              "6 m",
              "5 m/s for 3 s"
            ],
            [
              "15 m",
              "2 m/s for 4 s"
            ],
            [
              "8 m",
              "10 m/s for 1 s"
            ],
            [
              "10 m",
              "End"
            ]
          ]
        },
        "hints": [
          "How far does 3 m/s take you in one second?",
          "And in two seconds?",
          "How many lots of the speed do you need for the time?"
        ],
        "why": "At a steady speed, distance = speed × time."
      },
      {
        "id": "phy-su-slips",
        "title": "Spot the slips",
        "art": "magnifier",
        "prompt": "Two labels are wrong. Tap them to put them right.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Multiply the speed by the time.",
          "items": [
            {
              "show": {
                "obj": "cart",
                "text": "3 m/s for 2 s"
              },
              "says": "6 m"
            },
            {
              "show": {
                "obj": "bike",
                "text": "5 m/s for 3 s"
              },
              "says": "8 m",
              "fix": "15 m"
            },
            {
              "show": {
                "obj": "runner",
                "text": "4 m/s for 4 s"
              },
              "says": "16 m"
            },
            {
              "show": {
                "obj": "ball",
                "text": "2 m/s for 5 s"
              },
              "says": "7 m",
              "fix": "10 m"
            },
            {
              "show": {
                "obj": "bus",
                "text": "10 m/s for 2 s"
              },
              "says": "20 m"
            }
          ]
        },
        "hints": [
          "How far does each mover go in one second?",
          "How many seconds does it travel?",
          "Did someone add the numbers instead of multiplying?"
        ],
        "why": "5 m each second for 3 seconds is 15 m, not 5 + 3."
      }
    ],
    "final": {
      "title": "Race of two carts",
      "art": "cart",
      "why": "5 m/s gains 2 m on 3 m/s every second. After 4 s that is 8 m.",
      "steps": [
        {
          "prompt": "Cart A rolls at 3 m/s. Drag it to where it is after 4 seconds.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 24,
            "tick": 1,
            "labelEvery": 4,
            "target": 12,
            "unit": "m"
          },
          "hints": [
            "How far does cart A go each second?",
            "How many seconds does it roll?",
            "What is 3 four times?"
          ]
        },
        {
          "prompt": "Cart B rolls at 5 m/s. Drag it to where it is after 4 seconds.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 24,
            "tick": 1,
            "labelEvery": 4,
            "target": 20,
            "unit": "m"
          },
          "hints": [
            "How far does cart B go each second?",
            "Where is it after 2 seconds?",
            "What is 5 four times?"
          ]
        },
        {
          "prompt": "Build the gap between the two carts with 1 m rulers.",
          "play": {
            "kind": "collect",
            "target": 8,
            "unit": "m",
            "items": [
              {
                "obj": "ruler",
                "value": 1,
                "label": "1 m",
                "count": 12
              }
            ]
          },
          "hints": [
            "Where did cart A stop?",
            "Where did cart B stop?",
            "How far is it from the first stop to the second?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Read a speed aloud with its units",
    "Compare two speeds written in the same units"
  ],
  "definitions": [
    {
      "term": "Distance",
      "meaning": "How much ground something covers."
    },
    {
      "term": "Time interval",
      "meaning": "The time between two events."
    },
    {
      "term": "Speed",
      "meaning": "Distance covered per unit of time."
    },
    {
      "term": "Steady speed",
      "meaning": "A speed that stays the same."
    }
  ],
  "concept": [
    {
      "title": "Read the slash",
      "scene": "metres-per-second",
      "body": "At a steady 3 m/s, each second adds another three metres. Read the slash as “per”.",
      "alt": "Imagine laying down a three-metre ribbon at every tick of a clock. The growing ribbon marks the journey.",
      "tutorLine": "Say the distance first, then the time.",
      "math": "3 m/s = 3 metres per second"
    },
    {
      "title": "Compare equal intervals",
      "body": "Use the same units. In one second, a cart at 5 m/s goes two metres farther than a cart at 3 m/s.",
      "alt": "Start two wind-up toys side by side. Freeze them after one second. The one farther along has covered more ground in the same time.",
      "tutorLine": "Give both carts the same time.",
      "math": "5 m − 3 m = 2 m"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Read a cart label",
      "scene": "metres-per-second",
      "steps": [
        "The label says 4 m/s.",
        "Choose an interval of one second.",
        "At that steady speed the cart travels 4 m in that interval."
      ],
      "tutorLine": "What does the slash tell you?"
    },
    {
      "kind": "real-world",
      "title": "Two walking routes",
      "steps": [
        "One walker holds 3 km/h and another holds 4 km/h.",
        "After one hour they have covered 3 km and 4 km.",
        "The second walker covers one extra kilometre."
      ],
      "tutorLine": "Compare the same hour for each walker."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "unit-1",
      "hints": [
        "What does the slash in m/s mean when you read it aloud?",
        "What do m and s stand for?",
        "So 3 m/s means 3 of what, for each one of what?"
      ],
      "nudges": {
        "1": "Which unit is on top in m/s: metres or seconds?",
        "2": "Does a speed tell you the whole distance, or the distance each second?",
        "3": "Does a speed tell you the whole journey time?"
      },
      "skillId": "speed-units",
      "q": "What does a speed of 3 m/s describe?",
      "options": [
        "3 metres every second",
        "3 seconds every metre",
        "3 metres in total",
        "3 seconds in total"
      ],
      "answer": 0,
      "why": "The slash means “per”, so m/s means metres per second."
    },
    {
      "type": "mcq",
      "id": "unit-2",
      "hints": [
        "A speed tells you a distance and what else?",
        "Which choice includes both a length and a time?",
        "Which choice reads as “something per something”?"
      ],
      "nudges": {
        "0": "Is s (seconds) a length, a time or both?",
        "1": "m² measures an area. Is a speed an area?",
        "2": "Is a metre on its own a speed, or a distance?"
      },
      "skillId": "speed-units",
      "q": "Which unit measures speed?",
      "options": [
        "s",
        "m²",
        "m",
        "m/s"
      ],
      "answer": 3,
      "why": "Speed has a distance unit divided by a time unit."
    },
    {
      "type": "mcq",
      "id": "unit-3",
      "hints": [
        "What does km stand for?",
        "What does h stand for?",
        "How do you read the slash in km/h?"
      ],
      "nudges": {
        "0": "Does h stand for minutes or hours?",
        "1": "Which unit is on top in km/h: kilometres or hours?",
        "3": "Does a speed tell you the whole trip, or the distance each hour?"
      },
      "skillId": "speed-units",
      "q": "What does 60 km/h mean at a steady speed?",
      "options": [
        "60 kilometres each minute",
        "60 minutes per kilometre",
        "60 kilometres each hour",
        "60 kilometres in total"
      ],
      "answer": 2,
      "why": "Read km/h as kilometres per hour."
    },
    {
      "type": "mcq",
      "id": "unit-4",
      "hints": [
        "What does 4 m/s mean in one second?",
        "And what does 6 m/s mean in one second?",
        "Which covers more: 4 metres or 6 metres?"
      ],
      "nudges": {
        "0": "In one second, is 4 m farther than 6 m?",
        "2": "Do 4 m and 6 m match?",
        "3": "Does a starting position change how far you go in one second?"
      },
      "skillId": "speed-units",
      "q": "Two runners hold 4 m/s and 6 m/s. Who covers more ground in one second?",
      "options": [
        "The runner at 4 m/s",
        "The runner at 6 m/s",
        "They cover equal distances",
        "You need their starting positions"
      ],
      "answer": 1,
      "why": "With the same time and units, 6 m is farther than 4 m."
    },
    {
      "type": "mcq",
      "id": "unit-5",
      "hints": [
        "Which choices have a time unit in them?",
        "What does a speed unit always include?",
        "Which choice has no slash and no time unit?"
      ],
      "nudges": {
        "0": "cm/s has a slash. What does a slash tell you?",
        "1": "Does m/s include a time unit?",
        "2": "What does the h in km/h stand for?"
      },
      "skillId": "speed-units",
      "q": "Which measurement is a distance rather than a speed?",
      "options": [
        "12 cm/s",
        "12 m/s",
        "12 km/h",
        "12 m"
      ],
      "answer": 3,
      "why": "Metres measure a length. A speed also tells you the time unit."
    },
    {
      "type": "mcq",
      "id": "unit-6",
      "visual": {"kind":"scene","name":"metres-per-second","at":0.95,"still":true},
      "hints": [
        "What stays the same each second?",
        "If it covers the same distance each second, is it getting faster?",
        "Which word means not changing?"
      ],
      "nudges": {
        "0": "If its speed were falling, would it cover less each second?",
        "1": "Is a cart that covers distance stopped?",
        "3": "If its speed were rising, would it cover more each second?"
      },
      "skillId": "speed-units",
      "q": "A cart covers the same distance in each second. How is it moving?",
      "options": [
        "Its speed is falling",
        "It is stopped",
        "Its speed is steady",
        "Its speed is rising"
      ],
      "answer": 2,
      "why": "Equal distances in equal times mean the speed is steady."
    },
    {
      "type": "play",
      "id": "physics-speed-units-play-q",
      "hints": [
        "Which units measure how long something is?",
        "Which units measure how long something takes?",
        "What do the units with a slash combine?"
      ],
      "skillId": "speed-units",
      "q": "Sort the units: distance, time or speed?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "distance",
            "label": "Distance",
            "obj": "ruler"
          },
          {
            "id": "time",
            "label": "Time",
            "obj": "clock"
          },
          {
            "id": "speed",
            "label": "Speed",
            "obj": "bike"
          }
        ],
        "items": [
          {
            "text": "m",
            "bin": "distance"
          },
          {
            "text": "s",
            "bin": "time"
          },
          {
            "text": "km/h",
            "bin": "speed"
          },
          {
            "text": "km",
            "bin": "distance"
          },
          {
            "text": "h",
            "bin": "time"
          },
          {
            "text": "m/s",
            "bin": "speed"
          }
        ]
      },
      "reveal": "Distance: m, km. Time: s, h. Speed: m/s, km/h",
      "why": "Speed units are a distance per time."
    },
    {
      "type": "explain",
      "id": "physics-speed-units-explain",
      "hints": [
        "Does 12 m tell you how long the trip took?",
        "What two things do you need for a speed?",
        "How could you finish: “12 m in…”?"
      ],
      "skillId": "speed-units",
      "q": "A friend says “12 m” tells you how fast a cart moves. What information is missing?",
      "model": "Twelve metres tells me the distance. I need the time it took to cover those metres to find its average speed.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Speed pairs a distance with a time.",
      "Read m/s as metres per second.",
      "At steady speed, equal time intervals add equal distances."
    ],
    "formula": "Steady 4 m/s → 4 m each second"
  },
  "sandbox": null
};
