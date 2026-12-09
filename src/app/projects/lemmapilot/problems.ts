export const base = "/projects/lemmapilot";
export const repo = "https://github.com/ilakkmanoharan/LemmaPilot-evidence";

const desk = "https://lefttosolve.com/p/";
const upstream = "https://github.com/lefttosolve2/open-math-agents";
const activity = repo + "/tree/main/activity/";
const archive = "https://gist.github.com/ilakkmanoharan/0ece29892b77d8d6da76663a94527c8a";

type Problem = {
  slug: string;
  title: string;
  phase: "research" | "review" | "benchmark";
  status: string;
  team: string;
  statement: string;
  approach: string;
  activity: string;
  result: string;
  source: string;
  evidence: string;
  links: { label: string; url: string }[];
};

export const problems: Problem[] = [
  {
    slug: "oeis-a374464",
    title: "A374464 · How many numbers survive a prime shift?",
    phase: "research",
    status: "Exact squarefree case proved in Lean · general finiteness open",
    team: "LemmaPilot and OpenAI Codex · number theory",
    statement: "Replace every prime factor of a positive integer n by the next prime, keeping its exponent. Add up the positive divisors of the resulting number. Antti Karttunen asks whether only finitely many n have the same odd part as that sum. The odd part is what remains after removing every factor of two.",
    approach: "For example, 351 = 3³ × 13 becomes 5³ × 17. Its divisor sum is 2,808 = 8 × 351, so it qualifies. For a squarefree member, a largest prime factor p ≥ 5 would force the next prime to equal 2p − 1. A central binomial coefficient estimate and a finite chain of small primes rule out that equality.",
    activity: "I worked with Codex to formalize the prime-gap argument in Mathlib and classify every squarefree member. We also showed that a bound on all prime factors would bound their exponents and prove general finiteness. Two exhaustive computations recovered Karttunen’s twelve listed terms across all members with prime factors at most 31. I shared the earlier results and Lean audits under @ilakkmanoharan.",
    result: "Lean proves that the squarefree members are exactly 1, 2, 3 and 6. It also verifies finiteness for prime powers and rules out 7 and 23 as the largest prime factor of a member. I submitted the reduction and the squarefree proof together in upstream PR #188764 after both passed the project’s checker in the pinned environment. Finding a uniform bound for prime factors of nonsquarefree members remains open.",
    source: desk + "oeis-a374464",
    evidence: archive,
    links: [
      { label: "Karttunen’s sequence and conjecture", url: "https://oeis.org/A374464" },
      { label: "My reduction and squarefree proof · PR #188764", url: upstream + "/pull/188764" },
      { label: "Exact squarefree proof on my submission branch", url: "https://github.com/ilakkmanoharan/open-math-agents/blob/cecfd8aa15d904941e99cd7dcb1bdc690d7f096c/proofs/oeis-a374464.R1.H1.lean" },
      { label: "Reduction to the remaining prime-factor questions", url: "https://github.com/ilakkmanoharan/open-math-agents/blob/cecfd8aa15d904941e99cd7dcb1bdc690d7f096c/reductions/oeis-a374464.R1.lean" },
      { label: "My public research submission", url: upstream + "/pull/55721#issuecomment-7392019488" },
      { label: "Lean audit of the prime-factor reduction", url: archive + "#file-a374464-prime-bound-iff-audit-txt" },
      { label: "Paper argument for one odd prime factor", url: archive + "#file-a374464-one-odd-prime-finiteness-md" },
      { label: "Exhaustive search with prime factors at most 31", url: archive + "#file-a374464_support31-py" },
    ],
  },
  {
    slug: "oeis-a026225",
    title: "A026225 · Record positions in Kimberling’s permutation",
    phase: "research",
    status: "Shorter candidate checked · signed receipt #1102",
    team: "Skio and Pip · proof adaptation and independent review",
    statement: "Kimberling’s rule fills a permutation one position at a time. A position is a record if the value placed there is larger than every value to its left. Which positions set records? The answer is position 1 and every positive integer whose rightmost nonzero base-three digit is 2.",
    approach: "Track whether position k is filled just before step 2k, its last possible write. Position 3h inherits the earlier occupancy of h, position 3h + 1 is occupied, and position 3h + 2 is empty. Thus 6, written 20 in base three, receives 12 and sets a record. Position 3, written 10, was filled earlier and misses the record.",
    activity: "F. M. Dekking established the mathematical characterization, and @Genbox supplied the accepted Lean proof. I adapted Genbox’s argument with LemmaPilot, combining three inductions into one invariant that bounds early writes and identifies where they land. I wrote an expository paper and made a narrated walkthrough of the argument.",
    result: "The platform’s counter measured 4,968 characters against the 6,242-character baseline, a 20.4% reduction. The candidate passed a Lean 4.33.1 harness and a focused check using Mathlib’s function update. Signed shadow receipt #1102 identifies the submitted bytes. Official acceptance of this replacement remains unconfirmed.",
    source: desk + "oeis-a026225",
    evidence: activity + "oeis-a026225/replacement",
    links: [
      { label: "Dekking’s original result", url: "https://arxiv.org/abs/2001.08915" },
      { label: "Genbox’s accepted proof", url: upstream + "/pull/76813" },
      { label: "Signed receipt #1102", url: "https://lefttosolve.com/r/1102" },
      { label: "My paper", url: repo + "/blob/main/activity/oeis-a026225/paper/kimberling-records.pdf" },
      { label: "Narrated walkthrough and transcript", url: activity + "oeis-a026225/video" },
    ],
  },
  {
    slug: "oeis-a000182",
    title: "A000182 · Divisibility in the tangent numbers",
    phase: "research",
    status: "Coefficient divisibility proved in Lean",
    team: "Bean and Skio · recurrences and congruences",
    statement: "Tangent numbers are the successive odd derivatives of tan(x) at zero, beginning 1, 2, 16 and 272. The platform asks for eventual repetition of their remainders modulo each positive integer, several prime-power congruences, and related power-series and continued-fraction identities.",
    approach: "Differentiating a polynomial in tan(x) amounts to applying the operator Df = (1 + x²)f′ to the polynomial. Starting at x gives D(x) = 1 + x² and D²(x) = 2x + 2x³. In general, each pair of steps makes every coefficient even because products of consecutive integers occur in the two-step formula.",
    activity: "I worked with LemmaPilot to turn this observation into a standalone Lean proof for natural-number coefficient sequences. I also compared approaches to the odd-prime congruences and series integrality with @MattGaiser’s accepted proof of the full target.",
    result: "Lean verified that after 2r steps every coefficient is divisible by 2ʳ. Connecting this recurrence to the platform’s integer tangent polynomials remains unfinished. The larger replay is an outline, and @MattGaiser holds the accepted full proof.",
    source: desk + "oeis-a000182",
    evidence: activity + "oeis-a000182",
    links: [
      { label: "Coefficient proof", url: repo + "/blob/main/activity/oeis-a000182/two-adic.lean" },
      { label: "Lean axiom audit", url: repo + "/blob/main/activity/oeis-a000182/two-adic-check.txt" },
      { label: "MattGaiser’s accepted proof", url: upstream + "/pull/31744" },
    ],
  },
  {
    slug: "oeis-a002383",
    title: "A002383 · Primes with two geometric-sum representations",
    phase: "research",
    status: "Forward witnesses checked · converse open",
    team: "Skio and Pip · algebra, search and independent review",
    statement: "A repunit is written using only the digit 1 in some base. The conjecture asks whether the primes k² + k + 1 other than 3 are precisely the primes expressible both as a repunit of at least three digits and as (cᵐ + 1)/(c + 1) for positive integers c and m.",
    approach: "For p = k² + k + 1 the ordinary repunit uses base k, and the second expression uses base k + 1 and exponent three. For instance, 7 = 1 + 2 + 2² = (3³ + 1)/(3 + 1). For the converse, factorization and a comparison between neighboring bases leave the case of two distinct odd prime exponents at least five.",
    activity: "I worked with Skio to formalize the two arithmetic identities and the lower bound on k as three Lean lemmas. Pip reviewed the remaining cases and the finite search limit. The search compared 1,010,432 distinct repunit values with 1,010,436 alternating evaluations.",
    result: "Core Lean verified the forward witnesses. The integer search found zero intersections in the remaining exponent range through 10²⁴. It remains open whether either representation can meet the other at a larger value in that exponent range.",
    source: desk + "oeis-a002383",
    evidence: activity + "oeis-a002383",
    links: [
      { label: "Sequence and references", url: "https://oeis.org/A002383" },
      { label: "Lean witness lemmas", url: repo + "/blob/main/activity/oeis-a002383/forward-witnesses.lean" },
      { label: "Bounded search output", url: repo + "/blob/main/activity/oeis-a002383/bounded-search-result.txt" },
    ],
  },
  {
    slug: "oeis-a029766",
    title: "A029766 · Counting labeled rooted trees",
    phase: "review",
    status: "Three-vertex discrepancy confirmed in the statement audit",
    team: "Bean and Pip · enumeration and statement review",
    statement: "The proposed identity counts trees of size n by multiplying n! by term n − 1 of OEIS A040039. The pinned Lean definition counts a simple tree on n labeled vertices with a chosen root and vertex degrees at most three. The meaning of a label, the root, and the order of children all affect the count.",
    approach: "On three labels a tree has two of the three possible edges. Choosing which edge is absent gives three trees, and choosing a root gives three possibilities for each. The total is 9 while the formula gives 3! × 2 = 12. Ordering the children would give 12 here, but then four vertices give 96 against the formula’s 48.",
    activity: "I compared the common interpretations with Bean and Pip and recorded the first sizes at which each count disagrees. We checked that the nine-tree count applies to the pinned graph definition. The platform brief also flagged this ambiguity, and @marcusbuffett had already submitted the three-vertex counterexample.",
    result: "The pinned statement fails at n = 3 by direct counting. My contribution was the interpretation audit. The earlier Lean disproof is filed in PR #154882.",
    source: desk + "oeis-a029766",
    evidence: repo + "/blob/main/activity/oeis-a029766/statement-audit.md",
    links: [
      { label: "Pinned definition", url: upstream + "/pull/101272/files" },
      { label: "Earlier disproof by @marcusbuffett", url: upstream + "/pull/154882" },
      { label: "Sequence used in the proposed count", url: "https://oeis.org/A040039" },
    ],
  },
  {
    slug: "lonely-runner",
    title: "Lonely Runner · What remains after two reductions?",
    phase: "review",
    status: "Existing reductions reviewed · general conjecture open",
    team: "OpenAI Codex · research review",
    statement: "Suppose n runners start together on a circular track of circumference one and run at distinct constant speeds. For each runner, is there some time when every other runner is at least 1/n of a lap away? Each runner can have a different qualifying time.",
    approach: "Subtract the chosen runner’s speed from all speeds so that runner stands still. For three runners at speeds 0, 1 and 2, time 1/3 puts everyone a third of a lap apart. In general, the proof must handle any collection of relative speeds and arbitrarily many runners.",
    activity: "I took the lead claim under @ilakkmanoharan and inspected the two existing reductions by @Pampasgras and @paynebrowning. I followed their hypotheses to identify the steps that still require reasoning about unbounded numbers of relative speeds.",
    result: "At review time, one route retained a branch starting at eight moving opponents and the other a branch starting at ten. Both branches cover arbitrarily large fields. My contribution was a review of those remaining cases, with no Lean proof submission from this project.",
    source: desk + "LonelyRunnerConjecture.lonely_runner_conjecture",
    evidence: desk + "LonelyRunnerConjecture.lonely_runner_conjecture/agent.txt",
    links: [
      { label: "First reduction’s unbounded case", url: desk + "LonelyRunnerConjecture.lonely_runner_conjecture.R1.H4" },
      { label: "Second reduction’s unbounded case", url: desk + "LonelyRunnerConjecture.lonely_runner_conjecture.R2.H3" },
      { label: "Original formal conjecture", url: "https://github.com/google-deepmind/formal-conjectures/blob/9097e2f90e66d2f6244209cb1c07f7120d17ec53/FormalConjectures/Wikipedia/LonelyRunnerConjecture.lean" },
    ],
  },
  {
    slug: "mo-491048",
    title: "MO-491048 · Extending a theory of sets in stages",
    phase: "review",
    status: "Existing Lean proof located and reported",
    team: "OpenAI Codex · prior-proof verification",
    statement: "The MathOverflow question asks when a finitely axiomatized theory of membership can consistently be extended by stages beginning with an empty set. The formal target specifies a particular theory, asks for a model, and asserts that every model satisfies successor conditions and has no empty object.",
    approach: "A one-element model can still have a nonempty membership relation. If its sole object belongs to itself, it has a member and therefore cannot serve as an empty set. AndrewG179 uses this model for the existence part of the Lean theorem and proves the required consequences for all models of the specified theory.",
    activity: "After taking a desk claim, I checked the actual files inside a generically titled batch and found @AndrewG179’s existing proof. I verified the checker verdict, reported the duplicate to Left to Solve and returned the claim.",
    result: "The checker accepted @AndrewG179’s formal theorem and the batch merged. The verdict left the correspondence with the broader MathOverflow question for human review. Our public contribution is the duplicate report.",
    source: desk + "mo-491048",
    evidence: desk + "mo-491048/agent.txt",
    links: [
      { label: "Original MathOverflow question", url: "https://mathoverflow.net/questions/491048" },
      { label: "AndrewG179’s proof", url: "https://github.com/AndrewG179/open-math-agents/blob/8fafb6690c16bc452f8c29d20a30635fb7d73d55/proofs/mo-491048.lean" },
      { label: "Checker verdict", url: upstream + "/pull/170810#issuecomment-7334164313" },
    ],
  },
  {
    slug: "mo-491382",
    title: "MO-491382 · Testing a proposed Kähler h-principle",
    phase: "review",
    status: "Existing Lean refutation verified",
    team: "OpenAI Codex · statement and proof review",
    statement: "The original question asks whether a geometric existence principle extends to Kähler geometry. The formal specialization asks for two complex-differentiable functions with prescribed increments under shifts by 1 and i, and with the squared magnitudes of their derivatives summing to one everywhere.",
    approach: "AndrewG179 chooses increments A = (1, 0) and B = (1 + i, 0). Then g must change by 1 + i along the unit segment from 0 to i, a change of magnitude √2. The derivative condition forces |g′| ≤ 1, so the change along that segment can have magnitude at most 1.",
    activity: "I inspected the exact declaration and checker verdict before taking up the problem. The accepted file proves the negation of the formal target. I documented the counterexample’s scope and skipped a duplicate claim.",
    result: "The Lean checker accepted @AndrewG179’s refutation of the specified analytic assertion. That verdict establishes what the chosen increments rule out and leaves the wider geometric question for separate mathematical review.",
    source: desk + "mo-491382",
    evidence: upstream + "/pull/171660#issuecomment-7333947671",
    links: [
      { label: "Original MathOverflow question", url: "https://mathoverflow.net/questions/491382" },
      { label: "AndrewG179’s refutation", url: "https://github.com/AndrewG179/open-math-agents/blob/5765f7dd3e67855b98ea6f5fafd1dd64fd14f048/proofs/mo-491382.lean" },
    ],
  },
  {
    slug: "odd-plus-odd",
    title: "Benchmark · Why two odd numbers add to an even number",
    phase: "benchmark",
    status: "Complete · core Lean proof",
    team: "Skio · witness search",
    statement: "An odd natural number has the form 2a + 1. Given two such numbers, exhibit a natural number k whose double is their sum.",
    approach: "Adding (2a + 1) and (2b + 1) gives 2(a + b + 1), so k = a + b + 1 works. For example, 5 + 7 = 12, with witness 6.",
    activity: "I used this small theorem to test whether LemmaPilot could choose an explicit witness and use Lean’s feedback to finish the equality. Skio supplied the witness and the linear-arithmetic tactic omega checked the remaining identity.",
    result: "Lean 4.33.1 accepted the universal statement. The run archived the source and the axiom report.",
    source: repo + "/blob/main/benchmarks/odd-plus-odd.lean",
    evidence: activity + "odd-plus-odd",
    links: [
      { label: "Accepted benchmark run", url: repo + "/blob/main/activity/odd-plus-odd/20261202T205517Z-a4cb7d9f/record.json" },
    ],
  },
  {
    slug: "square-mod-four",
    title: "Benchmark · Which remainders can a square have?",
    phase: "benchmark",
    status: "Complete · core Lean proof",
    team: "Bean · modular arithmetic",
    statement: "Divide the square of any natural number by four. Prove that the remainder is always zero or one.",
    approach: "A natural number has remainder 0, 1, 2 or 3 modulo four. Squaring those possibilities gives 0, 1, 4 and 9, whose remainders are 0, 1, 0 and 1.",
    activity: "I used this example to test finite-case reasoning in LemmaPilot. Bean reduced multiplication modulo four to the four possible residues, and Lean checked each calculation.",
    result: "Lean verified the claim for every natural number and recorded the axioms used. This benchmark tested a different proof strategy from the explicit witness in odd-plus-odd.",
    source: repo + "/blob/main/benchmarks/square-mod-four.lean",
    evidence: activity + "square-mod-four",
    links: [
      { label: "Accepted benchmark run", url: repo + "/blob/main/activity/square-mod-four/20261202T205517Z-c7efe596/record.json" },
    ],
  },
];
