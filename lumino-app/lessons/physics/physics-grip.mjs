export default {
  "id": "physics-grip",
  "subject": "physics",
  "level": "beginner",
  "title": "Compare grip under braking",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "Two carts begin braking side by side. One rolls past the other before stopping. What could the tyres have changed?",
    "tutorLine": "Start the ruler where braking starts."
  },
  "book": {
    "word": "BRAKES",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-gr-stop",
        "title": "Where does it stop?",
        "art": "cart",
        "prompt": "The cart brakes at the 4 m line and grippy tyres stop it 5 m later. Roll it there.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 12,
          "tick": 1,
          "labelEvery": 2,
          "start": 4,
          "flagAt": 4,
          "target": 9,
          "unit": "m",
          "info": "Brake line at 4 m · braking distance 5 m"
        },
        "hints": [
          "Where does the cart start braking?",
          "How far does it slide after that?",
          "What is 4 m plus the braking distance?"
        ],
        "why": "4 m + 5 m of braking: it stops at 9 m."
      },
      {
        "id": "phy-gr-measure",
        "title": "Measure the stop",
        "art": "ruler",
        "prompt": "The cart braked at the 3 m line and stopped at 11 m. Build its braking distance.",
        "play": {
          "kind": "collect",
          "target": 8,
          "unit": "m",
          "items": [
            {
              "obj": "ruler",
              "value": 1,
              "label": "1 m",
              "count": 10
            }
          ]
        },
        "hints": [
          "Where did the braking begin?",
          "Where did the cart come to rest?",
          "How far is it from the brake line to the stop?"
        ],
        "why": "Braking distance = stop − brake line = 11 − 3 = 8 m."
      },
      {
        "id": "phy-gr-surfaces",
        "title": "Shortest stop first",
        "art": "tyre",
        "prompt": "Put the surfaces in order of braking distance, shortest first.",
        "play": {
          "kind": "order",
          "items": [
            {
              "obj": "water",
              "text": "Wet road: 7 m"
            },
            {
              "obj": "ice",
              "text": "Ice: 12 m"
            },
            {
              "obj": "tyre",
              "text": "Dry road: 4 m"
            },
            {
              "obj": "seedling",
              "text": "Grass: 6 m"
            }
          ],
          "answer": [
            "Dry road: 4 m",
            "Grass: 6 m",
            "Wet road: 7 m",
            "Ice: 12 m"
          ]
        },
        "hints": [
          "Which surface took the fewest metres to stop?",
          "Which one is most slippery?",
          "Do more metres mean more or less grip?"
        ],
        "why": "More grip allows more braking force, so a shorter stop."
      },
      {
        "id": "phy-gr-grip",
        "title": "More or less grip?",
        "art": "tyre",
        "prompt": "Sort each one: does it give the tyre more grip, or less?",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "more",
              "label": "More grip"
            },
            {
              "id": "less",
              "label": "Less grip"
            }
          ],
          "items": [
            {
              "text": "Deep tread",
              "bin": "more"
            },
            {
              "text": "Bald tyre",
              "bin": "less"
            },
            {
              "text": "Dry road",
              "bin": "more"
            },
            {
              "text": "Icy road",
              "bin": "less"
            },
            {
              "text": "Sticky rubber",
              "bin": "more"
            },
            {
              "text": "Oil patch",
              "bin": "less"
            }
          ]
        },
        "hints": [
          "Would this make the tyre slide more easily?",
          "Which would you rather drive on in the rain?",
          "What does tread do with water?"
        ],
        "why": "Grip comes from rough, dry contact between tyre and road."
      },
      {
        "id": "phy-gr-tape",
        "title": "Check the tape",
        "art": "magnifier",
        "prompt": "Two braking distances were measured wrongly. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Take the brake line from the stop.",
          "items": [
            {
              "show": {
                "obj": "ruler",
                "text": "Brake at 2 m, stop at 9 m"
              },
              "says": "7 m"
            },
            {
              "show": {
                "obj": "ruler",
                "text": "Brake at 5 m, stop at 8 m"
              },
              "says": "13 m",
              "fix": "3 m"
            },
            {
              "show": {
                "obj": "ruler",
                "text": "Brake at 0 m, stop at 6 m"
              },
              "says": "6 m"
            },
            {
              "show": {
                "obj": "ruler",
                "text": "Brake at 4 m, stop at 10 m"
              },
              "says": "10 m",
              "fix": "6 m"
            },
            {
              "show": {
                "obj": "ruler",
                "text": "Brake at 3 m, stop at 11 m"
              },
              "says": "8 m"
            }
          ]
        },
        "hints": [
          "Where should the measurement start?",
          "Did someone add the two marks together?",
          "Did someone measure from 0 instead of the brake line?"
        ],
        "why": "Measure from the brake line, not from the start of the track."
      },
      {
        "id": "phy-gr-which",
        "title": "Which tyre?",
        "art": "tyre",
        "prompt": "Find the grippy tyre’s braking distance in metres.",
        "play": {
          "kind": "suspects",
          "suspects": [
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10
          ],
          "clues": [
            {
              "text": "It took more than 4 m to stop.",
              "more": 4
            },
            {
              "text": "It stopped before the 9 m mark.",
              "less": 9
            },
            {
              "text": "Its distance is an even number of metres.",
              "even": true
            },
            {
              "text": "It beat the 7 m of the wet tyre.",
              "less": 7
            }
          ]
        },
        "hints": [
          "Which distances does the first clue rule out?",
          "Which numbers are even?",
          "Which is shorter than the wet tyre’s stop?"
        ],
        "why": "Only 6 m fits every clue."
      }
    ],
    "final": {
      "title": "Wet against dry",
      "art": "tyre",
      "why": "Wet: 7 m. Dry: 4 m. The grippier stop saved 3 m.",
      "steps": [
        {
          "prompt": "Brakes go on at the 5 m line. Wet tyres stop 7 m later. Roll the cart there.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 16,
            "tick": 1,
            "labelEvery": 2,
            "target": 12,
            "unit": "m",
            "start": 5,
            "flagAt": 5
          },
          "hints": [
            "Where does braking start?",
            "How far does it slide after that?",
            "What is 5 add 7?"
          ]
        },
        {
          "prompt": "Dry tyres brake at the same line and stop 4 m later. Roll the cart there.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 16,
            "tick": 1,
            "labelEvery": 2,
            "target": 9,
            "unit": "m",
            "start": 5,
            "flagAt": 5
          },
          "hints": [
            "Is the brake line in the same place?",
            "How far does this cart slide?",
            "What is 5 add 4?"
          ]
        },
        {
          "prompt": "How much shorter is the dry stop? Build it with 1 m rulers.",
          "play": {
            "kind": "collect",
            "target": 3,
            "unit": "m",
            "items": [
              {
                "obj": "ruler",
                "value": 1,
                "label": "1 m",
                "count": 8
              }
            ]
          },
          "hints": [
            "Where did the wet cart stop?",
            "Where did the dry cart stop?",
            "How far apart are the two stops?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Measure braking distance from the brake line",
    "Compare tyre results at the same starting speed"
  ],
  "definitions": [
    {
      "term": "Friction",
      "meaning": "A force that resists surfaces slipping past one another."
    },
    {
      "term": "Grip",
      "meaning": "How well the tyre and track can resist slipping."
    },
    {
      "term": "Braking distance",
      "meaning": "Distance travelled from the start of braking to a stop."
    },
    {
      "term": "Braking force",
      "meaning": "The force used to slow the cart."
    }
  ],
  "concept": [
    {
      "title": "Mark the right interval",
      "scene": "braking",
      "body": "Measure from the point where braking starts to the stopped cart. The run-up belongs outside this measurement.",
      "alt": "Place a ribbon on the track only while the brakes are on. Its length marks the braking distance.",
      "tutorLine": "Start the ruler where braking starts.",
      "math": "Stop at 9 m − brake at 4 m = 5 m"
    },
    {
      "title": "Compare grip",
      "body": "With the same cart, surface and braking speed, greater available grip can support more braking force and a shorter stop.",
      "alt": "Imagine pressing a shoe against the ground on a scooter. A slippery contact can slide even as you press down. A grippier contact can exert a larger slowing force.",
      "tutorLine": "Match the starting speed first.",
      "math": "At 4 m/s: compare both distances from one brake line."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Compare two stops",
      "scene": "braking",
      "steps": [
        "Both carts begin braking at 4 m/s.",
        "One stops 5 m beyond the brake line; the other stops 8 m beyond it.",
        "The first braking distance is 3 m shorter."
      ],
      "tutorLine": "Subtract the shorter distance from the longer one."
    },
    {
      "kind": "real-world",
      "title": "A cart approaches a loading bay",
      "steps": [
        "There are 7 m from the brake line to a barrier.",
        "A test at the chosen speed gives a 5 m braking distance.",
        "The cart stops with 2 m left in that test."
      ],
      "tutorLine": "Use the measurement from that run."
    },
    {
      "kind": "activity",
      "title": "Try the Cart Workshop",
      "body": "Choose tyres, predict where the cart will stop and compare two runs.",
      "activityId": "cart-workshop",
      "tutorLine": "Measure from the brake line each time."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "brake-1",
      "hints": [
        "Where does braking begin on the track?",
        "Where does the measurement end?",
        "Is braking distance a length or a time?"
      ],
      "nudges": {
        "1": "Is all of the track used for braking?",
        "2": "Is braking distance measured in metres or in seconds?",
        "3": "Does braking start at the launch?"
      },
      "skillId": "stopping-distance",
      "q": "What does braking distance measure?",
      "options": [
        "Distance from starting to brake until stopping",
        "The whole length of the track",
        "The time from brake line to stop",
        "Distance from launch until braking"
      ],
      "answer": 0,
      "why": "Measure from where braking begins to where the cart comes to rest."
    },
    {
      "type": "mcq",
      "id": "brake-2",
      "hints": [
        "What does grip do as the cart slows?",
        "More grip allows more of which force?",
        "Does a bigger braking force stop the cart sooner or later?"
      ],
      "nudges": {
        "0": "Would a slippery tyre slow the cart more, or slide more?",
        "1": "Is the speed at the brake line meant to be the same here?",
        "2": "Have you ever slipped on a wet floor? Did grip matter then?"
      },
      "skillId": "stopping-distance",
      "q": "Braking starts at the same speed. Which tyres can allow a shorter stop?",
      "options": [
        "Tyres with less available grip",
        "Tyres on a cart moving faster at the brake line",
        "Tyre grip can never matter",
        "Tyres with more available grip"
      ],
      "answer": 3,
      "why": "Greater available grip can support a greater braking force."
    },
    {
      "type": "mcq",
      "id": "brake-3",
      "hints": [
        "What does each number measure?",
        "Does less distance mean a shorter or a longer stop?",
        "Which is smaller: 5 m or 9 m?"
      ],
      "nudges": {
        "1": "Is 9 m less than 5 m?",
        "2": "Are 5 m and 9 m equal?",
        "3": "Both are measured from the brake line. Can you compare two lengths like that?"
      },
      "skillId": "stopping-distance",
      "q": "Two carts brake from the same speed. Cart A stops in 5 m and cart B in 9 m. Which stopped in less distance?",
      "options": [
        "Cart A",
        "Cart B",
        "Both stopped in the same distance",
        "The distances alone cannot be compared"
      ],
      "answer": 0,
      "why": "Compare the measured distances from the brake line: 5 m is shorter than 9 m."
    },
    {
      "type": "mcq",
      "id": "brake-4",
      "hints": [
        "When does braking begin?",
        "Would a faster cart need more room to stop?",
        "Which speed is measured just as braking starts?"
      ],
      "nudges": {
        "1": "After both carts stop, what is their speed?",
        "2": "Was yesterday’s wind there during the test?",
        "3": "Can you average a speed after the cart has stopped?"
      },
      "skillId": "stopping-distance",
      "q": "Which speed should match before comparing two tyre setups?",
      "options": [
        "The speed at the brake line",
        "The speed after both carts stop",
        "The wind speed reported yesterday",
        "Average speed after stopping"
      ],
      "answer": 0,
      "why": "Braking distance depends on the speed at which braking begins."
    },
    {
      "type": "mcq",
      "id": "brake-5",
      "hints": [
        "What does each number measure?",
        "Is a shorter stop a smaller or a bigger distance?",
        "Which is smaller: 11 m or 7 m?"
      ],
      "nudges": {
        "0": "Is 11 m less than 7 m?",
        "1": "Is the approach part of the braking distance?",
        "2": "Are 11 m and 7 m equal?"
      },
      "skillId": "stopping-distance",
      "q": "Two carts brake from the same speed. Cart A stops in 11 m and cart B in 7 m. Which stopped in less distance?",
      "options": [
        "Cart A",
        "The run with the longer approach",
        "Both stopped in the same distance",
        "Cart B"
      ],
      "answer": 3,
      "why": "Compare the measured distances from the brake line: 7 m is shorter than 11 m."
    },
    {
      "type": "mcq",
      "id": "brake-6",
      "hints": [
        "What is different between the two carts?",
        "Does a faster cart have more or less motion to lose?",
        "With the same grip, does more speed need more or less room to stop?"
      ],
      "nudges": {
        "0": "Would going faster make a cart easier to stop?",
        "2": "If the starting speed changes, can the stop stay exactly the same?",
        "3": "Would both carts stop at the same mark if one is going faster?"
      },
      "skillId": "stopping-distance",
      "q": "Two identical carts use the same tyres. What happens if one brakes from a higher speed?",
      "options": [
        "It always stops in a shorter distance",
        "It may travel farther before it stops",
        "Its braking distance must be unchanged",
        "It must stop at the same mark"
      ],
      "answer": 1,
      "why": "A higher initial speed can increase braking distance when other conditions match."
    },
    {
      "type": "play",
      "id": "physics-grip-play-q",
      "hints": [
        "Which tyre grips the track best?",
        "More grip allows more braking force. Is that a shorter or a longer stop?",
        "Which tyre would slide the farthest?"
      ],
      "skillId": "stopping-distance",
      "q": "Order the tyres by braking distance, shortest first.",
      "play": {
        "kind": "order",
        "items": [
          "Smooth plastic: 10 m",
          "Grippy rubber: 4 m",
          "Worn rubber: 7 m"
        ],
        "answer": [
          "Grippy rubber: 4 m",
          "Worn rubber: 7 m",
          "Smooth plastic: 10 m"
        ]
      },
      "reveal": "Grippy rubber, worn rubber, smooth plastic",
      "why": "More grip allows more braking force, so a shorter stop."
    },
    {
      "type": "explain",
      "id": "physics-grip-explain",
      "hints": [
        "How many things are different between the carts?",
        "Could the speed alone change the stop?",
        "How would you know which difference caused the result?"
      ],
      "skillId": "stopping-distance",
      "q": "Two carts use different tyres and enter the brake line at different speeds. Why is it hard to explain their different stops?",
      "model": "Both grip and starting speed can affect braking distance. I would match the speed and change only the tyres.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Measure from brake application to rest.",
      "Match the speed at the brake line.",
      "Greater grip can allow stronger braking."
    ],
    "formula": "Braking distance = stop position − brake position on a straight forward run"
  },
  "sandbox": null
};
