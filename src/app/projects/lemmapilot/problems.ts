export const base = "/projects/lemmapilot";
export const repo = "https://github.com/ilakkmanoharan/LemmaPilot";

export const problems = [
  {
    slug: "odd-plus-odd",
    title: "The sum of two odd numbers is even",
    status: "Current · Lean check pending",
    team: "Skio · witness search",
    statement: "For natural numbers a and b, find k such that (2a + 1) + (2b + 1) = 2k.",
    approach: "Choose k = a + b + 1. Normalize the polynomial with ring or close the linear equality with omega.",
    activity: "Skio derived the witness and supplied two tactics. The first local runner invocation reported that Lake was unavailable.",
    result: "A direct algebraic proof and a Lean candidate are available.",
    source: repo + "/blob/main/benchmarks/odd-plus-odd.lean",
  },
  {
    slug: "square-mod-four",
    title: "Squares modulo four",
    status: "Benchmark · Lean check pending",
    team: "Bean · modular arithmetic",
    statement: "Every natural number square has remainder 0 or 1 modulo 4.",
    approach: "Reduce n modulo 4, enumerate the four possible residues, then compute their squares.",
    activity: "Bean supplied a Lean candidate using Nat.mul_mod and interval_cases. The first local runner invocation reported that Lake was unavailable.",
    result: "The four residues yield 0, 1, 0 and 1. Lean verification is pending.",
    source: repo + "/blob/main/benchmarks/square-mod-four.lean",
  },
  {
    slug: "oeis-a026225",
    title: "Record values in Kimberling’s permutation",
    status: "Upcoming · replay candidate",
    team: "Skio · proof decomposition",
    statement: "Investigate the relation between the record values in Kimberling’s permutation and positive integers whose first nonzero ternary digit is 1.",
    approach: "Prove the ternary characterization independently. Then derive which terms become records from the permutation construction.",
    activity: "Skio identified the record-value claim and found evidence of an existing accepted result. The exact platform statement and verdict will be reconciled before any platform work.",
    result: "Preliminary proof analysis is archived in the repository.",
    source: "https://lefttosolve.com/p/oeis-a026225",
  },
  {
    slug: "oeis-a000182",
    title: "Tangent numbers modulo integers",
    status: "Upcoming · replay candidate",
    team: "Bean · recurrence and residues",
    statement: "Investigate eventual periodicity of tangent numbers modulo k and related congruences for odd primes.",
    approach: "Use integer derivative polynomials and study the induced recurrence over finite residue rings. Establish the prime-power case before combining moduli.",
    activity: "Bean found an accepted platform proof awaiting statement review and identified a derivative-polynomial approach for independent replay.",
    result: "The broader periodicity claim remains outside LemmaPilot’s verified results.",
    source: "https://lefttosolve.com/p/oeis-a000182",
  },
];
