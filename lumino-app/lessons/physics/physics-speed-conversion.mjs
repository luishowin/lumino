export default {
  "id": "physics-speed-conversion",
  "subject": "physics",
  "level": "beginner",
  "title": "Convert m/s and km/h",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "A display reads 18 km/h. A second display on the same moving cart reads 5 m/s. Could both be right?",
    "tutorLine": "Build the factor from metres and seconds."
  },
  "book": {
    "word": "CHANGE",
    "scene": "market",
    "pages": [
      {
        "id": "phy-sc-km",
        "title": "Make a kilometre",
        "art": "ruler",
        "prompt": "1 kilometre is 1000 metres. Drag 100 m pieces into the box until you have 1 km.",
        "play": {
          "kind": "collect",
          "container": "box",
          "containerLabel": "Distance",
          "unit": "m",
          "target": 1000,
          "items": [
            {
              "obj": "ruler",
              "value": 100,
              "label": "100 m",
              "count": 12
            }
          ]
        },
        "hints": [
          "How many metres are in 1 kilometre?",
          "How much does each piece add?",
          "How many hundreds make a thousand?"
        ],
        "why": "Ten pieces of 100 m make 1000 m, which is 1 km."
      },
      {
        "id": "phy-sc-machine",
        "title": "Speed machine",
        "art": "machine",
        "prompt": "Pick two parts that turn 5 m/s into 18 km/h.",
        "play": {
          "kind": "machine",
          "from": 5,
          "to": 18,
          "slots": 2,
          "cards": [
            "×18",
            "÷5",
            "×10",
            "÷2",
            "×2"
          ]
        },
        "hints": [
          "What number do you multiply m/s by to get km/h?",
          "Can 3.6 be made from a whole number and a share?",
          "What is 18 shared by 5?"
        ],
        "why": "× 3.6 is the same as × 18 then ÷ 5."
      },
      {
        "id": "phy-sc-pairs",
        "title": "Same speed, new units",
        "art": "car",
        "prompt": "Join each speed in m/s to the same speed in km/h.",
        "play": {
          "kind": "match",
          "mode": "lines",
          "pairs": [
            [
              "1 m/s",
              "3.6 km/h"
            ],
            [
              "5 m/s",
              "18 km/h"
            ],
            [
              "10 m/s",
              "36 km/h"
            ],
            [
              "20 m/s",
              "72 km/h"
            ]
          ]
        },
        "hints": [
          "How many km/h is 1 m/s?",
          "If 1 m/s is 3.6 km/h, what is 10 m/s?",
          "What is 36 doubled?"
        ],
        "why": "m/s × 3.6 = km/h."
      },
      {
        "id": "phy-sc-order",
        "title": "Same units first",
        "art": "bus",
        "prompt": "Put these speeds in order, slowest first.",
        "play": {
          "kind": "order",
          "items": [
            {
              "obj": "bike",
              "text": "6 m/s"
            },
            {
              "obj": "runner",
              "text": "10 km/h"
            },
            {
              "obj": "cart",
              "text": "4 m/s"
            },
            {
              "obj": "bus",
              "text": "20 km/h"
            }
          ],
          "answer": [
            "10 km/h",
            "4 m/s",
            "20 km/h",
            "6 m/s"
          ]
        },
        "hints": [
          "Are all the speeds in the same units?",
          "What is 4 m/s in km/h?",
          "Is 20 km/h faster than 6 m/s, which is 21.6 km/h?"
        ],
        "why": "In km/h they are 10, 14.4, 20 and 21.6."
      },
      {
        "id": "phy-sc-hour",
        "title": "Fill the hour",
        "art": "clock",
        "prompt": "Build one hour out of 600-second blocks.",
        "play": {
          "kind": "collect",
          "target": 3600,
          "unit": "s",
          "items": [
            {
              "obj": "clock",
              "value": 600,
              "label": "600 s",
              "count": 8
            }
          ]
        },
        "hints": [
          "How many seconds are there in a minute?",
          "How many minutes are in an hour?",
          "How many 10-minute blocks fill an hour?"
        ],
        "why": "60 × 60 = 3600 seconds in an hour."
      },
      {
        "id": "phy-sc-camera",
        "title": "Faulty display",
        "art": "magnifier",
        "prompt": "Two displays converted the speed wrongly. Find them.",
        "play": {
          "kind": "spot",
          "nope": "That one is right. Multiply m/s by 3.6.",
          "items": [
            {
              "show": {
                "obj": "car",
                "text": "2 m/s"
              },
              "says": "7.2 km/h"
            },
            {
              "show": {
                "obj": "bus",
                "text": "10 m/s"
              },
              "says": "3.6 km/h",
              "fix": "36 km/h"
            },
            {
              "show": {
                "obj": "bike",
                "text": "15 m/s"
              },
              "says": "54 km/h"
            },
            {
              "show": {
                "obj": "car",
                "text": "20 m/s"
              },
              "says": "2 km/h",
              "fix": "72 km/h"
            },
            {
              "show": {
                "obj": "runner",
                "text": "3 m/s"
              },
              "says": "10.8 km/h"
            }
          ]
        },
        "hints": [
          "What do you multiply m/s by to get km/h?",
          "Should the number in km/h be bigger or smaller?",
          "What is 10 × 3.6?"
        ],
        "why": "A km/h number is always 3.6 times the m/s number."
      }
    ],
    "final": {
      "title": "Speed camera",
      "art": "car",
      "why": "15 m/s is 54 km/h: over the 50 km/h limit.",
      "steps": [
        {
          "prompt": "The camera reads 15 m/s. Pick two parts that turn it into km/h.",
          "play": {
            "kind": "machine",
            "from": 15,
            "to": 54,
            "slots": 2,
            "cards": [
              "×18",
              "÷5",
              "×2",
              "÷3"
            ]
          },
          "hints": [
            "What number turns m/s into km/h?",
            "How can you make × 3.6 from two parts?",
            "Which part shares by 5?"
          ]
        },
        {
          "prompt": "The limit is 50 km/h. Sort the speeds.",
          "play": {
            "kind": "sort",
            "bins": [
              {
                "id": "under",
                "label": "Under 50 km/h"
              },
              {
                "id": "over",
                "label": "Over 50 km/h"
              }
            ],
            "items": [
              {
                "text": "10 m/s",
                "bin": "under"
              },
              {
                "text": "15 m/s",
                "bin": "over"
              },
              {
                "text": "12 m/s",
                "bin": "under"
              },
              {
                "text": "20 m/s",
                "bin": "over"
              },
              {
                "text": "40 km/h",
                "bin": "under"
              },
              {
                "text": "60 km/h",
                "bin": "over"
              }
            ]
          },
          "hints": [
            "Which speeds are already in km/h?",
            "What is each m/s speed times 3.6?",
            "Is 12 × 3.6 more or less than 50?"
          ]
        }
      ]
    }
  },
  "goal": [
    "Convert m/s to km/h and back",
    "Compare speeds given in different units"
  ],
  "definitions": [
    {
      "term": "Metre",
      "meaning": "A unit of distance, written m."
    },
    {
      "term": "Kilometre",
      "meaning": "A distance of 1,000 metres, written km."
    },
    {
      "term": "Hour",
      "meaning": "60 minutes or 3,600 seconds."
    },
    {
      "term": "Conversion",
      "meaning": "Writing the same quantity in different units."
    }
  ],
  "concept": [
    {
      "title": "Follow one hour",
      "scene": "units-dial",
      "body": "At 1 m/s you go 3,600 m in an hour. That is 3.6 km, so 1 m/s equals 3.6 km/h.",
      "alt": "Imagine a metre-long tile for every second. A full hour lays 3,600 tiles, enough to make three whole kilometres and a further 600 metres.",
      "tutorLine": "Build the factor from metres and seconds.",
      "math": "5 m/s × 3.6 = 18 km/h"
    },
    {
      "title": "Reverse the change",
      "body": "To express km/h in m/s, undo the multiplication by dividing by 3.6.",
      "alt": "Picture a switch on a speed display. Flick it twice and you should see the starting number again. Multiplying then dividing by the same factor brings it back.",
      "tutorLine": "Check by converting back.",
      "math": "18 km/h ÷ 3.6 = 5 m/s"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Convert a steady 8 m/s",
      "steps": [
        "In an hour the cart covers 8 × 3,600 = 28,800 m.",
        "Divide by 1,000 to get 28.8 km.",
        "Its steady speed is 28.8 km/h."
      ],
      "tutorLine": "The cart keeps moving at the same pace."
    },
    {
      "kind": "real-world",
      "title": "Compare two display readings",
      "steps": [
        "A cyclist sees 36 km/h. A runner records 8 m/s.",
        "Convert 36 ÷ 3.6 = 10 m/s.",
        "The cyclist is faster because 10 m/s exceeds 8 m/s."
      ],
      "tutorLine": "Use one set of units for both people."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "unit-7",
      "hints": [
        "How many minutes are in one hour?",
        "How many seconds are in one minute?",
        "What do you get if you multiply those two numbers?"
      ],
      "nudges": {
        "0": "Did you multiply 60 by 6, or by 60?",
        "1": "Is an hour 1,000 seconds, or is that a number from metres and kilometres?",
        "3": "60 is the seconds in one minute. How many minutes are in an hour?"
      },
      "skillId": "speed-units",
      "q": "How many seconds are in one hour?",
      "options": [
        "360",
        "1,000",
        "3,600",
        "60"
      ],
      "answer": 2,
      "why": "Multiply 60 minutes by 60 seconds per minute."
    },
    {
      "type": "mcq",
      "id": "unit-8",
      "hints": [
        "What is 1 m/s in km/h?",
        "For the same speed, is the km/h number bigger or smaller than the m/s number?",
        "What is 10 lots of 3.6?"
      ],
      "nudges": {
        "0": "Did you divide instead of multiply? Should the km/h number be bigger or smaller?",
        "1": "That is the value for 1 m/s. How many times faster is 10 m/s?",
        "2": "Is 1 m/s equal to 10 km/h? What is the real conversion number?"
      },
      "skillId": "speed-units",
      "q": "Convert 10 m/s to km/h.",
      "options": [
        "0.36 km/h",
        "3.6 km/h",
        "100 km/h",
        "36 km/h"
      ],
      "answer": 3,
      "why": "Multiply 10 by 3.6."
    },
    {
      "type": "mcq",
      "id": "unit-9",
      "hints": [
        "Will the m/s number be bigger or smaller than the km/h number?",
        "What do you divide by to go from km/h to m/s?",
        "Can you try 72 ÷ 36 first, then think about the 3.6?"
      ],
      "nudges": {
        "0": "Did you multiply by 0.36? What single step goes from km/h to m/s?",
        "2": "Did the number change at all? Are km/h and m/s the same size unit?",
        "3": "Should the m/s number be bigger or smaller than 72?"
      },
      "skillId": "speed-units",
      "q": "Convert 72 km/h to m/s.",
      "options": [
        "25.9 m/s",
        "20 m/s",
        "72 m/s",
        "200 m/s"
      ],
      "answer": 1,
      "why": "Divide 72 by 3.6."
    },
    {
      "type": "mcq",
      "id": "unit-10",
      "hints": [
        "Can you compare two speeds in different units?",
        "Which speed would you convert so both use m/s?",
        "If you divide the km/h number by 3.6, what do you get?"
      ],
      "nudges": {
        "0": "Did you compare 8 with 36 in different units? What is the km/h speed in m/s?",
        "1": "If they were equal, what would 8 m/s be in km/h?",
        "3": "Can you convert one unit into the other first?"
      },
      "skillId": "speed-units",
      "q": "Which is faster, 36 km/h or 8 m/s?",
      "options": [
        "8 m/s",
        "They are equal",
        "36 km/h",
        "The units cannot be compared"
      ],
      "answer": 2,
      "why": "36 km/h is 10 m/s, which is faster than 8 m/s."
    },
    {
      "type": "mcq",
      "id": "unit-11",
      "hints": [
        "Should the km/h number be bigger or smaller than 2?",
        "What is 1 m/s in km/h?",
        "What is double 3.6?"
      ],
      "nudges": {
        "0": "Did you divide? Should a km/h value be smaller than its m/s value?",
        "1": "Did the number change at all when you changed the unit?",
        "2": "Did you add 3.6 to 2? Should you add or multiply?"
      },
      "skillId": "speed-units",
      "q": "A cart moves at 2 m/s. What is that in km/h?",
      "options": [
        "0.72 km/h",
        "2 km/h",
        "5.6 km/h",
        "7.2 km/h"
      ],
      "answer": 3,
      "why": "Multiply 2 by 3.6."
    },
    {
      "type": "mcq",
      "id": "unit-12",
      "hints": [
        "What do you do to go from m/s to km/h?",
        "How do you undo a multiplication?",
        "For the same speed, is the km/h number bigger or smaller than the m/s number?"
      ],
      "nudges": {
        "0": "Multiplying by 3.6 goes from m/s to km/h. Which way does this question go?",
        "2": "Is changing units about adding and taking away, or multiplying and dividing?",
        "3": "Where does 60 come from? Does it turn kilometres into metres?"
      },
      "skillId": "speed-units",
      "q": "What operation converts km/h to m/s?",
      "options": [
        "Multiply by 3.6",
        "Divide by 3.6",
        "Subtract 3.6",
        "Divide by 60"
      ],
      "answer": 1,
      "why": "Dividing by 3.6 reverses the conversion from m/s to km/h."
    },
    {
      "type": "play",
      "id": "physics-speed-conversion-play-q",
      "hints": [
        "How many seconds are in one hour?",
        "How many metres does the cart go in all those seconds?",
        "How many metres are in a kilometre?"
      ],
      "skillId": "speed-units",
      "q": "A cart rolls at 5 m/s for one hour. Drag it to how many kilometres it travels.",
      "play": {
        "kind": "track",
        "obj": "cart",
        "from": 0,
        "to": 30,
        "tick": 2,
        "labelEvery": 2,
        "target": 18,
        "unit": "km",
        "info": "1 hour = 3600 seconds"
      },
      "reveal": "18 km",
      "why": "5 m × 3600 s = 18 000 m, which is 18 km. So 5 m/s = 18 km/h."
    },
    {
      "type": "explain",
      "id": "physics-speed-conversion-explain",
      "hints": [
        "Is a kilometre per hour the same size as a metre per second?",
        "How many km/h is 1 m/s?",
        "If you only change the label, has the number been converted?"
      ],
      "skillId": "speed-units",
      "q": "A learner changes 10 m/s to 10 km/h by replacing the label. Explain the mistake.",
      "model": "The distance and time units both change. Ten metres each second adds up to 36 kilometres in an hour, so the new number is 36.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "A kilometre contains 1,000 m.",
      "An hour contains 3,600 s.",
      "Convert both readings to the same unit before comparing."
    ],
    "formula": "m/s → × 3.6 → km/h; km/h → ÷ 3.6 → m/s"
  },
  "sandbox": null
};
