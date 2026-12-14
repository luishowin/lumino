export default {
  "id": "physics-graph-gradient",
  "subject": "physics",
  "level": "beginner",
  "title": "Calculate speed from a graph",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "You join a cart journey after it starts. Can you find its speed from just two points on one straight part of its graph?",
    "tutorLine": "Use the readings from your own interval."
  },
  "play": {
    "hints": [
      "How far does the runner go in 4 seconds?",
      "Is the runner going at a steady speed?",
      "If you share 12 m equally between 4 seconds, how much is each?"
    ],
    "kind": "track",
    "prompt": "On the graph, the runner’s line rises 12 m in 4 s. Drag the runner to how far it goes in 1 second.",
    "obj": "runner",
    "from": 0,
    "to": 10,
    "tick": 1,
    "target": 3,
    "unit": "m",
    "info": "Rise 12 m · run 4 s",
    "tutorLine": "Share the rise between the seconds.",
    "why": "12 m ÷ 4 s = 3 m each second, so 3 m/s.",
    "bridge": "Rise divided by run is the speed. Let’s practise."
  },
  "goal": [
    "Calculate changes in distance and time",
    "Use the gradient of a straight segment to find speed"
  ],
  "definitions": [
    {
      "term": "Coordinate pair",
      "meaning": "Two values locating a point, here time and distance."
    },
    {
      "term": "Interval",
      "meaning": "The stretch between two times."
    },
    {
      "term": "Gradient",
      "meaning": "Vertical change divided by horizontal change."
    },
    {
      "term": "Segment",
      "meaning": "One stretch of the graph line."
    }
  ],
  "concept": [
    {
      "title": "Subtract the starting readings",
      "scene": "dt-graph",
      "body": "Read both endpoints on one straight segment. Subtract the earlier distance from the later one. Do the same for time.",
      "alt": "Picture a fare counter already showing 6 when you board. Only the extra amount belongs to your ride. A running distance counter works the same way.",
      "tutorLine": "Use the readings from your own interval.",
      "math": "18 m − 6 m = 12 m; 5 s − 2 s = 3 s"
    },
    {
      "title": "Divide rise by run",
      "body": "On a distance–time graph the gradient gives speed. A flat part has zero rise, so its speed is zero.",
      "alt": "Draw a step beneath the sloping segment. Its horizontal edge is the time spent. Its vertical edge is the distance gained in that time.",
      "tutorLine": "Read the two edges of the step.",
      "math": "12 m ÷ 3 s = 4 m/s",
      "visual": "distance-graph"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Measure the middle segment",
      "scene": "dt-graph",
      "steps": [
        "Choose (2 s, 6 m) and (5 s, 18 m).",
        "Distance rises by 12 m in 3 s.",
        "The cart travels at 4 m/s along this straight segment."
      ],
      "tutorLine": "Write the units before dividing."
    },
    {
      "kind": "real-world",
      "title": "A runner passes two markers",
      "steps": [
        "The distance graph reads 20 m at 4 s and 32 m at 7 s.",
        "During that interval the runner covers 12 m.",
        "The average for those 3 s is 4 m/s."
      ],
      "tutorLine": "The earlier metres belong to an earlier interval."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "graph-7",
      "hints": [
        "How much did the distance change on this segment?",
        "How long did that change take?",
        "How many metres is that for each second?"
      ],
      "nudges": {
        "0": "24 m is where the line ends. Did the cart travel all 24 m in these 4 s?",
        "1": "16 m is the change in distance. Over how many seconds did it happen?",
        "3": "How did you get 8? Which two readings should you subtract first?"
      },
      "skillId": "distance-time-graphs",
      "q": "A distance–time graph rises from 8 m to 24 m in 4 s. What speed does this straight segment show?",
      "options": [
        "24 m/s",
        "16 m/s",
        "4 m/s",
        "8 m/s"
      ],
      "answer": 2,
      "why": "Use the change in distance, 24 − 8 = 16 m, divided by 4 s."
    },
    {
      "type": "mcq",
      "id": "graph-8",
      "hints": [
        "Where does the segment start and end on the distance axis?",
        "How many metres does the distance rise on this segment?",
        "How do you share that rise over 3 seconds?"
      ],
      "nudges": {
        "0": "21 m is a reading, not a rise. How far did the cart go in these 3 s?",
        "1": "15 m is the rise. What do you still need to divide it by?",
        "2": "You divided 21 by 3. Did the cart start this segment at 0 m?"
      },
      "skillId": "distance-time-graphs",
      "q": "A distance–time graph rises from 6 m to 21 m in 3 s. What speed does this straight segment show?",
      "options": [
        "21 m/s",
        "15 m/s",
        "7 m/s",
        "5 m/s"
      ],
      "answer": 3,
      "why": "Use the change in distance, 21 − 6 = 15 m, divided by 3 s."
    },
    {
      "type": "mcq",
      "id": "graph-9",
      "hints": [
        "What is the distance at 2 s, and at 7 s?",
        "How far did the object move between those times?",
        "If no distance is added, how many metres is that each second?"
      ],
      "nudges": {
        "0": "Where did 2 come from? Is it a distance or a time?",
        "1": "You divided 14 by 5. Did the object move 14 m in that interval?",
        "3": "Is 7 a distance or a time on this graph?"
      },
      "skillId": "distance-time-graphs",
      "q": "The line is at 14 m at both 2 s and 7 s. What speed does that interval show?",
      "options": [
        "2 m/s",
        "2.8 m/s",
        "0 m/s",
        "7 m/s"
      ],
      "answer": 2,
      "why": "The change in distance is zero."
    },
    {
      "type": "mcq",
      "id": "graph-10",
      "hints": [
        "What are the start and end readings on the distance axis?",
        "How much does the distance rise?",
        "How many metres is that for each of the 6 seconds?"
      ],
      "nudges": {
        "0": "Did the cart travel 22 m in these 6 seconds, or end at 22 m?",
        "1": "12 m is the rise. What do you divide it by?",
        "3": "How did you get 6? Is that the time or the distance?"
      },
      "skillId": "distance-time-graphs",
      "q": "A distance–time graph rises from 10 m to 22 m in 6 s. What speed does this straight segment show?",
      "options": [
        "22 m/s",
        "12 m/s",
        "2 m/s",
        "6 m/s"
      ],
      "answer": 2,
      "why": "Use the change in distance, 22 − 10 = 12 m, divided by 6 s."
    },
    {
      "type": "mcq",
      "id": "graph-11",
      "hints": [
        "Speed is the change in distance divided by what?",
        "What is the change in distance on this segment?",
        "What is the change in time on this segment?"
      ],
      "nudges": {
        "0": "The bottom is a change, but is 33 the change in distance?",
        "1": "Did the segment start at 0 s and 0 m?",
        "2": "Is speed seconds divided by metres, or the other way round?"
      },
      "skillId": "distance-time-graphs",
      "q": "From 3 s to 7 s the distance rises from 9 m to 33 m. Which calculation finds speed?",
      "options": [
        "33 ÷ (7 − 3)",
        "33 ÷ 7",
        "7 ÷ (33 − 9)",
        "(33 − 9) ÷ (7 − 3)"
      ],
      "answer": 3,
      "why": "Use the changes over that segment: 24 m in 4 s."
    },
    {
      "type": "mcq",
      "id": "graph-12",
      "hints": [
        "Which readings mark the start and end of the segment?",
        "How many metres does the line rise?",
        "Shared over 3 seconds, how many metres is each second?"
      ],
      "nudges": {
        "0": "Is 39 m the rise, or the end reading?",
        "1": "24 m is the rise. What do you still need to do with the 3 s?",
        "3": "You divided 39 by 3. Did the cart start this segment at 0 m?"
      },
      "skillId": "distance-time-graphs",
      "q": "A distance–time graph rises from 15 m to 39 m in 3 s. What speed does this straight segment show?",
      "options": [
        "39 m/s",
        "24 m/s",
        "8 m/s",
        "13 m/s"
      ],
      "answer": 2,
      "why": "Use the change in distance, 39 − 15 = 24 m, divided by 3 s."
    },
    {
      "type": "play",
      "id": "physics-graph-gradient-play-q",
      "hints": [
        "How far does the cart go in one second?",
        "How many seconds does it run for?",
        "How many 2 m blocks do you need, one for each second?"
      ],
      "skillId": "distance-time-graphs",
      "q": "A cart runs at 2 m/s for 5 s. Stack one 2 m block for each second to build the rise.",
      "play": {
        "kind": "collect",
        "container": "box",
        "containerLabel": "Rise",
        "unit": "m",
        "target": 10,
        "items": [
          {
            "obj": "ruler",
            "value": 2,
            "label": "2 m",
            "count": 7
          }
        ]
      },
      "reveal": "5 blocks: 10 m",
      "why": "2 m each second for 5 s is a rise of 10 m."
    },
    {
      "type": "explain",
      "id": "physics-graph-gradient-explain",
      "hints": [
        "Does every segment start at 0 m and 0 s?",
        "What changes over just one segment?",
        "What would you subtract before dividing?"
      ],
      "skillId": "distance-time-graphs",
      "q": "A learner divides the final distance by the final time for every segment. When can that give the wrong result?",
      "model": "If the segment starts after the journey has begun, the final readings include earlier movement. Subtract both starting readings before dividing.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Choose two points on the same segment.",
      "Calculate both changes.",
      "Distance change divided by time change gives the segment’s average speed."
    ],
    "formula": "Speed = (end distance − start distance) ÷ (end time − start time)"
  },
  "sandbox": null
};
