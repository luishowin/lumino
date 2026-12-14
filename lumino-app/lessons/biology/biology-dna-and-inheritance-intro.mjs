export default {
  "id": "biology-dna-and-inheritance-intro",
  "subject": "biology",
  "topicId": "dna-and-inheritance",
  "kind": "introduction",
  "level": "advanced",
  "title": "Introduction to DNA and inheritance",
  "estimatedMinutes": 4,
  "intro": {
    "hook": "Two parents can share a visible trait while their child shows a different one. How can allele combinations explain this?",
    "tutorLine": "Count the two ways to get Aa."
  },
  "play": {
    "hints": [
      "Which alleles can each parent pass on?",
      "What goes in a box: one letter from each parent, or two from one?",
      "Which box gets the small b from both parents?"
    ],
    "kind": "slots",
    "scene": "grid",
    "prompt": "Both parents are Bb. Fill the Punnett square: one allele from each parent.",
    "slots": [
      {
        "id": "bb1",
        "label": "B from Mum + B from Dad",
        "accept": [
          "BB"
        ]
      },
      {
        "id": "bb2",
        "label": "B from Mum + b from Dad",
        "accept": [
          "Bb"
        ]
      },
      {
        "id": "bb3",
        "label": "b from Mum + B from Dad",
        "accept": [
          "Bb"
        ]
      },
      {
        "id": "bb4",
        "label": "b from Mum + b from Dad",
        "accept": [
          "bb"
        ]
      }
    ],
    "pieces": [
      {
        "id": "BB",
        "text": "BB"
      },
      {
        "id": "Bb",
        "text": "Bb",
        "count": 2
      },
      {
        "id": "bb",
        "text": "bb"
      }
    ],
    "tutorLine": "One letter from each parent.",
    "why": "One child in four is expected to be bb and show the recessive trait.",
    "bridge": "That’s how two parents can have a child who looks different."
  },
  "goal": [
    "Relate genes, alleles and traits",
    "Use a simple genetic cross to predict probabilities"
  ],
  "definitions": [
    {
      "term": "Gene",
      "meaning": "A length of DNA that provides information for a functional product."
    },
    {
      "term": "Allele",
      "meaning": "An alternative form of a gene."
    },
    {
      "term": "Genotype",
      "meaning": "The allele combination an organism has at a locus."
    }
  ],
  "concept": [
    {
      "title": "Track two copies",
      "scene": "inheritance",
      "body": "In a simple diploid cross, an offspring inherits one allele at a locus from each parent.",
      "alt": "Write each parent’s possible gametes along the edges of a square and pair them in the cells.",
      "tutorLine": "A probability applies to each offspring."
    }
  ],
  "examples": [
    {
      "kind": "problem",
      "title": "Cross two heterozygotes",
      "scene": "inheritance",
      "steps": [
        "For Aa × Aa, each parent can pass A or a with equal probability.",
        "The four equally likely combinations are AA, Aa, Aa and aa."
      ],
      "tutorLine": "Count the two ways to get Aa."
    },
    {
      "kind": "real-world",
      "title": "Interpret a prediction",
      "steps": [
        "If A is fully dominant, only aa shows the recessive trait.",
        "Each offspring in this cross has a one-in-four chance of showing it."
      ],
      "tutorLine": "A probability applies to each offspring."
    }
  ],
  "quiz": [
    {
      "type": "mcq",
      "id": "biology-dna-and-inheritance-intro-term",
      "hints": [
        "The description says a different form of a gene. Is that bigger or smaller than a gene?",
        "Which choice names one version of a gene?",
        "If a gene is “eye colour”, what do you call “blue”?"
      ],
      "nudges": {
        "1": "A chromosome holds many genes. Is it one form of a gene?",
        "2": "A gene is the instruction. Is the description the gene, or a version of it?",
        "3": "A genotype is a pair of these. Is the description a pair?"
      },
      "skillId": "dna-and-inheritance",
      "q": "Which term fits this description? An alternative form of a gene.",
      "options": [
        "Allele",
        "Chromosome",
        "Gene",
        "Genotype"
      ],
      "answer": 0,
      "why": "Allele — An alternative form of a gene."
    },
    {
      "type": "mcq",
      "id": "biology-dna-and-inheritance-intro-apply",
      "hints": [
        "What does “hetero” mean: same or different?",
        "How many alleles does a genotype have?",
        "Which choice has two letters that differ?"
      ],
      "nudges": {
        "0": "Are both alleles in AA the same or different?",
        "1": "Are both alleles in aa the same or different?",
        "3": "How many alleles should a genotype have?"
      },
      "skillId": "dna-and-inheritance",
      "q": "Which genotype is heterozygous?",
      "options": [
        "AA (two dominant alleles)",
        "aa (two recessive alleles)",
        "Aa (two different alleles)",
        "A (one allele)"
      ],
      "answer": 2,
      "why": "Aa contains two different alleles."
    },
    {
      "type": "mcq",
      "id": "biology-dna-and-inheritance-intro-check",
      "hints": [
        "What alleles can each Aa parent pass on?",
        "How many boxes are there in the Punnett square?",
        "How many of those boxes are aa?"
      ],
      "nudges": {
        "0": "Draw the square. How many of the four boxes are aa?",
        "1": "Can AA come from Aa × Aa too?",
        "2": "Three quarters show the dominant trait. Is that the aa fraction?"
      },
      "skillId": "dna-and-inheritance",
      "q": "For Aa × Aa, what fraction of offspring is expected to be aa?",
      "options": [
        "One half",
        "All",
        "Three quarters",
        "One quarter"
      ],
      "answer": 3,
      "why": "Only one of the four equally likely combinations is aa."
    },
    {
      "type": "play",
      "id": "biology-dna-and-inheritance-intro-play-q",
      "hints": [
        "Which letters are capitals?",
        "How many dominant alleles are needed to show the dominant trait?",
        "Which pairs have no capital letter at all?"
      ],
      "skillId": "dna-and-inheritance",
      "q": "Sort the allele pairs: which trait shows?",
      "play": {
        "kind": "sort",
        "bins": [
          {
            "id": "dom",
            "label": "Dominant trait shows"
          },
          {
            "id": "rec",
            "label": "Recessive trait shows"
          }
        ],
        "items": [
          {
            "text": "BB",
            "bin": "dom"
          },
          {
            "text": "bb",
            "bin": "rec"
          },
          {
            "text": "Bb",
            "bin": "dom"
          },
          {
            "text": "TT",
            "bin": "dom"
          },
          {
            "text": "tt",
            "bin": "rec"
          },
          {
            "text": "Tt",
            "bin": "dom"
          }
        ]
      },
      "reveal": "Dominant: BB, Bb, Tt, TT. Recessive: bb, tt",
      "why": "One dominant allele is enough to show the dominant trait; the recessive one needs two copies."
    },
    {
      "type": "explain",
      "id": "biology-dna-and-inheritance-intro-explain",
      "hints": [
        "Is one in four a promise, or a chance?",
        "If you flip a coin twice, must you get exactly one head?",
        "What could happen in a small family of four?"
      ],
      "skillId": "dna-and-inheritance",
      "q": "Must four offspring include exactly one with genotype aa?",
      "input": [
        "type",
        "speech"
      ],
      "model": "No. One quarter is a probability for each offspring, so small families can differ from the expected ratio."
    }
  ],
  "summary": {
    "takeaways": [
      "In a simple diploid cross, an offspring inherits one allele at a locus from each parent.",
      "The four equally likely combinations are AA, Aa, Aa and aa.",
      "Each offspring in this cross has a one-in-four chance of showing it."
    ],
    "formula": "Combine one allele from each parent."
  },
  "sandbox": null
};
