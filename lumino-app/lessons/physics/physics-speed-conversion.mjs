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
  "play": {
    "hints": [
      "How many metres are in 1 kilometre?",
      "How much does each piece add?",
      "How many hundreds make a thousand?"
    ],
    "kind": "collect",
    "prompt": "1 kilometre is 1000 metres. Drag 100 m pieces into the box until you have 1 km.",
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
    ],
    "tutorLine": "How many hundreds make a thousand?",
    "why": "Ten pieces of 100 m make 1000 m, which is 1 km.",
    "bridge": "Kilometres and metres are the same journey in different units."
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
