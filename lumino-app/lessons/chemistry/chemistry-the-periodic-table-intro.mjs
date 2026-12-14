export default {
  "id": "chemistry-the-periodic-table-intro",
  "subject": "chemistry",
  "topicId": "the-periodic-table",
  "kind": "introduction",
  "level": "beginner-plus",
  "title": "Introduction to The periodic table",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "How can a position on a wall chart help predict the behaviour of an unfamiliar element?",
    "tutorLine": "Follow the column from sodium to potassium."
  },
  "play": {
    "hints": [
      "What do elements in one column share?",
      "Which elements do you know are soft, reactive metals?",
      "Which elements are gases that hardly react?"
    ],
    "kind": "sort",
    "prompt": "Drop each element into its group. Elements in a group behave alike.",
    "bins": [
      {
        "id": "g1",
        "label": "Group 1: soft, reactive metals"
      },
      {
        "id": "g7",
        "label": "Group 7: halogens"
      },
      {
        "id": "g0",
        "label": "Group 0: noble gases"
      }
    ],
    "items": [
      {
        "text": "Li Lithium",
        "bin": "g1"
      },
      {
        "text": "Cl Chlorine",
        "bin": "g7"
      },
      {
        "text": "He Helium",
        "bin": "g0"
      },
      {
        "text": "Na Sodium",
        "bin": "g1"
      },
      {
        "text": "Br Bromine",
        "bin": "g7"
      },
      {
        "text": "Ne Neon",
        "bin": "g0"
      },
      {
        "text": "K Potassium",
        "bin": "g1"
      },
      {
        "text": "F Fluorine",
        "bin": "g7"
      },
      {
        "text": "Ar Argon",
        "bin": "g0"
      }
    ],
    "nope": "Not that group. Check the column on a periodic table.",
    "tutorLine": "Same group, same family.",
    "why": "Each group shares a number of outer electrons, so they react alike.",
    "bridge": "Groups go down, periods go across. Let’s read both."
  },
  "goal": [
    "Locate groups and periods",
    "Use group patterns to make a prediction"
  ],
  "definitions": [
    {
      "term": "Element",
      "meaning": "A substance whose atoms have the same proton number."
    },
    {
      "term": "Group",
      "meaning": "A vertical column in the periodic table."
    },
    {
      "term": "Period",
      "meaning": "A horizontal row in the periodic table."
    }
  ],
  "concept": [
    {
      "title": "Read in two directions",
      "scene": "periodic-groups",
      "body": "Elements are arranged by increasing proton number. Main-group elements in one column often have similar chemical properties.",
      "alt": "Trace a row to follow the order and a column to look for family resemblances.",
      "tutorLine": "Connect the family property to the job."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Find a chemical relative",
      "scene": "periodic-groups",
      "steps": [
        "Sodium and potassium are in Group 1.",
        "Both have one outer electron and commonly form ions with charge +1."
      ],
      "tutorLine": "Follow the column from sodium to potassium."
    },
    {
      "kind": "real-world",
      "title": "Choose a lamp filling",
      "steps": [
        "Argon belongs to the noble gases.",
        "Its low reactivity makes it useful around a hot lamp filament."
      ],
      "tutorLine": "Connect the family property to the job."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "chemistry-the-periodic-table-intro-term",
      "hints": [
        "Is the description about a row or a column?",
        "Which choices are names for parts of the table?",
        "Rows run across. What do we call the lines that run down?"
      ],
      "nudges": {
        "0": "An isotope is a version of one kind of atom. Is that a part of the table?",
        "1": "An element fills one box. Is a column just one box?",
        "2": "A period runs across the table. Which way does this one run?"
      },
      "skillId": "the-periodic-table",
      "q": "Which term fits this description? A vertical column in the periodic table.",
      "options": [
        "Isotope",
        "Element",
        "Period",
        "Group"
      ],
      "answer": 3,
      "why": "Group — A vertical column in the periodic table."
    },
    {
      "type": "mcq",
      "id": "chemistry-the-periodic-table-intro-apply",
      "visual": {"kind":"scene","name":"periodic-groups","at":0.3,"still":true},
      "hints": [
        "What makes one element different from the next?",
        "Which number goes up by one in each box?",
        "Which particle in the nucleus decides which element it is?"
      ],
      "nudges": {
        "0": "Does density go up steadily across every row?",
        "1": "Would the mass of a sample change if you took more of it?",
        "2": "Do melting points rise steadily across a row?"
      },
      "skillId": "the-periodic-table",
      "q": "Elements across a period are ordered by increasing…",
      "options": [
        "Density",
        "Mass of a sample",
        "Melting point",
        "Proton number"
      ],
      "answer": 3,
      "why": "The proton number identifies the element and determines its place."
    },
    {
      "type": "mcq",
      "id": "chemistry-the-periodic-table-intro-check",
      "hints": [
        "Which way does a column run: across or down?",
        "Which choices run across the table?",
        "If rows are called periods, what are columns called?"
      ],
      "nudges": {
        "0": "Does a period run across or down?",
        "2": "Is a molecule a part of the table?",
        "3": "Does a row run across or down?"
      },
      "skillId": "the-periodic-table",
      "q": "A vertical column is a…",
      "options": [
        "Period",
        "Group",
        "Molecule",
        "Row"
      ],
      "answer": 1,
      "why": "Groups run vertically."
    },
    {
      "type": "play",
      "id": "chemistry-the-periodic-table-intro-play-q",
      "hints": [
        "Which of these elements has the smallest atoms?",
        "Which period is each element in?",
        "Which one sits lowest in the group?"
      ],
      "skillId": "the-periodic-table",
      "q": "Group 1 metals get more reactive going down the group. Put them in order, top of the group first.",
      "play": {
        "kind": "order",
        "items": [
          "Potassium (K)",
          "Lithium (Li)",
          "Sodium (Na)"
        ],
        "answer": [
          "Lithium (Li)",
          "Sodium (Na)",
          "Potassium (K)"
        ]
      },
      "reveal": "Lithium, sodium, potassium",
      "why": "Li is in period 2, Na in period 3 and K in period 4."
    },
    {
      "type": "explain",
      "id": "chemistry-the-periodic-table-intro-explain",
      "hints": [
        "What do elements in one group share?",
        "Would two elements in one group react alike?",
        "What could the chemist learn by comparing them?"
      ],
      "skillId": "the-periodic-table",
      "q": "Why might a chemist compare two elements in one main group?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Similar outer electron arrangements often produce similar chemical behaviour."
    }
  ],
  "summary": {
    "takeaways": [
      "Elements are arranged by increasing proton number. Main-group elements in one column often have similar chemical properties.",
      "Both have one outer electron and commonly form ions with charge +1.",
      "Its low reactivity makes it useful around a hot lamp filament."
    ],
    "formula": "Groups run down. Periods run across."
  },
  "sandbox": null
};
