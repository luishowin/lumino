export default {
  "id": "physics-speed-and-velocity-intro",
  "subject": "physics",
  "topicId": "speed-and-velocity",
  "kind": "introduction",
  "level": "beginner",
  "title": "Introduction to Motion",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A walker and a cyclist reach the bridge together. What would you measure to tell who travelled faster?",
    "tutorLine": "Read the result as metres per second."
  },
  "play": {
    "hints": [
      "How far does the bike go in one second?",
      "How many seconds is it riding for?",
      "Where is the bike after 1 second? And after 2?"
    ],
    "kind": "track",
    "prompt": "The cyclist rides at 4 m/s. Drag the bike to where it will be after 3 seconds.",
    "info": "4 metres every second · 3 seconds",
    "obj": "bike",
    "from": 0,
    "to": 20,
    "tick": 2,
    "target": 12,
    "unit": "m",
    "tutorLine": "Count 4 metres for each second.",
    "why": "4 m each second for 3 seconds is 12 m.",
    "bridge": "Distance and time together tell you speed. Let’s see how."
  },
  "goal": [
    "Describe motion with distance, time and speed",
    "Read a journey graph and compare braking tests"
  ],
  "definitions": [
    {
      "term": "Distance",
      "meaning": "The length of the path travelled."
    },
    {
      "term": "Speed",
      "meaning": "Distance travelled per unit of time."
    },
    {
      "term": "Braking distance",
      "meaning": "Distance travelled between applying the brakes and stopping."
    }
  ],
  "concept": [
    {
      "title": "Measure a journey",
      "scene": "journey-stops",
      "body": "Average speed spreads the whole distance over the whole journey time, including stops.",
      "alt": "Imagine travelling at one steady speed and arriving at the same time.",
      "tutorLine": "What would the graph show at a traffic light?"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Cross the bridge",
      "scene": "bridge-cart",
      "steps": [
        "A walker covers 12 m in 6 s.",
        "12 ÷ 6 gives an average speed of 2 m/s."
      ],
      "tutorLine": "Read the result as metres per second."
    },
    {
      "kind": "real-world",
      "title": "Watch a delivery rider",
      "steps": [
        "A tracker records total distance every minute.",
        "A flat section on its distance–time graph means the total has stopped growing."
      ],
      "tutorLine": "What would the graph show at a traffic light?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "physics-speed-and-velocity-intro-term",
      "hints": [
        "The description says “per unit of time”. What does “per” tell you?",
        "Which choices are just a length, and which say how fast something goes?",
        "Which choice would you measure in metres per second?"
      ],
      "nudges": {
        "0": "Acceleration is about a change. Does the description mention anything changing?",
        "1": "Is a distance on its own measured per unit of time, or just in metres?",
        "2": "Braking distance is a length on the track. Does the description mention braking?"
      },
      "skillId": "speed-and-velocity",
      "q": "Which term fits this description? Distance travelled per unit of time.",
      "options": [
        "Acceleration",
        "Distance",
        "Braking distance",
        "Speed"
      ],
      "answer": 3,
      "why": "Speed — Distance travelled per unit of time."
    },
    {
      "type": "mcq",
      "id": "physics-speed-and-velocity-intro-apply",
      "hints": [
        "Which two numbers does the question give you, and what are their units?",
        "A speed is the distance for each second. Do you share the distance out, or multiply it?",
        "If 15 m is shared equally over 5 seconds, how much is each second?"
      ],
      "nudges": {
        "0": "You multiplied 15 by 5. Can a cart go 75 m every second if it only went 15 m in total?",
        "1": "You took 5 from 15. Do metres minus seconds make a speed?",
        "2": "You added 15 and 5. Can the cart go farther in one second than in the whole run?"
      },
      "skillId": "speed-and-velocity",
      "q": "A cart covers 15 m in 5 s. Its average speed is…",
      "options": [
        "75 m/s",
        "10 m/s",
        "20 m/s",
        "3 m/s"
      ],
      "answer": 3,
      "why": "Divide 15 metres by 5 seconds."
    },
    {
      "type": "mcq",
      "id": "physics-speed-and-velocity-intro-check",
      "hints": [
        "What is the one thing you want to test the effect of?",
        "If two things change at once, can you tell which one caused the result?",
        "Which choice keeps everything the same except the tyres?"
      ],
      "nudges": {
        "1": "Does this choice say anything about the tyres? What is changing instead?",
        "2": "If the carts and the speeds both differ, which one caused the difference?",
        "3": "Tracks and tyres both change here. Which one made the cart stop sooner?"
      },
      "skillId": "speed-and-velocity",
      "q": "Which comparison best isolates the effect of tyres on braking distance?",
      "options": [
        "Same cart, track and braking speed",
        "Same time, different slopes",
        "Different carts and speeds",
        "Different tracks and tyres"
      ],
      "answer": 0,
      "why": "Hold the other conditions steady and change the tyres."
    },
    {
      "type": "play",
      "id": "physics-speed-and-velocity-intro-play-q",
      "hints": [
        "What unit does each reading end with?",
        "Which units are lengths, and which are times?",
        "If a unit has a slash, like m/s, what two things is it joining?"
      ],
      "skillId": "speed-and-velocity",
      "q": "Sort each reading: is it a distance, a time or a speed?",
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
            "text": "120 m",
            "bin": "distance"
          },
          {
            "text": "40 s",
            "bin": "time"
          },
          {
            "text": "6 m/s",
            "bin": "speed"
          },
          {
            "text": "2.5 km",
            "bin": "distance"
          },
          {
            "text": "3 h",
            "bin": "time"
          },
          {
            "text": "50 km/h",
            "bin": "speed"
          }
        ]
      },
      "reveal": "Distance: 120 m, 2.5 km. Time: 40 s, 3 h. Speed: 6 m/s, 50 km/h",
      "why": "A speed unit pairs a distance with a time, like metres per second."
    },
    {
      "type": "explain",
      "id": "physics-speed-and-velocity-intro-explain",
      "hints": [
        "Does the clock stop when the cart stops?",
        "Is a stop part of the whole journey time?",
        "What happens to the average if you leave the stop out?"
      ],
      "skillId": "speed-and-velocity",
      "q": "Why time a stop during a journey?",
      "input": [
        "type",
        "speech"
      ],
      "model": "A stop adds to total elapsed time even though the distance stays the same."
    }
  ],
  "summary": {
    "takeaways": [
      "Average speed spreads the whole distance over the whole journey time, including stops.",
      "12 ÷ 6 gives an average speed of 2 m/s.",
      "A flat section on its distance–time graph means the total has stopped growing."
    ],
    "formula": "Average speed = total distance ÷ total time"
  },
  "sandbox": null
};
