export default {
  "id": "physics-graph-shapes",
  "subject": "physics",
  "level": "beginner",
  "title": "Read the shape of a journey",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A journey leaves a line on a screen. Can you find the moment the cart waited without seeing it move?",
    "tutorLine": "Read the labels before following the line."
  },
  "book": {
    "word": "GRAPHS",
    "scene": "workshop",
    "pages": [
      {
        "id": "phy-gs-shapes",
        "title": "Match the shape",
        "art": "graph",
        "prompt": "Match each journey to the shape of its distance–time graph.",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "flat",
              "label": "Flat line"
            },
            {
              "id": "straight",
              "label": "Straight slope"
            },
            {
              "id": "curve",
              "label": "Curve getting steeper"
            }
          ],
          "items": [
            {
              "text": "Cart waiting at a gate",
              "obj": "cart",
              "bin": "flat"
            },
            {
              "text": "Bike at a steady 5 m/s",
              "obj": "bike",
              "bin": "straight"
            },
            {
              "text": "Ball rolling faster down a ramp",
              "obj": "ball",
              "bin": "curve"
            },
            {
              "text": "Bus parked at a stop",
              "obj": "bus",
              "bin": "flat"
            },
            {
              "text": "Runner jogging evenly",
              "obj": "runner",
              "bin": "straight"
            },
            {
              "text": "Car pulling away from lights",
              "obj": "car",
              "bin": "curve"
            }
          ]
        },
        "hints": [
          "What does a flat line say about the distance?",
          "What does a straight slope say about the speed?",
          "What would a line that gets steeper and steeper mean?"
        ],
        "why": "Flat: stopped. Straight slope: steady speed. Steepening curve: speeding up."
      },
      {
        "id": "phy-gs-across",
        "title": "Read across",
        "art": "cart",
        "prompt": "At 2 s the cart has gone 6 m at a steady speed. Drag it to 4 s.",
        "play": {
          "kind": "track",
          "obj": "cart",
          "from": 0,
          "to": 16,
          "tick": 1,
          "labelEvery": 2,
          "target": 12,
          "unit": "m"
        },
        "hints": [
          "How far does the cart go each second?",
          "How many more seconds is it from 2 s to 4 s?",
          "Does a steady line add the same distance every second?"
        ],
        "why": "3 m each second: 12 m at 4 s."
      },
      {
        "id": "phy-gs-flat",
        "title": "Flat or rising?",
        "art": "graph",
        "prompt": "Sort each part of the graph: is the cart moving, or waiting?",
        "play": {
          "kind": "sort",
          "bins": [
            {
              "id": "moving",
              "label": "Moving"
            },
            {
              "id": "waiting",
              "label": "Waiting"
            }
          ],
          "items": [
            {
              "text": "6 m → 6 m",
              "bin": "waiting"
            },
            {
              "text": "0 m → 8 m",
              "bin": "moving"
            },
            {
              "text": "10 m → 15 m",
              "bin": "moving"
            },
            {
              "text": "15 m → 15 m",
              "bin": "waiting"
            },
            {
              "text": "Line goes straight across",
              "bin": "waiting"
            },
            {
              "text": "Line climbs",
              "bin": "moving"
            }
          ]
        },
        "hints": [
          "Does the distance change in this part?",
          "What does a line that goes straight across look like on the distance axis?",
          "Can the clock run while the cart stays put?"
        ],
        "why": "A flat part adds time but no distance."
      },
      {
        "id": "phy-gs-stories",
        "title": "Shape and story",
        "art": "people",
        "prompt": "Join each graph shape to the journey it tells.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "Flat line",
              "Waiting at the gate"
            ],
            [
              "Steep rise",
              "Racing downhill"
            ],
            [
              "Gentle rise",
              "Strolling slowly"
            ],
            [
              "Line falls back to 0",
              "Coming back home"
            ]
          ]
        },
        "hints": [
          "Is the distance from home changing?",
          "Is it changing quickly or slowly?",
          "What happens to the distance from home on the way back?"
        ],
        "why": "Steeper means faster, flat means stopped, falling means coming back."
      },
      {
        "id": "phy-gs-readings",
        "title": "Wrong readings",
        "art": "clock",
        "prompt": "The cart goes 3 m each second, then waits from 5 s to 7 s. Find the wrong readings.",
        "play": {
          "kind": "spot",
          "nope": "That reading is right. Count 3 m each second.",
          "items": [
            {
              "show": {
                "obj": "clock",
                "text": "At 1 s"
              },
              "says": "3 m"
            },
            {
              "show": {
                "obj": "clock",
                "text": "At 3 s"
              },
              "says": "6 m",
              "fix": "9 m"
            },
            {
              "show": {
                "obj": "clock",
                "text": "At 5 s"
              },
              "says": "15 m"
            },
            {
              "show": {
                "obj": "clock",
                "text": "At 6 s"
              },
              "says": "18 m",
              "fix": "15 m"
            },
            {
              "show": {
                "obj": "clock",
                "text": "At 7 s"
              },
              "says": "15 m"
            }
          ]
        },
        "hints": [
          "How far has the cart gone after 3 seconds of rolling?",
          "What happens to the distance while it waits?",
          "Is the cart still moving at 6 s?"
        ],
        "why": "While the cart waits, the distance stays at 15 m."
      },
      {
        "id": "phy-gs-dots",
        "title": "Every second",
        "art": "star",
        "prompt": "The cart goes 3 m each second. Join its distances in order.",
        "play": {
          "kind": "dots",
          "picture": "rocket",
          "labels": [
            0,
            3,
            6,
            9,
            12,
            15,
            18,
            21,
            24,
            27,
            30
          ]
        },
        "hints": [
          "Where does the cart start?",
          "How much does each second add?",
          "What comes 3 after 12?"
        ],
        "why": "Equal steps every second make a straight, steady line."
      }
    ],
    "final": {
      "title": "The delivery",
      "art": "parcel",
      "why": "8 m, a flat wait, then 12 m more: 20 m in all.",
      "steps": [
        {
          "prompt": "The cart rolls 2 m each second for 4 seconds. Drag it to the distance.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 24,
            "tick": 1,
            "labelEvery": 4,
            "target": 8,
            "unit": "m"
          },
          "hints": [
            "How far does it go each second?",
            "For how many seconds?",
            "What is 2 four times?"
          ]
        },
        {
          "prompt": "It waits for 3 s, then rolls 4 m each second for 3 s. Drag it to the total.",
          "play": {
            "kind": "track",
            "obj": "cart",
            "from": 0,
            "to": 24,
            "tick": 1,
            "labelEvery": 4,
            "target": 20,
            "unit": "m",
            "start": 8,
            "flagAt": 8
          },
          "hints": [
            "Does the wait add any distance?",
            "How far is the second roll?",
            "Where was the cart before it rolled again?"
          ]
        },
        {
          "prompt": "Sort the three parts of its graph.",
          "play": {
            "kind": "sort",
            "bins": [
              {
                "id": "gentle",
                "label": "Gentle rise"
              },
              {
                "id": "flat",
                "label": "Flat"
              },
              {
                "id": "steep",
                "label": "Steep rise"
              }
            ],
            "items": [
              {
                "text": "2 m each second",
                "bin": "gentle"
              },
              {
                "text": "The 3 s wait",
                "bin": "flat"
              },
              {
                "text": "4 m each second",
                "bin": "steep"
              }
            ]
          },
          "hints": [
            "Which part adds no distance?",
            "Which part goes faster?",
            "Does faster make the line steeper or flatter?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Read time and total distance from a graph",
    "Identify steady movement and stops"
  ],
  "definitions": [
    {
      "term": "Axis",
      "meaning": "A numbered line used to read a graph."
    },
    {
      "term": "Point",
      "meaning": "A position on a graph giving a pair of values."
    },
    {
      "term": "Segment",
      "meaning": "One part of the plotted line."
    },
    {
      "term": "Stationary",
      "meaning": "Covering no distance as time passes."
    }
  ],
  "concept": [
    {
      "title": "Read across, then up",
      "scene": "dt-graph",
      "body": "Find the time along the horizontal axis. Go up to the line, then across to the distance axis to read the total distance.",
      "alt": "Imagine a finger tracking a timer along the bottom. A second finger marks the running distance total directly above it.",
      "tutorLine": "Read the labels before following the line.",
      "math": "At 2 s the cart has travelled 6 m."
    },
    {
      "title": "Look for changes",
      "scene": "journey-graph",
      "body": "A straight rising segment adds equal distances in equal times. A flat segment adds no distance. On the same axes a steeper rise means faster motion.",
      "alt": "Think of a distance counter on a wheel. When the wheel rests, the counter freezes while the clock keeps ticking. That makes a flat stretch on the graph.",
      "tutorLine": "Look for the moment the distance stops growing.",
      "math": "From 5 s to 7 s: 18 m → 18 m",
      "visual": "distance-graph"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Find the pause",
      "scene": "journey-graph",
      "steps": [
        "At 5 s the line reaches 18 m.",
        "At 7 s the distance is still 18 m.",
        "The cart was stationary along that flat stretch for 2 s."
      ],
      "tutorLine": "Use both ends of the flat stretch."
    },
    {
      "kind": "real-world",
      "title": "A parcel moves along a belt",
      "steps": [
        "A parcel covers 2 m in each second.",
        "Its total distance marks are 0, 2, 4 and 6 m.",
        "Plot these at equal time intervals and join them to show steady movement."
      ],
      "tutorLine": "Equal gains make a straight rise."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "graph-1",
      "hints": [
        "Which quantity do you control by watching a clock?",
        "Which quantity goes up the side: the one you measure, or the one you choose?",
        "Which axis label would read in seconds?"
      ],
      "nudges": {
        "1": "If distance went along the bottom, what would be left for the side axis?",
        "2": "Is speed plotted directly, or found from the slope?",
        "3": "Does this graph show braking force anywhere?"
      },
      "skillId": "distance-time-graphs",
      "q": "What goes on the horizontal axis of a distance–time graph?",
      "options": [
        "Time",
        "Distance",
        "Speed",
        "Braking force"
      ],
      "answer": 0,
      "why": "Time runs along the horizontal axis."
    },
    {
      "type": "mcq",
      "id": "graph-2",
      "hints": [
        "Along a horizontal segment, what happens to the distance reading?",
        "If the distance does not change as the clock runs, is the object moving?",
        "Which choice describes an object covering no new distance?"
      ],
      "nudges": {
        "0": "For steady movement, would the distance reading keep rising?",
        "1": "Moving backwards would make the distance shrink. Is the line going down?",
        "2": "Speeding up would make the line curve upwards. Is a horizontal line curved?"
      },
      "skillId": "distance-time-graphs",
      "q": "What does a horizontal segment show?",
      "options": [
        "Steady movement",
        "The object is moving backwards",
        "The object is speeding up",
        "The object is stationary"
      ],
      "answer": 3,
      "why": "No additional distance is covered as time passes."
    },
    {
      "type": "mcq",
      "id": "graph-3",
      "hints": [
        "What does each segment show about distance and time?",
        "In one second, which segment climbs more metres?",
        "Is a bigger climb each second faster or slower?"
      ],
      "nudges": {
        "0": "A flatter line gains fewer metres each second. Does that sound faster?",
        "1": "Does the length of a segment tell you how quickly the distance rises?",
        "3": "Does a high start mean faster, or that it started farther away?"
      },
      "skillId": "distance-time-graphs",
      "q": "Two straight segments are drawn on the same axes. Which represents a higher speed?",
      "options": [
        "The flatter segment",
        "The shorter segment",
        "The steeper segment",
        "The segment starting highest"
      ],
      "answer": 2,
      "why": "The steeper segment gains more distance per second."
    },
    {
      "type": "mcq",
      "id": "graph-4",
      "hints": [
        "Does the distance go up by the same amount each time?",
        "If the rise is the same every 2 s, does the slope change?",
        "Which choice shows a steady slope?"
      ],
      "nudges": {
        "1": "Does a flat line gain any distance?",
        "2": "A steepening curve means faster and faster. Is the rise getting bigger?",
        "3": "A vertical line means distance changing with no time passing. Is that possible?"
      },
      "skillId": "distance-time-graphs",
      "q": "Distance rises by 6 m every 2 s. What does the graph look like?",
      "options": [
        "A straight rising line",
        "A flat line",
        "A curve that keeps steepening",
        "A vertical line"
      ],
      "answer": 0,
      "why": "The increase in distance per second stays constant."
    },
    {
      "type": "mcq",
      "id": "graph-5",
      "hints": [
        "Which axis holds 5 s?",
        "From 5 s, which way do you go to reach the line?",
        "Once you reach the line, which axis do you read across to?"
      ],
      "nudges": {
        "0": "Is 5 s a distance? Which axis has the seconds?",
        "1": "Can an angle alone tell you how far?",
        "2": "Does the width of the graph depend on the journey?"
      },
      "skillId": "distance-time-graphs",
      "q": "Where can you read the distance travelled after 5 s?",
      "options": [
        "At 5 m on the distance axis",
        "From the angle alone",
        "From how wide the graph is",
        "On the distance axis at the point above 5 s"
      ],
      "answer": 3,
      "why": "Find 5 s on the time axis, trace to the graph and read the vertical value."
    },
    {
      "type": "mcq",
      "id": "graph-6",
      "hints": [
        "What does the rising part show the object doing?",
        "What does a flat part show?",
        "Which comes first in this graph: the rising part or the flat part?"
      ],
      "nudges": {
        "1": "Which part comes first on the graph: rising or flat?",
        "2": "Faster and faster would curve upwards. Does the line go flat instead?",
        "3": "To return to the start, what would the distance need to do?"
      },
      "skillId": "distance-time-graphs",
      "q": "On the same axes, a line starts rising and then becomes flat. What happened?",
      "options": [
        "The object moved and then stopped",
        "The object stopped and then moved",
        "The object moved faster and faster",
        "The object returned to its start"
      ],
      "answer": 0,
      "why": "The flat part means the object covered no additional distance."
    },
    {
      "type": "play",
      "id": "physics-graph-shapes-play-q",
      "hints": [
        "What does a gentle slope tell you about speed?",
        "What does a flat section mean?",
        "What does a steep slope mean, and where does it come on the graph?"
      ],
      "skillId": "distance-time-graphs",
      "q": "The graph rises gently, goes flat, then rises steeply. Put the journey in order.",
      "play": {
        "kind": "order",
        "slotLabels": [
          "First",
          "Then",
          "Last"
        ],
        "items": [
          "Rolls quickly",
          "Rolls slowly",
          "Waits at the gate"
        ],
        "answer": [
          "Rolls slowly",
          "Waits at the gate",
          "Rolls quickly"
        ]
      },
      "reveal": "Rolls slowly, waits, rolls quickly",
      "why": "Gentle slope is slow, flat is stopped, steep is fast."
    },
    {
      "type": "explain",
      "id": "physics-graph-shapes-explain",
      "hints": [
        "What is on the vertical axis of this graph?",
        "If the distance stays the same as the clock runs, what is the object doing?",
        "Is the graph a picture of the road, or of the journey over time?"
      ],
      "skillId": "distance-time-graphs",
      "q": "A learner calls a flat distance–time line a level road. What does the flat part actually tell you?",
      "model": "The graph shows total distance against time. The distance stays unchanged while time passes, so the object is stationary. The graph does not show the road’s shape.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Time runs horizontally.",
      "Total distance runs vertically.",
      "A rising straight segment shows steady motion; a flat segment shows a stop."
    ],
    "formula": "On the same axes, steeper rise → more distance per second"
  },
  "sandbox": null
};
