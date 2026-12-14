export default {
  "id": "english-persuasive-writing-intro",
  "subject": "english",
  "topicId": "persuasive-writing",
  "kind": "introduction",
  "level": "intermediate",
  "title": "Introduction to Persuasive writing",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Your school has one empty room. How could you persuade the council to turn it into a reading room?",
    "tutorLine": "State what the evidence actually measures."
  },
  "play": {
    "hints": [
      "Can the statement be checked?",
      "Does it say what someone thinks or feels?",
      "Would everyone agree with it?"
    ],
    "kind": "sort",
    "prompt": "Persuade the council! First sort your notes: fact or opinion?",
    "bins": [
      {
        "id": "fact",
        "label": "Fact: can be checked",
        "obj": "magnifier"
      },
      {
        "id": "opinion",
        "label": "Opinion: what someone thinks",
        "obj": "book"
      }
    ],
    "items": [
      {
        "text": "The room is empty every afternoon.",
        "bin": "fact"
      },
      {
        "text": "A reading room would be wonderful.",
        "bin": "opinion"
      },
      {
        "text": "Forty pupils have no books at home.",
        "bin": "fact"
      },
      {
        "text": "Reading is the best hobby.",
        "bin": "opinion"
      },
      {
        "text": "The council has a budget for schools.",
        "bin": "fact"
      },
      {
        "text": "Everyone will love it.",
        "bin": "opinion"
      }
    ],
    "tutorLine": "Could you check it?",
    "why": "Facts give your reader a reason to agree; opinions need facts behind them.",
    "bridge": "Now let’s build an argument."
  },
  "goal": [
    "Build a claim with relevant reasons and evidence",
    "Adapt an argument to a particular audience"
  ],
  "definitions": [
    {
      "term": "Claim",
      "meaning": "The position a writer wants the reader to accept."
    },
    {
      "term": "Evidence",
      "meaning": "Information used to support a reason or claim."
    },
    {
      "term": "Audience",
      "meaning": "The people a piece of writing addresses."
    }
  ],
  "concept": [
    {
      "title": "Give a reason to agree",
      "scene": "argument",
      "body": "A persuasive argument connects a claim to evidence that matters to its audience.",
      "alt": "Imagine a reader asking “How do you know?” after each reason.",
      "tutorLine": "Consider the decision your reader has to make."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Support a proposal",
      "steps": [
        "Claim that a reading room would meet demand. In a survey, 60 of 80 respondents request quiet study space.",
        "The survey supports demand among respondents. Report its size so readers can judge it."
      ],
      "tutorLine": "State what the evidence actually measures."
    },
    {
      "kind": "real-world",
      "title": "Address the council",
      "steps": [
        "The council also wants to know how the room would be staffed.",
        "A proposed supervision rota responds to a practical objection."
      ],
      "tutorLine": "Consider the decision your reader has to make."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "english-persuasive-writing-intro-term",
      "hints": [
        "Is the description the writer’s opinion, or what backs it up?",
        "Which choice is used to prove a point?",
        "What would a lawyer show the court?"
      ],
      "nudges": {
        "0": "A counterargument is the other side. Does it support your claim?",
        "1": "A claim is the point itself. Does it support the point?",
        "2": "The audience is who you write for. Is that information?"
      },
      "skillId": "persuasive-writing",
      "q": "Which term fits this description? Information used to support a reason or claim.",
      "options": [
        "Counterargument",
        "Claim",
        "Audience",
        "Evidence"
      ],
      "answer": 3,
      "why": "Evidence — Information used to support a reason or claim."
    },
    {
      "type": "mcq",
      "id": "english-persuasive-writing-intro-apply",
      "hints": [
        "What does “demand” mean here?",
        "Who would know whether they want a quiet place to study?",
        "Which choice asks the people who might use the room?"
      ],
      "nudges": {
        "0": "Do paint prices show who wants to study?",
        "1": "Does the colour show how many people want the room?",
        "3": "Is a sports result about quiet study?"
      },
      "skillId": "persuasive-writing",
      "q": "Which is the most relevant evidence of demand for quiet study?",
      "options": [
        "Paint prices",
        "The room’s colour",
        "A survey of potential users",
        "A sports result"
      ],
      "answer": 2,
      "why": "Responses from likely users directly address demand."
    },
    {
      "type": "mcq",
      "id": "english-persuasive-writing-intro-check",
      "hints": [
        "Does a claim state a fact, or a position?",
        "Which sentences could be checked as true or false?",
        "Which sentence argues for something to happen?"
      ],
      "nudges": {
        "0": "Is the number of replies a position, or a fact you can count?",
        "1": "Can you check how many windows there are?",
        "2": "Is the meeting time a fact, or something to argue about?"
      },
      "skillId": "persuasive-writing",
      "q": "Which sentence states a claim?",
      "options": [
        "The survey had 80 replies",
        "The room has six windows",
        "The meeting ended at four",
        "Our school should open a reading room"
      ],
      "answer": 3,
      "why": "It sets out the position the writer wants the reader to accept."
    },
    {
      "type": "play",
      "id": "english-persuasive-writing-intro-play-q",
      "hints": [
        "What does the reader need to know first?",
        "What backs up the claim?",
        "What should come at the very end?"
      ],
      "skillId": "persuasive-writing",
      "q": "Build the argument: drag each sentence to its job.",
      "play": {
        "kind": "order",
        "slotLabels": [
          "Claim",
          "Evidence",
          "Explain",
          "Ask"
        ],
        "items": [
          "Please vote yes at the next meeting.",
          "Forty pupils have no books at home.",
          "Turn the empty room into a reading room.",
          "So a reading room would give them a quiet place to read."
        ],
        "answer": [
          "Turn the empty room into a reading room.",
          "Forty pupils have no books at home.",
          "So a reading room would give them a quiet place to read.",
          "Please vote yes at the next meeting."
        ]
      },
      "reveal": "Claim, evidence, explain, ask",
      "why": "Say what you want, back it up, explain why it matters, then ask."
    },
    {
      "type": "explain",
      "id": "english-persuasive-writing-intro-explain",
      "hints": [
        "What might the council worry about?",
        "How does answering a worry help your case?",
        "What happens if you ignore the other side?"
      ],
      "skillId": "persuasive-writing",
      "q": "Why mention a likely objection in a proposal?",
      "input": [
        "type",
        "speech"
      ],
      "model": "Answering a real concern can make the case more credible to the decision-maker."
    }
  ],
  "summary": {
    "takeaways": [
      "A persuasive argument connects a claim to evidence that matters to its audience.",
      "The survey supports demand among respondents. Report its size so readers can judge it.",
      "A proposed supervision rota responds to a practical objection."
    ],
    "formula": "Connect claim, reason and relevant evidence."
  },
  "sandbox": null
};
