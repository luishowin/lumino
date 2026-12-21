export default {
  "id": "physics-speed-on-the-bridge",
  "subject": "physics",
  "level": "beginner",
  "title": "Speed on the bridge",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A cart crosses a bridge, slowing near the middle. Can one number describe its pace for the whole crossing?",
    "tutorLine": "Count the whole crossing."
  },
  "book": {
    "word": "BRIDGE",
    "scene": "river",
    "pages": [
      {
        "id": "phy-br-cross",
        "title": "Cross the bridge",
        "art": "cart",
        "prompt": "The cart crosses the bridge in 10 s at an average of 3 m/s. Drag it to the far end.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 40,
          "tick": 5,
          "labelEvery": 2,
          "snap": 5,
          "target": 30,
          "unit": "m",
          "info": "3 m/s on average · 10 seconds"
        },
        "hints": [
          "How far does the cart go each second?",
          "How many seconds does it take to cross?",
          "How far is 10 lots of 3 m?"
        ],
        "why": "3 m/s × 10 s = 30 m."
      },
      {
        "id": "phy-br-pairs",
        "title": "Crossing pairs",
        "art": "clock",
        "prompt": "Flip the cards to find each crossing and its average speed.",
        "play": {
          "kind": "match",
          "mode": "flip",
          "pairs": [
            [
              "60 m in 12 s",
              "5 m/s"
            ],
            [
              "30 m in 5 s",
              "6 m/s"
            ],
            [
              "40 m in 10 s",
              "4 m/s"
            ],
            [
              "24 m in 8 s",
              "3 m/s"
            ]
          ]
        },
        "hints": [
          "What do you do with the distance and the time?",
          "How many metres is that each second?",
          "Where did you see that number before?"
        ],
        "why": "Average speed = total distance ÷ total time."
      },
      {
        "id": "phy-br-fastest",
        "title": "Fastest crossing",
        "art": "bus",
        "prompt": "Everyone crossed the same 30 m bridge. Order them, fastest first.",
        "play": {
          "kind": "order",
          "items": [
            {
              "obj": "runner",
              "text": "10 s"
            },
            {
              "obj": "bus",
              "text": "5 s"
            },
            {
              "obj": "goat",
              "text": "15 s"
            },
            {
              "obj": "bike",
              "text": "6 s"
            }
          ],
          "answer": [
            "5 s",
            "6 s",
            "10 s",
            "15 s"
          ]
        },
        "hints": [
          "Is the distance the same for everyone?",
          "Is a shorter time faster or slower?",
          "Who took the least time?"
        ],
        "why": "On the same distance, less time means a greater average speed."
      },
      {
        "id": "phy-br-build",
        "title": "Build the bridge",
        "art": "log",
        "prompt": "A cart averaged 4 m/s and took 9 s to cross. Build the bridge with 4 m logs.",
        "play": {
          "kind": "collect",
          "target": 36,
          "unit": "m",
          "items": [
            {
              "obj": "log",
              "value": 4,
              "label": "4 m",
              "count": 12
            }
          ]
        },
        "hints": [
          "How far does the cart go each second?",
          "How many seconds did it take?",
          "How many logs is one log for each second?"
        ],
        "why": "4 m/s × 9 s = 36 m."
      },
      {
        "id": "phy-br-stones",
        "title": "Stepping stones",
        "art": "stone",
        "prompt": "The river is 30 m wide. Cross on stones that add up to exactly 30.",
        "play": {
          "kind": "trail",
          "look": "stones",
          "cols": 4,
          "start": 0,
          "end": 15,
          "rule": {
            "type": "sum",
            "target": 30
          },
          "avoid": [
            "croc"
          ],
          "cells": ["Start", 5, 15, 10, 5, 10, "croc", 5, 5, "croc", 10, 10, 10, 5, 5, "End"]
        },
        "hints": [
          "How much do your stones make so far?",
          "How much is still missing to reach 30?",
          "Would a different way round the crocodile change the total?"
        ],
        "why": "Your stones add up to exactly the 30 m width."
      },
      {
        "id": "phy-br-check",
        "title": "Check the sums",
        "art": "magnifier",
        "prompt": "Two average speeds are wrong. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Divide the distance by the time.",
          "items": [
            {
              "show": {
                "obj": "cart",
                "text": "48 m in 8 s"
              },
              "says": "6 m/s"
            },
            {
              "show": {
                "obj": "bike",
                "text": "50 m in 10 s"
              },
              "says": "10 m/s",
              "fix": "5 m/s"
            },
            {
              "show": {
                "obj": "bus",
                "text": "36 m in 4 s"
              },
              "says": "9 m/s"
            },
            {
              "show": {
                "obj": "runner",
                "text": "20 m in 5 s"
              },
              "says": "100 m/s",
              "fix": "4 m/s"
            },
            {
              "show": {
                "obj": "goat",
                "text": "45 m in 9 s"
              },
              "says": "5 m/s"
            }
          ]
        },
        "hints": [
          "Which number is the distance and which is the time?",
          "Did someone multiply instead of divide?",
          "Does the speed look sensible for a runner?"
        ],
        "why": "Speed = distance ÷ time, never distance × time."
      }
    ],
    "final": {
      "title": "Slow in the middle",
      "art": "cart",
      "why": "60 m ÷ 12 s = 5 m/s, even though the cart slowed in the middle.",
      "steps": [
        {
          "prompt": "The cart crossed in three parts: 20 m, 10 m and 30 m. Build the whole bridge.",
          "play": {
            "kind": "collect",
            "target": 60,
            "unit": "m",
            "items": [
              {
                "obj": "log",
                "value": 10,
                "label": "10 m",
                "count": 8
              }
            ]
          },
          "hints": [
            "How long is each part?",
            "What do the three parts make together?",
            "How many 10 m logs is that?"
          ]
        },
        {
          "prompt": "The parts took 4 s, 6 s and 2 s. Build the crossing time.",
          "play": {
            "kind": "collect",
            "target": 12,
            "unit": "s",
            "items": [
              {
                "obj": "clock",
                "value": 2,
                "label": "2 s",
                "count": 8
              }
            ]
          },
          "hints": [
            "How long did each part take?",
            "What do the three times add up to?",
            "How many 2 s blocks is that?"
          ]
        },
        {
          "prompt": "Drag the pointer to the cart’s average speed in m/s.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 10,
            "tick": 1,
            "target": 5,
            "unit": "m/s"
          },
          "hints": [
            "What is the whole distance?",
            "What is the whole time?",
            "How many metres is that for each second?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Calculate average speed from distance and time",
    "Compare journeys over the same distance"
  ],
  "definitions": [
    {
      "term": "Total distance",
      "meaning": "The full length of the route travelled."
    },
    {
      "term": "Elapsed time",
      "meaning": "All the time from start to finish."
    },
    {
      "term": "Average speed",
      "meaning": "Total distance divided by elapsed time."
    }
  ],
  "concept": [
    {
      "title": "Share out the distance",
      "scene": "bridge-cart",
      "body": "Average speed gives the steady pace that would cover the same distance in the same time.",
      "alt": "Imagine twelve one-second boxes. Divide sixty metre markers equally among them. Each box gets five.",
      "tutorLine": "Count the whole crossing.",
      "math": "60 m ÷ 12 s = 5 m/s"
    },
    {
      "title": "Compare two crossings",
      "body": "For the same bridge, the crossing that takes less time has a greater average speed.",
      "alt": "Picture two timers at the finish line. Whoever completes the same course while fewer ticks pass has covered more ground per tick.",
      "tutorLine": "Check that the bridge lengths match.",
      "math": "30 m ÷ 5 s = 6 m/s"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Time a bridge crossing",
      "scene": "bridge-cart",
      "steps": [
        "Mark the two ends, 60 m apart.",
        "Time the cart from end to end: 12 s.",
        "Divide 60 by 12 to get 5 m/s."
      ],
      "tutorLine": "Keep the units with the numbers."
    },
    {
      "kind": "real-world",
      "title": "A runner slows near the gate",
      "steps": [
        "A runner covers 80 m in 20 s.",
        "The average is 80 ÷ 20 = 4 m/s.",
        "The runner could have been faster early and slower near the gate."
      ],
      "tutorLine": "An average describes the full route."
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
      "id": "bridge-1",
      "visual": {"kind":"scene","name":"bridge-cart","at":1,"still":true},
      "hints": [
        "What is the total distance, and the total time?",
        "A speed is the distance for each second. Do you divide or multiply?",
        "How many metres is that for each of the 12 seconds?"
      ],
      "nudges": {
        "0": "You added 60 and 12. Can a speed be more than the whole distance?",
        "2": "You multiplied. Would a cart cover 720 m each second on a 60 m bridge?",
        "3": "You divided the time by the distance. Which should be on top?"
      },
      "skillId": "average-speed",
      "q": "A cart crossing a bridge travels 60 m in 12 s. What is its average speed?",
      "options": [
        "72 m/s",
        "5 m/s",
        "720 m/s",
        "0.2 m/s"
      ],
      "answer": 1,
      "why": "Divide the total distance by the total time: 60 ÷ 12 = 5 m/s."
    },
    {
      "type": "mcq",
      "id": "bridge-2",
      "hints": [
        "What is the unit of speed?",
        "In m/s, which quantity is on top and which is underneath?",
        "Which choice divides the metres by the seconds?"
      ],
      "nudges": {
        "0": "Would adding metres and seconds give metres per second?",
        "1": "If you multiply metres by seconds, is that per second?",
        "2": "Seconds per metre would be big for slow things. Is a speed big for slow things?"
      },
      "skillId": "average-speed",
      "q": "Which formula gives average speed?",
      "options": [
        "distance + time",
        "distance × time",
        "time ÷ distance",
        "distance ÷ time"
      ],
      "answer": 3,
      "why": "Average speed tells you how much distance was covered per unit of time."
    },
    {
      "type": "mcq",
      "id": "bridge-3",
      "hints": [
        "What are the total distance and the total time?",
        "Which operation shares a distance across the seconds?",
        "If 24 m is shared over 4 seconds, how much is each second?"
      ],
      "nudges": {
        "0": "You added 24 and 4. Do metres plus seconds make a speed?",
        "2": "You multiplied. Can a runner cover 96 m each second?",
        "3": "You took 4 from 24. Is that a speed?"
      },
      "skillId": "average-speed",
      "q": "A runner travels 24 m in 4 s. What is its average speed?",
      "options": [
        "28 m/s",
        "6 m/s",
        "96 m/s",
        "20 m/s"
      ],
      "answer": 1,
      "why": "Divide the total distance by the total time: 24 ÷ 4 = 6 m/s."
    },
    {
      "type": "mcq",
      "id": "bridge-4",
      "hints": [
        "What are the total distance and the total time?",
        "Should the speed be bigger or smaller than 27?",
        "How many nines make 27?"
      ],
      "nudges": {
        "0": "You added 27 and 9. Can a speed be more than the whole distance?",
        "2": "You multiplied. Would a cyclist go 243 m each second?",
        "3": "You subtracted. Which operation shares a distance across the seconds?"
      },
      "skillId": "average-speed",
      "q": "A cyclist travels 27 m in 9 s. What is its average speed?",
      "options": [
        "36 m/s",
        "3 m/s",
        "243 m/s",
        "18 m/s"
      ],
      "answer": 1,
      "why": "Divide the total distance by the total time: 27 ÷ 9 = 3 m/s."
    },
    {
      "type": "mcq",
      "id": "bridge-5",
      "hints": [
        "What is the same for both carts?",
        "Which cart spends less time on the bridge?",
        "For the same distance, is less time faster or slower?"
      ],
      "nudges": {
        "0": "The 10 s cart took longer. Is taking longer faster?",
        "1": "If they took different times, can their speeds be the same?",
        "2": "Work out 30 m in 5 s. Is that 30 m/s?"
      },
      "skillId": "average-speed",
      "q": "Two carts travel 30 m. One takes 5 s and one takes 10 s. Which is faster on average?",
      "options": [
        "The cart that takes 10 s",
        "Both have the same average speed",
        "They must both travel at 30 m/s",
        "The cart that takes 5 s"
      ],
      "answer": 3,
      "why": "For the same distance, a shorter time gives a higher average speed."
    },
    {
      "type": "mcq",
      "id": "bridge-6",
      "hints": [
        "What are the total distance and the total time?",
        "Do you share the distance over the seconds, or multiply?",
        "How many eights make 32?"
      ],
      "nudges": {
        "0": "You added. Do metres plus seconds make metres per second?",
        "2": "You multiplied. Can a toy train cover 256 m each second?",
        "3": "You subtracted. Which operation shares a distance across the seconds?"
      },
      "skillId": "average-speed",
      "q": "A toy train travels 32 m in 8 s. What is its average speed?",
      "options": [
        "40 m/s",
        "4 m/s",
        "256 m/s",
        "24 m/s"
      ],
      "answer": 1,
      "why": "Divide the total distance by the total time: 32 ÷ 8 = 4 m/s."
    },
    {
      "type": "play",
      "id": "physics-speed-on-the-bridge-play-q",
      "hints": [
        "How many seconds are you sharing the rulers between?",
        "Can you give one ruler to each second in turn?",
        "How many metres is each second’s pile of rulers?"
      ],
      "skillId": "average-speed",
      "q": "A 24 m bridge takes 4 seconds to cross. Each ruler is 2 m. Share the 12 rulers equally between the 4 seconds.",
      "play": {
        "kind": "share",
        "obj": "ruler",
        "count": 12,
        "groups": 4,
        "container": "clock",
        "groupLabel": "Second"
      },
      "reveal": "3 rulers (6 m) each second",
      "why": "24 m ÷ 4 s = 6 m each second: an average of 6 m/s."
    },
    {
      "type": "explain",
      "id": "physics-speed-on-the-bridge-explain",
      "hints": [
        "What does the timer actually measure?",
        "Could the cart go faster at the start and slower at the end, and still take 12 s?",
        "Does an average tell you every second, or the whole crossing?"
      ],
      "skillId": "average-speed",
      "q": "A timer shows 12 s for 60 m. Someone says the cart did exactly 5 m every second. Does the timer prove that?",
      "model": "The average was 5 m/s. The cart could have travelled different distances in individual seconds and still covered 60 m in 12 s.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Measure the full distance.",
      "Use the entire crossing time.",
      "An average can hide changes in speed."
    ],
    "formula": "Average speed = total distance ÷ elapsed time"
  },
  "sandbox": null
};
