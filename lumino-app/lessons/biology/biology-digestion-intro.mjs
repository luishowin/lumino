export default {
  "id": "biology-digestion-intro",
  "subject": "biology",
  "topicId": "digestion",
  "kind": "introduction",
  "level": "intermediate",
  "title": "Introduction to Digestion",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "A starch molecule is too large to cross the gut lining easily. How does part of a meal reach the blood?",
    "tutorLine": "Separate the chemical breakdown from the movement."
  },
  "play": {
    "kind": "order",
    "prompt": "Take a bite of chapati on its journey. Drag each stop into order.",
    "items": [
      {
        "obj": "intestine",
        "text": "Small intestine"
      },
      {
        "obj": "mouth",
        "text": "Mouth"
      },
      {
        "text": "Into the blood"
      },
      {
        "obj": "stomach",
        "text": "Stomach"
      }
    ],
    "answer": [
      "Mouth",
      "Stomach",
      "Small intestine",
      "Into the blood"
    ],
    "tutorLine": "Where does the bite go first?",
    "why": "Food is broken down on the way, then small molecules pass into the blood.",
    "bridge": "Why must molecules get small first? Let’s find out."
  },
  "goal": [
    "Distinguish digestion from absorption",
    "Connect enzymes and the small intestine to nutrient uptake"
  ],
  "definitions": [
    {
      "term": "Digestion",
      "meaning": "The breakdown of large insoluble food molecules into small soluble molecules."
    },
    {
      "term": "Absorption",
      "meaning": "Movement of digested nutrients across the gut lining."
    },
    {
      "term": "Enzyme",
      "meaning": "A protein that catalyses a biological reaction."
    }
  ],
  "concept": [
    {
      "title": "Make small molecules",
      "body": "Digestive enzymes break large molecules into smaller ones that can be absorbed.",
      "alt": "Think of cutting a long chain into pieces small enough for transport.",
      "tutorLine": "What changes when a surface is folded many times?"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Follow carbohydrate",
      "steps": [
        "Amylase breaks starch into smaller sugars. Other enzymes complete digestion to glucose.",
        "Glucose can then pass across the small intestine lining into the blood."
      ],
      "tutorLine": "Separate the chemical breakdown from the movement."
    },
    {
      "kind": "real-world",
      "title": "Examine a villus",
      "steps": [
        "The lining of the small intestine has many tiny projections called villi.",
        "Their large combined surface area supports efficient absorption."
      ],
      "tutorLine": "What changes when a surface is folded many times?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "biology-digestion-intro-term",
      "skillId": "digestion",
      "q": "Which term fits this description? Movement of digested nutrients across the gut lining.",
      "options": [
        "Enzyme",
        "Absorption",
        "Respiration",
        "Digestion"
      ],
      "answer": 1,
      "why": "Absorption — Movement of digested nutrients across the gut lining."
    },
    {
      "type": "mcq",
      "id": "biology-digestion-intro-apply",
      "skillId": "digestion",
      "q": "Glucose crossing the gut lining is…",
      "options": [
        "Chewing",
        "Absorption",
        "Ingestion",
        "Starch synthesis"
      ],
      "answer": 1,
      "why": "Absorption is movement across the lining."
    },
    {
      "type": "mcq",
      "id": "biology-digestion-intro-check",
      "skillId": "digestion",
      "q": "Which molecule helps break down starch?",
      "options": [
        "Glucose",
        "Oxygen",
        "Amylase",
        "Cellulose"
      ],
      "answer": 2,
      "why": "Amylase catalyses the breakdown of starch."
    },
    {
      "type": "play",
      "id": "biology-digestion-intro-play-q",
      "skillId": "digestion",
      "q": "Complete the sentence.",
      "play": {
        "kind": "slots",
        "sentence": "The enzyme amylase breaks ___ into ___ that can pass into the blood.",
        "slots": [
          {
            "id": "big",
            "label": "Large molecule",
            "accept": [
              "starch"
            ]
          },
          {
            "id": "small",
            "label": "Small molecule",
            "accept": [
              "glucose"
            ]
          }
        ],
        "pieces": [
          {
            "id": "starch",
            "text": "starch"
          },
          {
            "id": "glucose",
            "text": "glucose"
          },
          {
            "id": "protein",
            "text": "protein"
          }
        ]
      },
      "reveal": "Amylase breaks starch into glucose",
      "why": "Amylase digests starch into small sugar molecules such as glucose."
    },
    {
      "type": "explain",
      "id": "biology-digestion-intro-explain",
      "skillId": "digestion",
      "q": "How do villi help a digested meal reach the blood?",
      "input": [
        "type",
        "speech"
      ],
      "model": "They increase the surface area across which nutrients can be absorbed."
    }
  ],
  "summary": {
    "takeaways": [
      "Digestive enzymes break large molecules into smaller ones that can be absorbed.",
      "Glucose can then pass across the small intestine lining into the blood.",
      "Their large combined surface area supports efficient absorption."
    ],
    "formula": "Digestion breaks down molecules. Absorption moves them across the lining."
  },
  "sandbox": null
};
