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
    "hints": [
      "Where does food go first?",
      "Where is food churned with acid?",
      "Where do small molecules pass into the blood?"
    ],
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
      "scene": "digestion",
      "body": "Digestive enzymes break large molecules into smaller ones that can be absorbed.",
      "alt": "Think of cutting a long chain into pieces small enough for transport.",
      "tutorLine": "What changes when a surface is folded many times?"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Follow carbohydrate",
      "scene": "digestion",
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
      "hints": [
        "The description says nutrients move across the gut lining. Where are they going?",
        "Is breaking food down the same as moving it into the blood?",
        "Which word means soaking something in?"
      ],
      "nudges": {
        "0": "An enzyme is a molecule. Is the description a molecule, or a movement?",
        "2": "Respiration releases energy in cells. Is that about the gut lining?",
        "3": "Digestion breaks food down. Does that move it across the lining?"
      },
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
      "visual": {"kind":"scene","name":"digestion","at":0.95,"still":true},
      "hints": [
        "What is the glucose doing: being broken down, or moving?",
        "Where does it go after crossing the gut lining?",
        "Which word means taking something in through a surface?"
      ],
      "nudges": {
        "0": "Does chewing happen at the gut lining?",
        "2": "Ingestion is taking food into the mouth. Is that where glucose crosses?",
        "3": "Is glucose being built into starch here, or moving?"
      },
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
      "hints": [
        "What kind of molecule speeds up digestion?",
        "Which choice is an enzyme?",
        "Enzyme names often end in “-ase”. Which one does?"
      ],
      "nudges": {
        "0": "Glucose is what starch breaks into. Does it do the breaking?",
        "1": "Is oxygen an enzyme?",
        "3": "Cellulose is a plant fibre. Does it break starch down?"
      },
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
      "hints": [
        "Which piece is the enzyme?",
        "Which molecule is big, and which is small?",
        "What does the big molecule break into?"
      ],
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
      "hints": [
        "What shape are villi?",
        "How does that shape change the surface area?",
        "What runs close to the villi to carry nutrients away?"
      ],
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
