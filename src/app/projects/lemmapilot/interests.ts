export const interests = [
  {
    slug: "p-versus-np",
    title: "P versus NP",
    question: "If we can check a proposed answer quickly, can we always find an answer quickly too?",
    prize: "Clay Mathematics Institute Millennium Prize",
    visualLabel: "Subsets of 2, 3, and 7 with their sums",
    cards: [
      { title: "The puzzle", visual: ["2", "3", "7"], caption: "Can you pick a subset that adds up to 10?" },
      { title: "Find a candidate", visual: ["2 + 3 = 5", "2 + 7 = 9", "3 + 7 = 10"], caption: "Trying subsets works, but n numbers give 2ⁿ possible subsets, including the empty one." },
      { title: "Check a candidate", visual: ["3 + 7 = 10", "✓"], caption: "Given 3 and 7, you can verify the answer with one addition." },
      { title: "The open question", visual: ["P", "=", "NP", "?"], caption: "Does every decision problem with quickly verifiable yes answers also have a fast solving algorithm?" },
    ],
    details: "P contains decision problems solvable in polynomial time in the input length. NP contains decision problems whose yes instances have certificates verifiable in polynomial time. Every problem in P is in NP. Subset Sum is NP-complete, so a polynomial-time algorithm for every instance would prove P = NP. The cost of trying every subset leaves open whether a smarter algorithm exists.",
    sources: [
      { label: "Clay Mathematics Institute", url: "https://www.claymath.org/millennium/p-vs-np/" },
      { label: "math.observer explainer", url: "https://math.observer/problems/p-versus-np/" },
    ],
  },
  {
    slug: "beal-conjecture",
    title: "Beal Conjecture",
    question: "When three whole-number powers satisfy Aˣ + Bʸ = Cᶻ, must their bases share a prime factor?",
    prize: "Beal Prize · administered by the American Mathematical Society",
    visualLabel: "A worked power equation and the prime factors of its bases",
    cards: [
      { title: "Start with powers", visual: ["2⁷", "+", "2⁷", "=", "4⁴"], caption: "128 + 128 = 256. The exponents 7, 7, and 4 are all greater than 2." },
      { title: "Factor the bases", visual: ["A = 2", "B = 2", "C = 2 × 2"], caption: "The prime 2 divides all three bases. That is exactly what Beal predicts." },
      { title: "Notice the exponent rule", visual: ["3²", "+", "4²", "=", "5²"], caption: "These bases share no common prime. The exponents are all 2, so this equation falls outside the conjecture." },
      { title: "What would disprove it?", visual: ["Aˣ + Bʸ = Cᶻ", "gcd(A, B, C) = 1"], caption: "One exact equality with positive integer bases, every exponent greater than 2, and no prime dividing all three bases would suffice." },
    ],
    details: "The conjecture applies when A, B, C, x, y, and z are positive integers and x, y, z are each greater than 2. It predicts that every such equality has gcd(A, B, C) greater than 1. The Beal Prize is $1 million for a proof or a counterexample, subject to the prize rules.",
    sources: [
      { label: "Sponsor’s prize page", url: "https://www.bealbank.com/who-we-are/our-founder/the-beal-conjecture/" },
      { label: "American Mathematical Society prize rules", url: "https://www.ams.org/prizes-awards/paview.cgi?parent_id=41" },
    ],
  },
] as const;

export type Interest = (typeof interests)[number];
