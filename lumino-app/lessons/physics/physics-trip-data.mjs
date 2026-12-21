export default {
  "id": "physics-trip-data",
  "subject": "physics",
  "level": "beginner",
  "title": "Work with journeys in parts",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A delivery cart rolls, waits at a gate, then rolls again. Should the wait appear in its journey time?",
    "tutorLine": "Work through one part at a time."
  },
  "book": {
    "word": "TRAVEL",
    "scene": "market",
    "pages": [
      {
        "id": "phy-tr-time",
        "title": "Build the time",
        "art": "clock",
        "prompt": "The cart rolls 40 s, waits 20 s at the gate, then rolls 30 s. Build the whole journey time.",
        "play": {
          "kind": "collect",
          "container": "box",
          "containerLabel": "Journey time",
          "unit": "s",
          "target": 90,
          "items": [
            {
              "obj": "clock",
              "value": 10,
              "label": "10 s",
              "count": 11
            }
          ]
        },
        "hints": [
          "How many parts does the journey have?",
          "Does the wait at the gate count as journey time?",
          "What do the three times add up to?"
        ],
        "why": "40 + 20 + 30 = 90 s. The wait counts too."
      },
      {
        "id": "phy-tr-one-part",
        "title": "One part",
        "art": "cart",
        "prompt": "The cart rolls at 3 m/s for 4 seconds. Drag it to the distance.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 20,
          "tick": 1,
          "labelEvery": 2,
          "target": 12,
          "unit": "m"
        },
        "hints": [
          "How far does it go each second?",
          "For how many seconds?",
          "What is 3 four times?"
        ],
        "why": "3 m/s × 4 s = 12 m."
      },
      {
        "id": "phy-tr-match",
        "title": "Speed × time",
        "art": "clock",
        "prompt": "Join each part of a trip to the distance it covers.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "2 m/s for 5 s",
              "10 m"
            ],
            [
              "4 m/s for 3 s",
              "12 m"
            ],
            [
              "5 m/s for 6 s",
              "30 m"
            ],
            [
              "3 m/s for 3 s",
              "9 m"
            ]
          ]
        },
        "hints": [
          "How far does the cart go in one second?",
          "How many seconds is it moving?",
          "What is the speed times the time?"
        ],
        "why": "At a steady speed, distance = speed × time."
      },
      {
        "id": "phy-tr-wait",
        "title": "Wait or roll?",
        "art": "gate",
        "prompt": "Sort each part of the trip: does it add distance and time, or only time?",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "both",
              "label": "Distance and time"
            },
            {
              "id": "time",
              "label": "Only time"
            }
          ],
          "items": [
            {
              "text": "Rolling for 10 s",
              "bin": "both"
            },
            {
              "text": "Waiting at the gate",
              "bin": "time"
            },
            {
              "text": "Loading parcels",
              "bin": "time"
            },
            {
              "text": "Rolling uphill",
              "bin": "both"
            },
            {
              "text": "Stopped at a red light",
              "bin": "time"
            },
            {
              "text": "Rolling home",
              "bin": "both"
            }
          ]
        },
        "hints": [
          "Is the cart moving in this part?",
          "Does the clock keep running?",
          "Can you add time without adding distance?"
        ],
        "why": "A wait adds time but no distance."
      },
      {
        "id": "phy-tr-dominoes",
        "title": "Trip dominoes",
        "art": "domino",
        "prompt": "Lay the dominoes so each answer starts the next domino.",
        "play": {
          "kind": "chain",
          "tiles": [
            [
              "Start",
              "20 m ÷ 10 s"
            ],
            [
              "2 m/s",
              "3 m/s for 4 s"
            ],
            [
              "12 m",
              "4 s + 6 s"
            ],
            [
              "10 s",
              "5 m/s for 2 s"
            ],
            [
              "10 m",
              "End"
            ]
          ]
        },
        "hints": [
          "Is this domino asking for a speed, a distance or a time?",
          "Do you multiply, divide or add?",
          "Which unit should the answer have?"
        ],
        "why": "Multiply for distance, add for total time, divide for speed."
      },
      {
        "id": "phy-tr-wait-count",
        "title": "Don’t forget the wait",
        "art": "clock",
        "prompt": "Two trip averages forgot the wait. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Is the wait in the time?",
          "items": [
            {
              "show": {
                "obj": "cart",
                "text": "30 m in 5 s, wait 5 s"
              },
              "says": "3 m/s"
            },
            {
              "show": {
                "obj": "cart",
                "text": "40 m in 4 s, wait 6 s"
              },
              "says": "10 m/s",
              "fix": "4 m/s"
            },
            {
              "show": {
                "obj": "cart",
                "text": "24 m in 6 s, no wait"
              },
              "says": "4 m/s"
            },
            {
              "show": {
                "obj": "cart",
                "text": "60 m in 10 s, wait 10 s"
              },
              "says": "6 m/s",
              "fix": "3 m/s"
            },
            {
              "show": {
                "obj": "cart",
                "text": "18 m in 3 s, wait 3 s"
              },
              "says": "3 m/s"
            }
          ]
        },
        "hints": [
          "What is the whole time, including the wait?",
          "What is the whole distance?",
          "Did someone divide by the rolling time only?"
        ],
        "why": "A trip average divides by every second, waits included."
      }
    ],
    "final": {
      "title": "Delivery day",
      "art": "parcel",
      "why": "30 m ÷ (5 + 5 + 5) s = 2 m/s.",
      "steps": [
        {
          "prompt": "Leg 1: the cart rolls at 4 m/s for 5 s. Drag it to the distance.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 40,
            "tick": 2,
            "labelEvery": 5,
            "target": 20,
            "unit": "m",
            "snap": 2
          },
          "hints": [
            "How far does it go each second?",
            "For how many seconds?",
            "What is 4 five times?"
          ]
        },
        {
          "prompt": "It waits 5 s, then rolls at 2 m/s for 5 s. Drag it to the total distance.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 40,
            "tick": 2,
            "labelEvery": 5,
            "target": 30,
            "unit": "m",
            "snap": 2,
            "start": 20,
            "flagAt": 20
          },
          "hints": [
            "Does the wait move the cart?",
            "How far is the second leg?",
            "Where was the cart when it set off again?"
          ]
        },
        {
          "prompt": "The whole trip took 15 s. Drag to its average speed in m/s.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 6,
            "tick": 1,
            "target": 2,
            "unit": "m/s"
          },
          "hints": [
            "What is the total distance?",
            "Is the wait in the 15 s?",
            "How many metres is that for each second?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Calculate distance for a steady part of a journey",
    "Find average speed across moving and waiting times"
  ],
  "definitions": [
    {
      "term": "Journey part",
      "meaning": "One interval of the trip."
    },
    {
      "term": "Steady speed",
      "meaning": "The same distance covered in each equal time interval."
    },
    {
      "term": "Elapsed time",
      "meaning": "All the time between departure and arrival."
    },
    {
      "term": "Stationary",
      "meaning": "Staying in the same place."
    }
  ],
  "concept": [
    {
      "title": "Find the missing distance",
      "scene": "metres-per-second",
      "body": "At steady speed, multiply the speed by the duration of the part.",
      "alt": "Lay four strips of paper in a row. Each three-metre strip represents one second of travel. Their combined length represents the distance.",
      "tutorLine": "Work through one part at a time.",
      "math": "3 m/s × 4 s = 12 m"
    },
    {
      "title": "Keep the clock running",
      "scene": "journey-stops",
      "body": "Add all distances and all times separately. A wait adds time and zero distance.",
      "alt": "Imagine watching a delivery from your window. The package still takes ten seconds to arrive even if the wheels turn for only four of them.",
      "tutorLine": "Start and finish with the same clock.",
      "math": "20 m ÷ (4 s + 6 s) = 2 m/s"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Combine two parts",
      "scene": "journey-stops",
      "steps": [
        "The cart goes 12 m in 2 s and 18 m in 8 s.",
        "Total distance is 30 m. Total time is 10 s.",
        "Average speed is 30 ÷ 10 = 3 m/s."
      ],
      "tutorLine": "Add the distances before dividing."
    },
    {
      "kind": "real-world",
      "title": "Find a delivery time",
      "steps": [
        "A carrier moves 60 m at a steady 5 m/s.",
        "Travel takes 60 ÷ 5 = 12 s.",
        "A 3 s wait makes the full delivery take 15 s."
      ],
      "tutorLine": "Distinguish moving time from delivery time."
    },
    {
      "kind": "activity",
      "title": "Try the canyon relay",
      "body": "Explore the Desert trail. Think about how moving and waiting each contribute to the time for a whole journey.",
      "activityId": "desert",
      "tutorLine": "Keep the whole journey in view."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "trip-1",
      "hints": [
        "How far does the trolley go each second?",
        "How many seconds does it keep going?",
        "How many metres is 8 lots of 3?"
      ],
      "nudges": {
        "1": "Is 8 the distance, or the number of seconds?",
        "2": "You added 3 and 8. Does it go 3 m once, or every second?",
        "3": "You divided. Does the trolley go farther or less far as the seconds pass?"
      },
      "skillId": "average-speed",
      "q": "A trolley holds a speed of 3 m/s for 8 s. How far does it go?",
      "options": [
        "24 m",
        "8 m",
        "11 m",
        "2.7 m"
      ],
      "answer": 0,
      "why": "It covers 3 metres every second, so multiply 3 × 8."
    },
    {
      "type": "mcq",
      "id": "trip-2",
      "visual": {"kind":"scene","name":"journey-stops","at":0.5,"still":true},
      "hints": [
        "What is the total distance?",
        "What is the total time, including the wait?",
        "How many metres per second is the total distance over the total time?"
      ],
      "nudges": {
        "0": "You used only the 4 s of moving. Does the wait count in the whole 10 s?",
        "1": "Where did 4 come from? Is it a speed or a time?",
        "2": "Is 10 the time or the speed?"
      },
      "skillId": "average-speed",
      "q": "A cart travels 20 m in 4 s and waits 6 s. What is its average speed for the whole 10 s?",
      "options": [
        "5 m/s",
        "4 m/s",
        "10 m/s",
        "2 m/s"
      ],
      "answer": 3,
      "why": "Use 20 m and the total time, 10 s."
    },
    {
      "type": "mcq",
      "id": "trip-3",
      "hints": [
        "What is the total distance of both parts?",
        "What is the total time of both parts?",
        "How many metres per second is that overall?"
      ],
      "nudges": {
        "0": "That is the speed of the first part only. What about the second part?",
        "1": "Did you average the two speeds? Did both parts last the same time?",
        "3": "How did you get 7.5? Did you use both times?"
      },
      "skillId": "average-speed",
      "q": "A cart covers 12 m in 2 s and then 18 m in 8 s. What is its average speed?",
      "options": [
        "6 m/s",
        "4.1 m/s",
        "3 m/s",
        "7.5 m/s"
      ],
      "answer": 2,
      "why": "Add the distances and times: 30 m ÷ 10 s."
    },
    {
      "type": "mcq",
      "id": "trip-4",
      "hints": [
        "What do you know already: the distance, the speed or the time?",
        "How many metres does the cyclist cover each second?",
        "How many sixes make 90?"
      ],
      "nudges": {
        "1": "You multiplied. Would a 90 m ride take 540 seconds at 6 m/s?",
        "2": "You took 6 from 90. Do metres minus a speed give a time?",
        "3": "You added. Do metres plus a speed give a time?"
      },
      "skillId": "average-speed",
      "q": "A cyclist travels 90 m at a steady 6 m/s. How long does the journey take?",
      "options": [
        "15 s",
        "540 s",
        "84 s",
        "96 s"
      ],
      "answer": 0,
      "why": "Divide distance by speed: 90 ÷ 6 = 15 s."
    },
    {
      "type": "mcq",
      "id": "trip-5",
      "hints": [
        "How far does the trolley go each second?",
        "How many seconds does it travel?",
        "How many metres is 5 lots of 7?"
      ],
      "nudges": {
        "0": "How did you get 12.5? Should you add, or multiply?",
        "1": "Is 5 the distance, or the number of seconds?",
        "2": "You added 7 and 5. Does it go 7 m once, or every second?"
      },
      "skillId": "average-speed",
      "q": "A trolley holds a speed of 7 m/s for 5 s. How far does it go?",
      "options": [
        "12.5 m",
        "5 m",
        "12 m",
        "35 m"
      ],
      "answer": 3,
      "why": "It covers 7 metres every second, so multiply 7 × 5."
    },
    {
      "type": "mcq",
      "id": "trip-6",
      "hints": [
        "What does average speed describe: one part, or the whole trip?",
        "Does a stop take any time?",
        "Which choice includes every metre and every second?"
      ],
      "nudges": {
        "0": "Do the parts of a journey always last the same time?",
        "2": "Can you find a speed without knowing the time?",
        "3": "Does a long part decide everything, even if a short part is very fast?"
      },
      "skillId": "average-speed",
      "q": "Why should you add the journey distances and times before finding average speed?",
      "options": [
        "Each part of the journey always lasts the same time",
        "The average must account for the full journey, including stops",
        "Speed is independent of time",
        "The longest part always determines the average"
      ],
      "answer": 1,
      "why": "A whole-trip average uses every metre and every second."
    },
    {
      "type": "play",
      "id": "physics-trip-data-play-q",
      "hints": [
        "How far did the cart roll the first time?",
        "How far did it roll after the wait?",
        "Does waiting add any distance?"
      ],
      "skillId": "average-speed",
      "q": "The cart rolled 60 m, waited, then rolled 30 m more. Build the total distance with 10 m pieces.",
      "play": {
        "kind": "collect",
        "container": "box",
        "containerLabel": "Distance",
        "unit": "m",
        "target": 90,
        "items": [
          {
            "obj": "ruler",
            "value": 10,
            "label": "10 m",
            "count": 11
          }
        ]
      },
      "reveal": "90 m",
      "why": "60 m + 30 m = 90 m. Waiting adds no distance."
    },
    {
      "type": "explain",
      "id": "physics-trip-data-explain",
      "hints": [
        "Did both parts last the same time?",
        "Which part should count for more in the average?",
        "What do you get if you divide the total distance by the total time?"
      ],
      "skillId": "average-speed",
      "q": "Someone averages the speeds of two parts that lasted very different times. What would you calculate instead?",
      "model": "I would add the two distances and divide by the total time. The longer part accounts for more of the journey time.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "At steady speed, multiply speed by time for distance.",
      "Add the time spent waiting.",
      "Use totals to find a whole-trip average."
    ],
    "formula": "Trip average = sum of distances ÷ sum of times"
  },
  "sandbox": null
};
