export default {
  "id": "physics-fair-cart-test",
  "subject": "physics",
  "level": "beginner",
  "title": "Plan a fair cart test",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A team changes the tyres and the track together. Their cart stops sooner. Which change deserves the credit?",
    "tutorLine": "Name what you will keep the same."
  },
  "book": {
    "word": "TRIALS",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-fa-tyres",
        "title": "One change",
        "art": "tyre",
        "prompt": "You want to know if tyres change stopping distance. Sort what to change and what to keep the same.",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "change",
              "label": "Change it (the test factor)",
              "obj": "magnifier"
            },
            {
              "id": "same",
              "label": "Keep it the same",
              "obj": "ruler"
            }
          ],
          "items": [
            {
              "text": "Tyre type",
              "bin": "change"
            },
            {
              "text": "Track surface",
              "bin": "same"
            },
            {
              "text": "Starting speed",
              "bin": "same"
            },
            {
              "text": "Cart mass",
              "bin": "same"
            },
            {
              "text": "Where braking starts",
              "bin": "same"
            }
          ],
          "nope": "Only one thing should change in a fair test."
        },
        "hints": [
          "What do you want to find out about?",
          "How many things should change in a fair test?",
          "If you changed the track too, could you tell what made the difference?"
        ],
        "why": "Change only the tyres, so any difference must come from them."
      },
      {
        "id": "phy-fa-fair",
        "title": "Fair or not?",
        "art": "magnifier",
        "prompt": "These tests compare tyres. Two labels are wrong. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That label is right. Count what changed.",
          "items": [
            {
              "show": {
                "obj": "tyre",
                "text": "New tyres, same track"
              },
              "says": "Fair"
            },
            {
              "show": {
                "obj": "tyre",
                "text": "New tyres and a new track"
              },
              "says": "Fair",
              "fix": "Not fair"
            },
            {
              "show": {
                "obj": "cart",
                "text": "New tyres, heavier cart"
              },
              "says": "Not fair"
            },
            {
              "show": {
                "obj": "tyre",
                "text": "New tyres, faster start"
              },
              "says": "Fair",
              "fix": "Not fair"
            },
            {
              "show": {
                "obj": "ruler",
                "text": "New tyres, same brake line"
              },
              "says": "Fair"
            }
          ]
        },
        "hints": [
          "How many things changed in this test?",
          "If two things change, which one gets the credit?",
          "Is the start speed part of the tyres?"
        ],
        "why": "A fair test changes only the thing you are testing."
      },
      {
        "id": "phy-fa-plan",
        "title": "Plan it",
        "art": "pencil",
        "prompt": "Put the steps of a fair test in order.",
        "play": {
          "kind": "order",
          "items": [
            "Measure the stopping distance",
            "Choose the one thing to change",
            "Compare the results",
            "Keep everything else the same",
            "Repeat each run"
          ],
          "answer": [
            "Choose the one thing to change",
            "Keep everything else the same",
            "Measure the stopping distance",
            "Repeat each run",
            "Compare the results"
          ]
        },
        "hints": [
          "What must you decide before you start?",
          "Can you compare results before you have any?",
          "Why might one run not be enough?"
        ],
        "why": "Decide, control, measure, repeat, then compare."
      },
      {
        "id": "phy-fa-mean",
        "title": "The middle run",
        "art": "ruler",
        "prompt": "Three runs stopped after 4 m, 5 m and 6 m. Drag the cart to the average.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 10,
          "tick": 1,
          "target": 5,
          "unit": "m"
        },
        "hints": [
          "What do the three runs add up to?",
          "How many runs were there?",
          "What do you get when you share the total between the runs?"
        ],
        "why": "(4 + 5 + 6) ÷ 3 = 5 m."
      },
      {
        "id": "phy-fa-claims",
        "title": "Claims check",
        "art": "book",
        "prompt": "Tyre A stopped in 4 m and tyre B in 6 m. Which claims does the data show?",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "shows",
              "label": "The data shows it"
            },
            {
              "id": "too-far",
              "label": "Goes too far"
            }
          ],
          "items": [
            {
              "text": "A stopped sooner on this track",
              "bin": "shows"
            },
            {
              "text": "A is best on every road",
              "bin": "too-far"
            },
            {
              "text": "B needed 2 m more",
              "bin": "shows"
            },
            {
              "text": "B is dangerous",
              "bin": "too-far"
            },
            {
              "text": "A stopped 2 m shorter at this speed",
              "bin": "shows"
            },
            {
              "text": "A will always win",
              "bin": "too-far"
            }
          ]
        },
        "hints": [
          "Was every road tested?",
          "Can you point to the numbers that prove it?",
          "Does one test tell you about every speed?"
        ],
        "why": "Keep a claim to the conditions you tested."
      },
      {
        "id": "phy-fa-questions",
        "title": "What to change",
        "art": "tyre",
        "prompt": "Flip the cards to find each question and the one thing to change.",
        "play": {
          "kind": "match",
          "mode": "flip",
          "pairs": [
            [
              "Do tyres change the stop?",
              "Change the tyres"
            ],
            [
              "Does mass change the stop?",
              "Change the mass"
            ],
            [
              "Does the surface matter?",
              "Change the surface"
            ],
            [
              "Does speed matter?",
              "Change the speed"
            ]
          ]
        },
        "hints": [
          "What is the question asking about?",
          "Which one thing would you change to find out?",
          "Where did you see that card before?"
        ],
        "why": "The question names the one thing to change."
      }
    ],
    "final": {
      "title": "The grass trial",
      "art": "tyre",
      "why": "Change only the surface, then take the average of three runs: 7 m on grass.",
      "steps": [
        {
          "prompt": "Now test the track surface. Sort what to change and what to keep the same.",
          "play": {
            "kind": "sort",
            "bins": [
              {
                "id": "change",
                "label": "Change"
              },
              {
                "id": "keep",
                "label": "Keep the same"
              }
            ],
            "items": [
              {
                "text": "Track surface",
                "bin": "change"
              },
              {
                "text": "Tyres",
                "bin": "keep"
              },
              {
                "text": "Cart mass",
                "bin": "keep"
              },
              {
                "text": "Speed at the brake line",
                "bin": "keep"
              },
              {
                "text": "Where you measure from",
                "bin": "keep"
              }
            ]
          },
          "hints": [
            "What is this test about?",
            "If the tyres changed too, which would get the credit?",
            "How many things should change?"
          ]
        },
        {
          "prompt": "On grass the runs stopped after 6 m, 7 m and 8 m. Drag the cart to the average.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 12,
            "tick": 1,
            "target": 7,
            "unit": "m"
          },
          "hints": [
            "What do the three runs add up to?",
            "How many runs are there?",
            "Which number sits in the middle of the three?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Plan a fair comparison of tyres",
    "Use measured distances to support a conclusion"
  ],
  "definitions": [
    {
      "term": "Variable",
      "meaning": "Something that can change in a test."
    },
    {
      "term": "Fair test",
      "meaning": "A comparison that changes one chosen factor and keeps other relevant conditions alike."
    },
    {
      "term": "Trial",
      "meaning": "One run of the test."
    },
    {
      "term": "Braking distance",
      "meaning": "Distance covered from starting to brake until stopping."
    }
  ],
  "concept": [
    {
      "title": "Change one factor",
      "scene": "fair-test",
      "body": "To compare tyres, change the tyre type. Keep the cart, track, speed at the brake line and braking method the same.",
      "alt": "Think of tasting two bowls of soup. If both salt and spice change, you cannot tell which caused a difference in taste. Leave just one difference in the cart test.",
      "tutorLine": "Name what you will keep the same.",
      "math": "Change: tyres. Measure: braking distance."
    },
    {
      "title": "Match claims to measurements",
      "scene": "braking",
      "body": "Measure each run from the same brake line. Repeat trials to see whether the pattern holds. Describe the conditions when reporting your result.",
      "alt": "Imagine writing the test conditions on the label of each result. Keeping that label attached helps you avoid making a claim about a different surface.",
      "tutorLine": "Keep the conditions beside the numbers.",
      "math": "At the same speed on this track: A stopped in 4 m; B in 6 m."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Leave space before a barrier",
      "scene": "braking",
      "steps": [
        "Place the barrier 8 m beyond the brake line.",
        "Tyre A stops in 5 m; tyre B stops in 3 m.",
        "Their remaining spaces are 3 m and 5 m. Tyre B leaves more room in these trials."
      ],
      "tutorLine": "Compare the space left after each stop."
    },
    {
      "kind": "real-world",
      "title": "Check a new wheel set",
      "steps": [
        "A workshop compares two tyre types on the same cart.",
        "The team keeps the track and braking speed fixed and repeats each run.",
        "They report the distances for each tyre under those conditions."
      ],
      "tutorLine": "Record each result, even an unexpected one."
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
      "id": "brake-7",
      "hints": [
        "What is the one factor you want to find out about?",
        "If you change two factors, can you tell which one made the difference?",
        "Which choice changes just one thing?"
      ],
      "nudges": {
        "0": "If the track surface changes too, which change caused the result?",
        "2": "Does this choice change the tyres at all?",
        "3": "Which factor are you testing? Does this choice change it?"
      },
      "skillId": "stopping-distance",
      "q": "What should you change to test the effect of tyre type?",
      "options": [
        "Tyres and track surface",
        "Tyres only",
        "Cart mass and braking speed",
        "Track surface only"
      ],
      "answer": 1,
      "why": "Changing one variable lets you connect the result to that change."
    },
    {
      "type": "mcq",
      "id": "brake-8",
      "hints": [
        "How many things changed between the trials?",
        "Could the surface alone change the stopping distance?",
        "If two things change, how can you tell which one made the difference?"
      ],
      "nudges": {
        "0": "Does a fair test need identical results, or a fair comparison?",
        "1": "Can you measure a stop with a tape from the brake line?",
        "2": "Does the question say the cart left the track?"
      },
      "skillId": "stopping-distance",
      "q": "A tyre trial changes both the surface and the tyres. Why is the result hard to interpret?",
      "options": [
        "The result must always be identical",
        "Braking distance cannot be measured",
        "The cart has to stop outside the track",
        "Either change could affect the result"
      ],
      "answer": 3,
      "why": "The test cannot tell you which of the two changes caused the difference."
    },
    {
      "type": "mcq",
      "id": "brake-9",
      "hints": [
        "How much room is there between the brake line and the barrier?",
        "If a cart stops at 5 m, how much space is left before the barrier?",
        "Which stop leaves more of the 6 m unused?"
      ],
      "nudges": {
        "0": "How much room is left after a 5 m stop? Is that more or less than after a shorter stop?",
        "2": "Do 5 m and 3 m leave the same gap in front of a barrier 6 m away?",
        "3": "Are 5 m and 3 m both shorter than 6 m?"
      },
      "skillId": "stopping-distance",
      "q": "A track has 6 m between the brake line and the barrier. Which result gives more room before the barrier?",
      "options": [
        "A stop at 5 m",
        "A stop at 3 m",
        "They leave equal room",
        "Both runs hit the barrier"
      ],
      "answer": 1,
      "why": "A 3 m stop leaves 3 m of space before the barrier."
    },
    {
      "type": "mcq",
      "id": "brake-10",
      "hints": [
        "Which numbers tell you each braking distance?",
        "Is a smaller braking distance a shorter stop or a longer one?",
        "Which is less: 4 m or 8 m?"
      ],
      "nudges": {
        "1": "Cart B went 8 m. Is that more or less than 4 m?",
        "2": "Are 4 m and 8 m the same?",
        "3": "Does the question tell you which cart started first? What does it tell you?"
      },
      "skillId": "stopping-distance",
      "q": "Two carts brake from the same speed. Cart A stops in 4 m and cart B in 8 m. Which stopped in less distance?",
      "options": [
        "Cart A",
        "Cart B",
        "Both stopped in the same distance",
        "The cart that started first"
      ],
      "answer": 0,
      "why": "Compare the measured distances from the brake line: 4 m is shorter than 8 m."
    },
    {
      "type": "mcq",
      "id": "brake-11",
      "hints": [
        "What result are you comparing between the carts?",
        "What else must match for the comparison to be fair?",
        "Which choice gives you both the result and a check that the test was fair?"
      ],
      "nudges": {
        "0": "Could a cart’s colour change how far it slides?",
        "1": "Does the price of a tyre change its grip?",
        "2": "Is the track length the same as how far the cart slid?"
      },
      "skillId": "stopping-distance",
      "q": "What measurements best support a comparison of braking distance?",
      "options": [
        "The carts’ colours and the track length",
        "The day and the tyre price",
        "Only the total track length",
        "Both braking distances and the speed at the brake line"
      ],
      "answer": 3,
      "why": "Report the result and check that the starting speed matched."
    },
    {
      "type": "mcq",
      "id": "brake-12",
      "hints": [
        "On which surface was the tyre tested?",
        "Do you have evidence about wet or icy surfaces?",
        "Which choice only claims what the test actually showed?"
      ],
      "nudges": {
        "1": "Was the tyre tested on every surface?",
        "2": "Was the tyre tested at every speed?",
        "3": "Did the test measure the time to stop, or the distance?"
      },
      "skillId": "stopping-distance",
      "q": "One tyre stops shorter on a dry test track. What can you conclude?",
      "options": [
        "It stopped shorter under those test conditions",
        "It stops shorter on every possible surface",
        "It stops shorter at any speed",
        "It always takes less time to stop"
      ],
      "answer": 0,
      "why": "The evidence supports the comparison under the conditions you tested."
    },
    {
      "type": "play",
      "id": "physics-fair-cart-test-play-q",
      "hints": [
        "What is the new factor you are testing?",
        "How many factors should change in a fair test?",
        "If the tyres changed too, could you tell what made the difference?"
      ],
      "skillId": "stopping-distance",
      "q": "Now you test whether cart mass matters. Sort the factors.",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "change",
            "label": "Change it (the test factor)",
            "obj": "magnifier"
          },
          {
            "id": "same",
            "label": "Keep it the same",
            "obj": "ruler"
          }
        ],
        "items": [
          {
            "text": "Cart mass",
            "bin": "change"
          },
          {
            "text": "Tyre type",
            "bin": "same"
          },
          {
            "text": "Track surface",
            "bin": "same"
          },
          {
            "text": "Starting speed",
            "bin": "same"
          }
        ]
      },
      "reveal": "Change: cart mass. Keep the same: tyres, surface, speed",
      "why": "Mass is now the only factor you change."
    },
    {
      "type": "explain",
      "id": "physics-fair-cart-test-explain",
      "hints": [
        "Where did the team test the tyres?",
        "Do they know what happens on a wet track?",
        "How could you finish: “On a dry track, these tyres…”?"
      ],
      "skillId": "stopping-distance",
      "q": "A team reports “these tyres are best everywhere” after trials on one dry track. Write a claim their evidence can support.",
      "model": "These tyres gave the shorter measured braking distance on this dry track at the tested speed. More tests would be needed for other surfaces or speeds.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Change only tyre type for a tyre comparison.",
      "Measure all stops from the same brake line.",
      "Limit the conclusion to the conditions tested."
    ],
    "formula": "Fair comparison: change one factor, hold other conditions steady, measure the same outcome."
  },
  "sandbox": null
};
