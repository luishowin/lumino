export default {
  "id": "physics-conservation-of-energy-intro",
  "subject": "physics",
  "topicId": "conservation-of-energy",
  "kind": "introduction",
  "level": "intermediate",
  "title": "Introduction to Conservation of energy",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A freewheeling bicycle slows to a stop. Where did its energy go?",
    "tutorLine": "Track the full 60 J."
  },
  "play": {
    "hints": [
      "What is happening in each moment: moving, lifting, warming or stretching?",
      "Which store grows when something speeds up?",
      "Which store grows when something rises higher?"
    ],
    "kind": "sort",
    "prompt": "Sort each moment into the energy store that is filling up most.",
    "bins": [
      {
        "id": "kinetic",
        "label": "Kinetic (moving)",
        "obj": "bike"
      },
      {
        "id": "gravity",
        "label": "Gravity (raised up)",
        "obj": "ball"
      },
      {
        "id": "thermal",
        "label": "Thermal (warmer)",
        "obj": "flame"
      }
    ],
    "items": [
      {
        "text": "Bike speeding along a flat road",
        "obj": "bike",
        "bin": "kinetic"
      },
      {
        "text": "Ball lifted above your head",
        "obj": "ball",
        "bin": "gravity"
      },
      {
        "text": "Brake pads getting hot",
        "obj": "bike",
        "bin": "thermal"
      },
      {
        "text": "Rolling football",
        "obj": "ball",
        "bin": "kinetic"
      },
      {
        "text": "Bike pushed to the top of a hill",
        "obj": "bike",
        "bin": "gravity"
      },
      {
        "text": "Tyres warming on a long ride",
        "obj": "tyre",
        "bin": "thermal"
      }
    ],
    "tutorLine": "Moving, raised up, or warming?",
    "why": "Energy moves between stores; it is never used up.",
    "bridge": "Now let’s keep an energy account."
  },
  "goal": [
    "Identify energy stores before and after a change",
    "Account for energy transferred to the surroundings"
  ],
  "definitions": [
    {
      "term": "Kinetic energy",
      "meaning": "Energy stored by a moving object."
    },
    {
      "term": "Thermal energy",
      "meaning": "Energy associated with the disordered motion and interactions of particles."
    },
    {
      "term": "System",
      "meaning": "The objects chosen for an energy account."
    }
  ],
  "concept": [
    {
      "title": "Keep an energy account",
      "scene": "energy-ramp",
      "body": "Energy is conserved when every transfer into and out of the system is included.",
      "alt": "Draw a boundary and label energy stores on either side of it.",
      "tutorLine": "Include the air and the bicycle."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Balance the numbers",
      "scene": "energy-ramp",
      "steps": [
        "A falling object loses 60 J from its gravitational store and gains 50 J in kinetic energy.",
        "The remaining 10 J has been transferred elsewhere, for example by air resistance."
      ],
      "tutorLine": "Track the full 60 J."
    },
    {
      "kind": "real-world",
      "title": "Feel the brakes warm",
      "steps": [
        "Brake pads rub against a moving wheel.",
        "Energy from the moving bicycle increases thermal energy in the brakes and surroundings."
      ],
      "tutorLine": "Include the air and the bicycle."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "physics-conservation-of-energy-intro-term",
      "hints": [
        "The description mentions particles moving in a disordered way. What do you notice when particles jiggle faster?",
        "Which store gets bigger when something warms up?",
        "Which choice has a name linked to heat?"
      ],
      "nudges": {
        "0": "Kinetic energy is about a whole object moving. Is the description about the whole object, or its tiny particles?",
        "1": "A system is the set of objects you study. Is that a kind of energy?",
        "3": "Gravitational potential energy depends on height. Does the description mention height?"
      },
      "skillId": "conservation-of-energy",
      "q": "Which term fits this description? Energy associated with the disordered motion and interactions of particles.",
      "options": [
        "Kinetic energy",
        "System",
        "Thermal energy",
        "Gravitational potential energy"
      ],
      "answer": 2,
      "why": "Thermal energy — Energy associated with the disordered motion and interactions of particles."
    },
    {
      "type": "mcq",
      "id": "physics-conservation-of-energy-intro-apply",
      "visual": {"kind":"scene","name":"energy-ramp","at":0.6,"still":true},
      "hints": [
        "How much energy goes into the motor?",
        "How much of it ends up lifting the weight?",
        "If 70 J of the 100 J is accounted for, how much is still missing?"
      ],
      "nudges": {
        "0": "You added the two numbers. Can more energy come out than went in?",
        "1": "70 J went into lifting. Is that the part left over, or the part already counted?",
        "3": "Did all 100 J go into lifting the weight?"
      },
      "skillId": "conservation-of-energy",
      "q": "A motor receives 100 J and lifts a weight by 70 J. How much remains to account for?",
      "options": [
        "170 J",
        "70 J",
        "30 J",
        "0 J"
      ],
      "answer": 2,
      "why": "Subtract the useful transfer from the input."
    },
    {
      "type": "mcq",
      "id": "physics-conservation-of-energy-intro-check",
      "hints": [
        "The load is stationary. Is it gaining movement energy?",
        "What changes about the load as it is lifted?",
        "Which store depends on how high something is?"
      ],
      "nudges": {
        "0": "The load is stationary. Can its kinetic store grow if it is not moving?",
        "2": "Does lifting a load change what it is made of?",
        "3": "Is the ground being stretched or squashed as the load goes up?"
      },
      "skillId": "conservation-of-energy",
      "q": "Which store increases as a stationary load is lifted higher?",
      "options": [
        "Kinetic only",
        "Gravitational potential",
        "Chemical in the load",
        "Elastic in the ground"
      ],
      "answer": 1,
      "why": "The raised load and Earth have a larger gravitational potential energy store."
    },
    {
      "type": "play",
      "id": "physics-conservation-of-energy-intro-play-q",
      "hints": [
        "How much kinetic energy does the bike start with?",
        "When the bike stops, how much kinetic energy is left?",
        "Where did the missing energy go, and how much should be in that store?"
      ],
      "skillId": "conservation-of-energy",
      "q": "A bike with 600 J of kinetic energy brakes to a stop. Drag energy into the thermal store until all 600 J is accounted for.",
      "play": {
        "kind": "collect",
        "container": "box",
        "containerLabel": "Thermal store",
        "unit": "J",
        "target": 600,
        "items": [
          {
            "obj": "flame",
            "value": 200,
            "label": "200 J",
            "count": 2
          },
          {
            "obj": "flame",
            "value": 100,
            "label": "100 J",
            "count": 4
          }
        ]
      },
      "reveal": "600 J in the thermal store",
      "why": "Energy is conserved: all 600 J ends up warming the brakes, tyres and air."
    },
    {
      "type": "explain",
      "id": "physics-conservation-of-energy-intro-explain",
      "hints": [
        "Where does the energy go that does not do the useful job?",
        "Is that wasted energy destroyed, or moved to another store?",
        "What does “efficient” compare: useful energy out, or total energy out?"
      ],
      "skillId": "conservation-of-energy",
      "q": "Why can a machine be inefficient even though energy is conserved?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Some input energy reaches stores other than those useful for the intended task."
    }
  ],
  "summary": {
    "takeaways": [
      "Energy is conserved when every transfer into and out of the system is included.",
      "The remaining 10 J has been transferred elsewhere, for example by air resistance.",
      "Energy from the moving bicycle increases thermal energy in the brakes and surroundings."
    ],
    "formula": "Total energy before + transfers in = total energy after + transfers out"
  },
  "sandbox": null
};
