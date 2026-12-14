export default {
  "id": "physics-momentum-intro",
  "subject": "physics",
  "topicId": "momentum",
  "kind": "introduction",
  "level": "advanced",
  "title": "Introduction to Momentum",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Two loaded trolleys roll at the same speed. Which would need a larger push to stop in the same time?",
    "tutorLine": "Write the direction beside the value."
  },
  "play": {
    "hints": [
      "What is trolley A’s momentum?",
      "Both trolleys move at the same speed. What must match for the momentum to match?",
      "How much more mass does trolley B need?"
    ],
    "kind": "collect",
    "prompt": "Trolley A has 40 kg rolling at 2 m/s. Trolley B (10 kg, also at 2 m/s) needs the same momentum. Load it with parcels!",
    "container": "cart",
    "containerLabel": "Trolley B",
    "start": 10,
    "target": 40,
    "unit": "kg",
    "items": [
      {
        "obj": "parcel",
        "value": 10,
        "label": "10 kg",
        "count": 3
      },
      {
        "obj": "parcel",
        "value": 5,
        "label": "5 kg",
        "count": 2
      }
    ],
    "tutorLine": "Same speed, so match the mass.",
    "why": "40 kg × 2 m/s = 80 kg m/s for both trolleys.",
    "bridge": "Momentum is mass times velocity. Let’s see why direction matters too."
  },
  "goal": [
    "Calculate momentum with a direction",
    "Use a system total to analyse a collision"
  ],
  "definitions": [
    {
      "term": "Velocity",
      "meaning": "Speed in a stated direction."
    },
    {
      "term": "Momentum",
      "meaning": "Mass multiplied by velocity."
    },
    {
      "term": "Impulse",
      "meaning": "Change in momentum caused by a force acting over time."
    }
  ],
  "concept": [
    {
      "title": "Choose a positive direction",
      "scene": "collision",
      "body": "Momentum has direction. Add signed momenta before comparing totals.",
      "alt": "Two equal trolleys moving in opposite directions can have zero total momentum.",
      "tutorLine": "Count both trolleys before and after."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Count a trolley’s momentum",
      "steps": [
        "Take right as positive. A 2 kg trolley moves right at 3 m/s.",
        "Its momentum is +6 kg m/s."
      ],
      "tutorLine": "Write the direction beside the value."
    },
    {
      "kind": "real-world",
      "title": "Couple two trolleys",
      "scene": "collision",
      "steps": [
        "The moving trolley joins a stationary 1 kg trolley with negligible external impulse.",
        "The 3 kg pair shares +6 kg m/s and moves right at 2 m/s."
      ],
      "tutorLine": "Count both trolleys before and after."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "physics-momentum-intro-term",
      "hints": [
        "The description multiplies two quantities. What are they?",
        "Which choice depends on both how heavy and how fast something is?",
        "Which quantity is measured in kg m/s?"
      ],
      "nudges": {
        "0": "Impulse is a change in this quantity. Does the description talk about a change?",
        "2": "Force is measured in newtons. Is mass times velocity measured in newtons?",
        "3": "Velocity is one part of the product. What is it multiplied by?"
      },
      "skillId": "momentum",
      "q": "Which term fits this description? Mass multiplied by velocity.",
      "options": [
        "Impulse",
        "Momentum",
        "Force",
        "Velocity"
      ],
      "answer": 1,
      "why": "Momentum — Mass multiplied by velocity."
    },
    {
      "type": "mcq",
      "id": "physics-momentum-intro-apply",
      "hints": [
        "Which way is positive, and which way is the cart moving?",
        "What sign should the velocity have if the cart moves left?",
        "What do you get when you multiply 4 kg by that signed velocity?"
      ],
      "nudges": {
        "0": "The size is right. Which way is the cart moving, and is that the positive way?",
        "1": "You used the velocity only. What should the velocity be multiplied by?",
        "2": "Has the mass been included? And which way is the cart moving?"
      },
      "skillId": "momentum",
      "q": "A 4 kg cart moves left at 2 m/s. Right is positive. Its momentum is…",
      "options": [
        "+8 kg m/s",
        "−2 kg m/s",
        "+2 kg m/s",
        "−8 kg m/s"
      ],
      "answer": 3,
      "why": "Use a velocity of −2 m/s."
    },
    {
      "type": "mcq",
      "id": "physics-momentum-intro-check",
      "hints": [
        "What could push or pull on the whole group of objects from outside?",
        "If nothing outside acts on the group, can its total change?",
        "Which choice talks about pushes from outside the group?"
      ],
      "nudges": {
        "0": "Can two objects at the same speed still have different momentum?",
        "2": "Do objects that bounce apart still share their momentum?",
        "3": "Does the rule work for one object only, or for a whole group?"
      },
      "skillId": "momentum",
      "q": "When does total momentum stay constant?",
      "options": [
        "Whenever speeds match",
        "When net external impulse is zero",
        "Only if objects stick",
        "Only for one object"
      ],
      "answer": 1,
      "why": "Only a net external impulse changes the total."
    },
    {
      "type": "play",
      "id": "physics-momentum-intro-play-q",
      "hints": [
        "What two things do you multiply to find momentum?",
        "Which item is lightest and slowest?",
        "Work out mass × speed for each. Which is biggest?"
      ],
      "skillId": "momentum",
      "q": "Put these in order of momentum, smallest first.",
      "play": {
        "kind": "order",
        "items": [
          "Bike: 20 kg at 5 m/s",
          "Ball: 0.5 kg at 10 m/s",
          "Runner: 60 kg at 3 m/s",
          "Cart: 10 kg at 2 m/s"
        ],
        "answer": [
          "Ball: 0.5 kg at 10 m/s",
          "Cart: 10 kg at 2 m/s",
          "Bike: 20 kg at 5 m/s",
          "Runner: 60 kg at 3 m/s"
        ]
      },
      "reveal": "Ball, cart, bike, runner",
      "why": "Mass × speed: 5, 20, 100 and 180 kg m/s."
    },
    {
      "type": "explain",
      "id": "physics-momentum-intro-explain",
      "hints": [
        "Does momentum have a direction?",
        "What happens when you add a positive number to an equal negative number?",
        "What if the trolleys move in opposite directions with equal momentum?"
      ],
      "skillId": "momentum",
      "q": "How can total momentum be zero while both trolleys move?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Equal momenta in opposite directions cancel in the signed sum."
    }
  ],
  "summary": {
    "takeaways": [
      "Momentum has direction. Add signed momenta before comparing totals.",
      "Its momentum is +6 kg m/s.",
      "The 3 kg pair shares +6 kg m/s and moves right at 2 m/s."
    ],
    "formula": "Momentum = mass × velocity"
  },
  "sandbox": null
};
