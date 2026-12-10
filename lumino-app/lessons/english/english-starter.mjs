export default {
  "id": "english-starter",
  "subject": "english",
  "level": "beginner",
  "title": "Open with a topic sentence",
  "estimatedMinutes": 8,
  "intro": {
    "hook": "“We filled the jug. We wiped the table. We set out cups.” What opening would help a reader see how those details fit together?",
    "tutorLine": "Look for the thread running through every sentence."
  },
  "play": {
    "kind": "slots",
    "prompt": "Drag in the opening that ties these details together.",
    "sentence": "___ We filled the jug. We wiped the table. We set out cups.",
    "slots": [
      {
        "id": "open",
        "label": "Opening sentence",
        "accept": [
          "ready"
        ]
      }
    ],
    "pieces": [
      {
        "id": "cups",
        "text": "Cups can be made of clay."
      },
      {
        "id": "ready",
        "text": "We got everything ready for our guests."
      },
      {
        "id": "rain",
        "text": "Yesterday it rained."
      }
    ],
    "nope": "Does that link all three details?",
    "tutorLine": "What do all three jobs have in common?",
    "why": "Every detail is part of getting ready, so that opening fits them all.",
    "bridge": "That’s a topic sentence! Let’s learn to write one."
  },
  "goal": [
    "Choose an opening that covers the supporting details",
    "Revise a topic sentence so it fits the scope of a paragraph"
  ],
  "definitions": [
    {
      "term": "Paragraph",
      "meaning": "A group of sentences that develop one main idea."
    },
    {
      "term": "Topic sentence",
      "meaning": "A sentence that states the main idea of a paragraph."
    },
    {
      "term": "Supporting detail",
      "meaning": "A specific example, fact or description that develops that idea."
    },
    {
      "term": "Scope",
      "meaning": "How much an idea covers."
    }
  ],
  "concept": [
    {
      "title": "Find the common idea",
      "body": "Read the details together. Ask what each one shows. An opening can name the idea that links them.",
      "alt": "Imagine writing a label for a box of photos. Pick words that fit all the photos inside.",
      "tutorLine": "Look for the thread running through every sentence.",
      "math": "Filling a jug + setting out cups → preparing a table for guests"
    },
    {
      "title": "Choose a useful scope",
      "body": "A topic sentence should give the reader a clear expectation. A very wide claim says little. A very narrow claim leaves some details outside it.",
      "alt": "Imagine a camera frame. Zoom in on just the jug and the cups disappear. Zoom out to the whole town and the table disappears. Frame the table.",
      "tutorLine": "Test the opening against each detail.",
      "math": "“We prepared the table for guests” fits more details than “We filled a jug.”"
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Write an opening for a paragraph",
      "steps": [
        "Read the details: “We lifted the boxes onto shelves. We cleared the floor by the door.”",
        "Both actions made the entrance easier to use.",
        "Try: “We made more room at the entrance.” Both details support it."
      ],
      "tutorLine": "Read your opening followed by each detail."
    },
    {
      "kind": "real-world",
      "title": "Edit a notice for a reading room",
      "steps": [
        "The notice mentions soft chair pads and a rug that muffles footsteps.",
        "“The room has new chairs” leaves out the rug.",
        "“Two changes make our reading room quieter” prepares readers for both details."
      ],
      "tutorLine": "Tell the reader why these details belong together."
    },
    {
      "kind": "activity",
      "title": "Explore the Wheat Fields trail",
      "body": "Visit the trail. Think of two details you could put in a paragraph about it.",
      "activityId": "wheat",
      "tutorLine": "Which opening could hold both of your observations?"
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "english-starter-apply",
      "skillId": "paragraph-structure",
      "q": "A paragraph explains how recycling reduces waste and saves materials. Which opening fits both details?",
      "options": [
        "Our bin is blue.",
        "Recycling can save resources in two ways.",
        "Some paper has lines.",
        "Yesterday we walked to the gate."
      ],
      "answer": 1,
      "why": "Saving resources connects both details: less waste and less demand for new materials."
    },
    {
      "type": "mcq",
      "id": "english-starter-recall",
      "skillId": "paragraph-structure",
      "q": "Where is a topic sentence usually placed to introduce the main idea?",
      "options": [
        "At the start of the paragraph",
        "After the final paragraph only",
        "Inside every supporting sentence",
        "Only in the title"
      ],
      "answer": 0,
      "why": "An opening topic sentence helps the reader understand the details that follow."
    },
    {
      "type": "mcq",
      "id": "english-starter-compare",
      "skillId": "paragraph-structure",
      "q": "“We patched the roof. We sealed the window.” Which main idea connects these details?",
      "options": [
        "We painted the shed a new colour.",
        "The window was small.",
        "Roof tiles can be heavy.",
        "We kept rain out of the shed."
      ],
      "answer": 3,
      "why": "Both actions help keep rain outside. The other ideas leave one or both actions unexplained."
    },
    {
      "type": "mcq",
      "id": "english-starter-transfer",
      "skillId": "paragraph-structure",
      "q": "Which detail supports “The courtyard offers places to rest”?",
      "options": [
        "The gate was painted last year.",
        "Three paths cross the yard.",
        "A bench stands beneath the shade tree.",
        "The clock strikes at noon."
      ],
      "answer": 2,
      "why": "The shaded bench gives a concrete example of a resting place."
    },
    {
      "type": "mcq",
      "id": "english-starter-mistake",
      "skillId": "paragraph-structure",
      "q": "A paragraph about folding maps and packing water opens with “Water bottles come in many sizes.” What is the problem?",
      "options": [
        "The opening contains too many examples.",
        "The opening covers too little of the preparation.",
        "The opening needs a date.",
        "The opening gives both details away."
      ],
      "answer": 1,
      "why": "Bottle sizes do not cover the map or explain why the two tasks belong together."
    },
    {
      "type": "mcq",
      "id": "english-starter-check",
      "skillId": "paragraph-structure",
      "q": "Which opening gives the clearest direction for details about sorting seeds by size and labelling each packet?",
      "options": [
        "Plants are interesting.",
        "One packet was small.",
        "I like afternoons.",
        "We organised the seeds so they would be easy to find."
      ],
      "answer": 3,
      "why": "Sorting and labelling both explain how the seeds were organised."
    },
    {
      "type": "play",
      "id": "english-starter-play-q",
      "skillId": "paragraph-structure",
      "q": "Put the paragraph in order, topic sentence first.",
      "play": {
        "kind": "order",
        "items": [
          "Next, we washed the windows.",
          "Finally, we sat down for chai.",
          "Saturday was cleaning day at our house.",
          "First, we swept every room."
        ],
        "answer": [
          "Saturday was cleaning day at our house.",
          "First, we swept every room.",
          "Next, we washed the windows.",
          "Finally, we sat down for chai."
        ]
      },
      "reveal": "Saturday was cleaning day…, First…, Next…, Finally…",
      "why": "The topic sentence comes first, then the details in order."
    },
    {
      "type": "explain",
      "id": "english-starter-explain",
      "skillId": "paragraph-structure",
      "q": "Write an opening for these details: “We widened the path. We moved the heavy pots away from the gate.” Explain your choice.",
      "model": "“We made the garden entrance easier to use.” Both widening the path and clearing the gate improve access. Another opening can work if it covers both details.",
      "input": [
        "type",
        "speech"
      ]
    }
  ],
  "summary": {
    "takeaways": [
      "Find the idea the details share.",
      "Choose an opening that covers each detail.",
      "Read the paragraph through to check the fit."
    ],
    "formula": "One main idea → an opening that states it → details that develop it."
  },
  "sandbox": null
};
