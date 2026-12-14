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
  "play": {
    "hints": [
      "Where does the cart start braking?",
      "How far does it slide after that?",
      "What is 4 m plus the braking distance?"
    ],
    "kind": "track",
    "prompt": "The cart starts braking at the 4 m line. Grippy tyres stop it 5 m later. Roll it to where it stops.",
    "obj": "cart",
    "from": 0,
    "to": 12,
    "tick": 1,
    "labelEvery": 2,
    "start": 4,
    "flagAt": 4,
    "target": 9,
    "unit": "m",
    "info": "Brake line at 4 m · braking distance 5 m",
    "tutorLine": "Start counting at the brake line.",
    "why": "4 m + 5 m of braking: it stops at 9 m.",
    "bridge": "Braking distance starts at the brake line. Let’s compare grip."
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
