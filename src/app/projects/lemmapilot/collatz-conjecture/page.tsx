import { expandedCatalogueProposals } from "./expanded-catalogue-proposals";
import type { Metadata } from "next";
import Link from "next/link";
import { collatzSubmissions } from "../submissions";
import { experimentalMaps } from "./experimental-maps";

const paper = "https://sci-layer.vercel.app/articles/collatz-parity-fractals-lean-15-block-minimum";
const pdf = "https://sci-layer.vercel.app/papers/collatz-parity-fractals-lean-15-block-minimum/collatz-parity-fractals.pdf";
const archive = "https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/activity/collatz-four-blocks";
const source = "https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/activity/collatz-four-blocks";
const consolidatedPaper = "https://sci-layer.vercel.app/articles/collatz-geometry-parity-and-descent";
const consolidatedPdf = "https://sci-layer.vercel.app/papers/collatz-geometry-parity-and-descent/collatz-geometry-parity-and-descent.pdf";
const firstDescentPaper = "https://sci-layer.vercel.app/articles/collatz-fractal-energy-first-descent";
const firstDescentCode = "https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/collatz-fractal-energy-first-descent";
const h2Brief = "https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture.R2.H2.R1.H3.R2.H2.R1.H2/agent.txt";

const fractalProposals = [
  { name: "Ternary Seven-Cycle", modulus: 3, cycle: "4 → 8 → 11 → 15 → 5 → 7 → 12 → 4", pr: 241198 },
  { name: "Sierpiński triangle", modulus: 3, cycle: "4 → 8 → 5 → 4", pr: 241598 },
  { name: "Koch curve", modulus: 4, cycle: "3 → 7 → 12 → 3", pr: 241599 },
  { name: "Cantor dust", modulus: 4, cycle: "1 → 2 → 6 → 11 → 18 → 26 → 36 → 9 → 4 → 1", pr: 241600 },
  { name: "Vicsek fractal", modulus: 5, cycle: "1 → 6 → 13 → 26 → 41 → 62 → 105 → 21 → 34 → 11 → 20 → 4 → 5 → 1", pr: 241601 },
  { name: "Hexaflake", modulus: 7, cycle: "1 → 2 → 6 → 9 → 7 → 1", pr: 241603 },
  { name: "Sierpiński carpet", modulus: 8, cycle: "1 → 7 → 5 → 6 → 8 → 1", pr: 241604 },
  { name: "Three-of-four Cantor product", modulus: 9, cycle: "5 → 7 → 14 → 17 → 6 → 13 → 16 → 30 → 12 → 8 → 5", pr: 241606 },
  { name: "Pentaflake", modulus: 6, cycle: "1 → 16 → 9 → 10 → 6 → 1", pr: 241983 },
  { name: "Gosper curve", modulus: 7, cycle: "2 → 15 → 19 → 22 → 21 → 3 → 14 → 2", pr: 241984 },
  { name: "Menger sponge", modulus: 20, cycle: "46 → 66 → 72 → 54 → 86 → 78 → 46", pr: 241985 },
];

export const metadata: Metadata = {
  title: "Collatz conjecture | LemmaPilot",
  description: "Collatz parity fractals, first-descent experiments, and fractal-inspired cycle conjectures proposed on Left to Solve.",
};

export default function CollatzConjecturePage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link href="/projects/lemmapilot#top-interests" className="text-sm underline underline-offset-4">
        LemmaPilot · Top interests
      </Link>
      <div className="mt-8 max-w-3xl space-y-8 leading-7">
        <header>
          <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-6xl">Collatz conjecture</h1>
          <p className="mt-4 text-xl">From Collatz Parity Fractals to a Lean-Verified 15-Block Minimum</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ilakkuvaselvi Manoharan · Independent Researcher, Naperville, Illinois, USA ·{" "}
            <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
          </p>
          <nav aria-label="Paper and verification files" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href={paper}>SciLayer article</a>
            <a className="underline underline-offset-4" href={pdf}>Paper (PDF)</a>
            <a className="underline underline-offset-4" href={archive}>LemmaPilot verification files</a>
          </nav>
        </header>
        <section id="collatz-book" aria-labelledby="collatz-book-heading" className="rounded-xl border border-border bg-muted/35 p-5 md:p-6">
          <h2 id="collatz-book-heading" className="font-heading text-2xl font-semibold">Collatz and the Shape of a Loop</h2>
          <p className="mt-2">The expanded edition by Ilakkuvaselvi Manoharan brings together classical Collatz, 59 fractal-inspired cycle conjectures, and the LemmaPilot proofs and axiom audits.</p>
          <p className="mt-3">
            <a className="font-medium underline underline-offset-4" href="/books/collatz-and-the-shape-of-a-loop.html">Read the complete book</a>
          </p>
        </section>
        <section id="fifty-nine-fractal-cycle-entry-conjectures" aria-labelledby="fifty-nine-fractal-cycle-entry-conjectures-heading" className="scroll-mt-24">
          <h2 id="fifty-nine-fractal-cycle-entry-conjectures-heading" className="font-heading text-3xl font-semibold">59 fractal-inspired cycle conjectures</h2>
          <p className="mt-3">The expanded catalogue keeps the original 29 rules and adds 30 follow-up maps. Each designated cycle was verified, and exact arithmetic checked every positive start through 1,000,000 per rule. All universal cycle-entry claims remain open.</p>
          <nav aria-label="Expanded catalogue and evidence" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="/books/collatz-and-the-shape-of-a-loop.html#07-atlas-of-29-conjectures">Read the exact rules and audits</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/fifty-nine-fractal-cycle-entry-conjectures">Read the SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/fifty-nine-fractal-cycle-entry-conjectures">Lean source, axiom report, and audit</a>
            <a className="underline underline-offset-4" href="https://ccchallenge.org/#Manoharan2026u">CCC listing</a>
          </nav>
          {expandedCatalogueProposals.length > 0 && (
            <>
              <h3 className="mt-4 text-xl font-semibold">Follow-up Left to Solve proposals</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {expandedCatalogueProposals.map((proposal) => (
                  <li key={proposal.rule}>
                    <a className="underline underline-offset-4" href={proposal.url}>{proposal.rule}. {proposal.name}</a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
        <section id="collatz-publications" aria-labelledby="collatz-publications-heading">
          <h2 id="collatz-publications-heading" className="font-heading text-3xl font-semibold">Collatz papers and submission record</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/fifty-nine-fractal-cycle-entry-conjectures">Fifty-Nine Fractal-Inspired Collatz Cycle-Entry Conjectures</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/twenty-nine-fractal-cycle-conjectures">29 Fractal Inspired Collatz Cycle Conjectures</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/backward-collatz-fractal-descent">The Backward Collatz Fractal and the Problem of Descent</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-curvature-and-ternary-seven-cycle">Collatz Curvature and the Ternary Seven-Cycle Conjecture</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-fractal-energy-first-descent">The Collatz Parity Fractal and the First-Descent Barrier</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-geometric-descent-research-note">A Research Note on Geometric Descent for Collatz</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-geometry-parity-and-descent">Collatz Geometry, Parity, and Descent</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-parity-fractals-lean-15-block-minimum">From Collatz Parity Fractals to a Lean-Verified 15-Block Minimum</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-research-survey-and-eight-cycle-conjectures">Collatz Research Survey and Eight Fractal-Inspired Cycle Conjectures</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/seven-fractal-inspired-collatz-maps">Seven Fractal-Inspired Collatz Maps</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/three-dimensional-collatz-descent">Three Dimensional Geometry and Collatz Descent</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/three-fractal-inspired-collatz-maps">Three Fractal-Inspired Collatz Maps from the Pentaflake, Gosper Curve, and Menger Sponge</a></li>
          </ul>
          <h3 className="mt-5 font-heading text-xl font-semibold">Confirmed submissions</h3>
          <dl className="mt-2 divide-y divide-border">
            {collatzSubmissions.map(({ title, filings }) => (
              <div key={title} className="py-2">
                <dt className="font-medium">{title}</dt>
                {filings.map((filing) => <dd key={filing} className="text-sm text-muted-foreground">{filing}</dd>)}
              </div>
            ))}
          </dl>
        </section>
        <section id="twenty-nine-fractal-cycle-conjectures" aria-labelledby="twenty-nine-fractal-cycle-conjectures-heading" className="scroll-mt-24">
          <h2 id="twenty-nine-fractal-cycle-conjectures-heading" className="font-heading text-3xl font-semibold">29 fractal-inspired Collatz cycle conjectures</h2>
          <p className="mt-3">My consolidated preprint gives all 29 integer maps, their exact rules and designated cycles, and links to every Left to Solve proposal. An independent Codespaces run verified cycle entry for the first million starts per map. Universal cycle entry remains open for every rule.</p>
          <nav aria-label="29-conjecture preprint and supporting files" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/twenty-nine-fractal-cycle-conjectures">Read the SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/twenty-nine-fractal-cycle-conjectures/twenty-nine-fractal-cycle-conjectures.pdf">Paper PDF</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/twenty-nine-fractal-cycle-conjectures">Map data and exact checker</a>
          </nav>
        </section>
        <section id="cantor-cycle-entry-conjectures" aria-labelledby="cantor-cycle-entry-conjectures-heading" className="scroll-mt-24">
          <h2 id="cantor-cycle-entry-conjectures-heading" className="font-heading text-3xl font-semibold">Three Cantor cycle-entry conjectures</h2>
          <p className="mt-3">The three digit-retention constructions motivate moduli 17, 19, and 23. Every start from 1 through 1,000,000 reached its designated cycle in the Codespaces audit for each map. Universal cycle entry remains open.</p>
          <ul className="mt-4 space-y-5">
            <li>
              <h3 className="font-heading text-xl font-semibold">The 17-of-35 Cantor Cycle-Entry Conjecture</h3>
              <p>Cycle 18 → 37 → 64 → 49 → 31 → 35 → 58 → 30 → 19 → 18. The exhaustive audit ruled out positive cycles of least period at most 6.</p>
              <nav aria-label="17-of-35 Cantor paper and proposal" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/17-of-35-cantor-cycle-entry">SciLayer preprint</a>
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/17-of-35-cantor-cycle-entry/17-of-35-cantor-cycle-entry.pdf">Paper PDF</a>
                <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248273">Left to Solve proposal #248273</a>
              </nav>
            </li>
            <li>
              <h3 className="font-heading text-xl font-semibold">The 19-of-39 Cantor Cycle-Entry Conjecture</h3>
              <p>Cycle 1 → 12 → 20 → 34 → 22 → 40 → 13 → 21 → 10 → 23 → 11 → 19 → 1. The exhaustive audit ruled out positive cycles of least period at most 6.</p>
              <nav aria-label="19-of-39 Cantor paper and proposal" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/19-of-39-cantor-cycle-entry">SciLayer preprint</a>
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/19-of-39-cantor-cycle-entry/19-of-39-cantor-cycle-entry.pdf">Paper PDF</a>
                <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248275">Left to Solve proposal #248275</a>
              </nav>
            </li>
            <li>
              <h3 className="font-heading text-xl font-semibold">The 23-of-47 Cantor Cycle-Entry Conjecture</h3>
              <p>Cycle 1 → 24 → 50 → 69 → 3 → 14 → 17 → 19 → 23 → 1. The exhaustive audit ruled out positive cycles of least period at most 5.</p>
              <nav aria-label="23-of-47 Cantor paper and proposal" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/23-of-47-cantor-cycle-entry">SciLayer preprint</a>
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/23-of-47-cantor-cycle-entry/23-of-47-cantor-cycle-entry.pdf">Paper PDF</a>
                <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248283">Left to Solve proposal #248283</a>
              </nav>
            </li>
          </ul>
        </section>
        <section id="new-cycle-entry-conjectures" aria-labelledby="new-cycle-entry-conjectures-heading" className="scroll-mt-24">
          <h2 id="new-cycle-entry-conjectures-heading" className="font-heading text-3xl font-semibold">Quadratic Koch and revised Peano cycle-entry conjectures</h2>
          <p className="mt-3">I propose two new residue-affine maps. Every start from 1 through 1,000,000 reached the designated cycle for its map in the Codespaces audit. Universal entry remains open for both maps.</p>
          <ul className="mt-4 space-y-5">
            <li>
              <h3 className="font-heading text-xl font-semibold">The Quadratic Koch Cycle-Entry Conjecture</h3>
              <p>Cycle 1 → 7 → 12 → 15 → 3 → 5 → 1. The cycle audit found no competing positive cycles of least period at most 10.</p>
              <nav aria-label="Quadratic Koch paper and proposal" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/quadratic-koch-cycle-entry">SciLayer preprint</a>
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/quadratic-koch-cycle-entry/quadratic-koch-cycle-entry.pdf">Paper PDF</a>
                <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248191">Left to Solve proposal #248191</a>
              </nav>
            </li>
            <li>
              <h3 className="font-heading text-xl font-semibold">The Revised Peano Cycle-Entry Conjecture</h3>
              <p>Cycle 2 → 13 → 10 → 22 → 17 → 11 → 18 → 2. The cycle audit found no competing positive cycles of least period at most 8.</p>
              <nav aria-label="Revised Peano paper and proposal" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/revised-peano-cycle-entry">SciLayer preprint</a>
                <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/revised-peano-cycle-entry/revised-peano-cycle-entry.pdf">Paper PDF</a>
                <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248192">Left to Solve proposal #248192</a>
              </nav>
            </li>
          </ul>
        </section>
        <section id="twelve-fractal-collatz-maps" aria-labelledby="twelve-fractal-collatz-maps-heading">
          <h2 id="twelve-fractal-collatz-maps-heading" className="font-heading text-3xl font-semibold">Twelve Fractal-Inspired Collatz-Type Maps</h2>
          <p className="mt-3">I give twelve residue-affine maps and conjecture that every positive start enters the designated cycle for its map. Six cycles contain 1. Each of the six cycles that omit 1 supplies an explicit counterexample to universal hitting of 1 for its map.</p>
          <p className="mt-3">The audit verifies every start through one million per map and excludes competing positive cycles of least period at most six. All twelve universal cycle-entry conjectures remain open. The preprint is available on SciLayer and Zenodo, and the reproducibility archive is available on Zenodo.</p>
          <nav aria-label="Twelve-map preprint and submission" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25028717">Read the preprint and download the audit</a>
            <a className="underline underline-offset-4" href="https://ccchallenge.org/#Manoharan2026c">Collatz Conjecture Challenge listing</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/twelve-fractal-inspired-collatz-type-maps">Read the SciLayer preprint</a>
          </nav>
        </section>
        <section id="three-fractal-inspired-maps" aria-labelledby="three-fractal-inspired-maps-heading">
          <h2 id="three-fractal-inspired-maps-heading" className="font-heading text-3xl font-semibold">Three More Fractal-Inspired Collatz Maps</h2>
          <p className="mt-3">The pentaflake, Gosper curve, and Menger sponge suggest maps with six, seven, and twenty residue branches. Their designated cycles have periods five, seven, and six. I conjecture that every positive start enters the designated cycle for its map.</p>
          <p className="mt-3">Exact simulations reached the designated cycle from every start through one million per rule. A separate exhaustive calculation rules out positive cycles of periods one through four. Each map still admits arbitrarily long initial growth.</p>
          <nav aria-label="Three-map paper and verification" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/three-fractal-inspired-collatz-maps">Read the SciLayer paper</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/three-fractal-inspired-collatz-maps/three-fractal-inspired-collatz-maps.pdf">Download the paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/three-fractal-inspired-collatz-maps">Simulation code and exact results</a>
            <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25027285">Zenodo archive and DOI</a>
            <a className="underline underline-offset-4" href="https://ccchallenge.org/#Manoharan2026b">Collatz Conjecture Challenge listing</a>
          </nav>
          <a className="mt-4 inline-block underline underline-offset-4" href="#fractal-cycle-proposals">Find the three proposal PRs in the index</a>
        </section>
        <section id="eight-cycle-survey" aria-labelledby="eight-cycle-survey-heading">
          <h2 id="eight-cycle-survey-heading" className="font-heading text-3xl font-semibold">Collatz Research Survey and Eight Fractal-Inspired Cycle Conjectures</h2>
          <p className="mt-3">This survey records my eight fractal-inspired rules, exact cycles, and Left to Solve proposals. It also connects the curvature tests, backward tree, parity sieve, Lean-checked 15-block minimum, and first-descent work. A companion audit checks the exact affine return around each of the eight cycles.</p>
          <nav aria-label="Collatz survey and verification" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-research-survey-and-eight-cycle-conjectures">Read the SciLayer survey</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/collatz-research-survey-and-eight-cycle-conjectures/collatz-research-survey-and-eight-cycle-conjectures.pdf">Download the paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/collatz-research-survey-and-eight-cycle-conjectures">Cycle audit and source</a>
            <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25025763">Zenodo DOI</a>
            <a className="underline underline-offset-4" href="https://ccchallenge.org/#Manoharan2026">Collatz Conjecture Challenge listing</a>
          </nav>
        </section>
        <section id="ternary-seven-cycle" aria-labelledby="ternary-seven-cycle-heading">
          <h2 id="ternary-seven-cycle-heading" className="font-heading text-3xl font-semibold">Collatz Curvature and the Ternary Seven-Cycle Conjecture</h2>
          <p className="mt-3">I started by asking whether measuring how a Collatz curve bends could explain why integer trajectories reach 1. I calculated the exact curvature of a smooth graph that passes through every Collatz update. A second graph preserves those same values and slopes while making the curvature zero at every integer. The exact one-half scale comes from something else: each parity step halves the diameter of a branch in the 2-adic metric.</p>
          <p className="mt-3">I then used a three-way, one-third refinement to design a new integer rule. For remainders 0, 1, and 2 modulo 3, the rule uses n/3, (4n + 8)/3, and (4n + 1)/3, respectively. It has the exact loop 4 → 8 → 11 → 15 → 5 → 7 → 12 → 4. Every start from 1 through 1,000,000 reached the loop, and exact enumeration found no other positive cycle of period at most 12.</p>
          <p className="mt-3">The Ternary Seven-Cycle Conjecture asks whether every positive integer reaches that loop. The paper also proves that some starts grow for arbitrarily many initial steps, so a proof must account for long growth before descent.</p>
          <nav aria-label="Ternary seven-cycle paper and experiments" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/collatz-curvature-and-ternary-seven-cycle">Read the SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/collatz-curvature-and-ternary-seven-cycle/collatz-curvature-and-ternary-seven-cycle.pdf">Download the paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/collatz-curvature-and-ternary-seven-cycle">Simulation code and results</a>
            <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25014267">Zenodo DOI</a>
            <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/241198">Left to Solve proposal #241198</a>
          </nav>
        </section>
        <section id="seven-fractal-inspired-maps" aria-labelledby="seven-fractal-inspired-maps-heading">
          <h2 id="seven-fractal-inspired-maps-heading" className="font-heading text-3xl font-semibold">Seven Fractal-Inspired Collatz Maps</h2>
          <p className="mt-3">I used the numbers of branches in the Sierpiński triangle, Koch curve, Cantor dust, Vicsek fractal, hexaflake, Sierpiński carpet, and a Cantor product to choose moduli for seven integer maps. The two four-branch rules have the same arithmetic refinement scale of one-quarter and exact cycles of lengths three and nine. The branch coefficients determine the cycle.</p>
          <p className="mt-3">The paper gives each rule explicitly. Every start from 1 through 1,000,000 entered the designated cycle for each map. An exhaustive search of 1,066,260 residue words found no other positive cycle of period at most six. The exact rules fall within the established Matthews–Watts family, and the literature search found no exact match in the sources examined. Universal entry remains conjectural for each rule.</p>
          <nav aria-label="Seven fractal-inspired maps paper and results" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/seven-fractal-inspired-collatz-maps">Read the SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/seven-fractal-inspired-collatz-maps/seven-fractal-inspired-collatz-maps.pdf">Download the paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/seven-fractal-inspired-collatz-maps">Simulation code and results</a>
            <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25025064">Zenodo DOI</a>
          </nav>
        </section>
        <section id="fractal-cycle-proposals" aria-labelledby="fractal-cycle-proposals-heading" className="scroll-mt-24">
          <h2 id="fractal-cycle-proposals-heading" className="font-heading text-3xl font-semibold">Eleven fractal-inspired cycle conjectures</h2>
          <p className="mt-3">The eight proposals from the survey and the three later maps each ask whether every positive integer reaches the cycle shown. The pull requests link to the exact rules and supporting evidence.</p>
          <ul className="mt-3 divide-y divide-border">
            {fractalProposals.map(({ name, modulus, cycle, pr }) => (
              <li key={pr} className="py-3">
                <a className="font-medium underline underline-offset-4" href={`https://github.com/lefttosolve2/open-math-agents/pull/${pr}`}>
                  {name} · Left to Solve #{pr}
                </a>
                <p className="text-sm text-muted-foreground">Modulo {modulus}. Cycle {cycle}.</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="experimental-cycle-conjectures" aria-labelledby="experimental-cycle-conjectures-heading" className="scroll-mt-24">
          <h2 id="experimental-cycle-conjectures-heading" className="font-heading text-3xl font-semibold">Six experimental cycle conjectures</h2>
          <p className="mt-3">These candidate maps use the number of pieces in a recursive construction as the modulus. Writing n = mq + r, the next integer is a[r]q + b[r]. Each conjecture asks whether every positive start reaches its designated cycle.</p>
          <p className="mt-3">Exact integer checks reached the designated cycle from every start through 1,000,000 per map. Universal entry and originality of the exact rules remain to be established.</p>
          <ul className="mt-3 divide-y divide-border">
            {experimentalMaps.map(({ name, a, b, cycle }) => (
              <li key={name} className="space-y-1 py-3">
                <h3 className="font-medium">{name} · modulo {a.length}</h3>
                <p className="text-sm">Cycle {[...cycle, cycle[0]].join(" → ")}</p>
                <p className="break-words text-sm text-muted-foreground">a = ({a.join(", ")}) · b = ({b.join(", ")})</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="parity-fractal-first-descent" aria-labelledby="parity-fractal-first-descent-heading">
          <h2 id="parity-fractal-first-descent-heading" className="font-heading text-3xl font-semibold">The Collatz Parity Fractal and the First-Descent Barrier</h2>
          <p className="mt-3">Each even or odd shortcut step refines the allowable starting values into one of two classes at half the previous 2-adic scale. My SciLayer preprint uses exact arithmetic to track the smallest start in each class that has stayed at or above its initial value. If that minimum ever settles along an infinite surviving branch, the same positive integer survives every step. Proving that all branch minima grow without bound is equivalent to proving Collatz.</p>
          <p className="mt-3">The paper’s simulation checked every start from 2 through 1,000,000 and cross-checked parity-tree counts through depth 24. Its longest delay was 176 shortcut steps, starting at 626,331. In a follow-up scan through 5,000,000, the smallest start still alive at depths 183 through 223 was 1,126,015. By depth 224 every start in that test range had dropped below itself.</p>
          <p className="mt-3">The follow-up rules out stabilization for two classes of branches. An expanding parity block repeated indefinitely forces its least start to grow by a divisibility bound. A branch with slowly growing multiplier spread also cannot come from a positive integer. Counting overlapping parity windows forces the cumulative multiplier spread to grow. A separate bound on the additive correction shows that for a nonrepeating positive orbit, the largest cumulative multiplier by depth K must grow at least on the order of K<sup>8/9</sup>, with a constant depending on the start.</p>
          <p className="mt-3">The remaining proof needs to handle nontrivial cycles and aperiodic paths with wider multiplier excursions. A falling share of surviving classes gives information across starts. A proof needs to exclude survival for each fixed start.</p>
          <nav aria-label="Parity fractal preprint and follow-up" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href={firstDescentPaper}>Read the SciLayer preprint</a>
            <a className="underline underline-offset-4" href={firstDescentCode}>Simulation and exact results</a>
            <a className="underline underline-offset-4" href="/lemmapilot/collatz-notes/first-descent-branch-followup.txt">Read the proof attempt</a>
            <a className="underline underline-offset-4" href="/lemmapilot/collatz-notes/envelope.json">Extended scan data</a>
          </nav>
        </section>
        <section id="consolidated-paper" aria-labelledby="consolidated-paper-heading">
          <h2 id="consolidated-paper-heading" className="font-heading text-3xl font-semibold">Collatz Geometry, Parity, and Descent</h2>
          <p className="mt-3">I collected my Collatz papers, drafts, and Left to Solve notes in one 31-page preprint. It starts with my question about geometry and the backward tree, then follows the arithmetic through residue-class descent certificates, arbitrarily long plateaus in the sieve, and a test that uses the odd-step count to certify descent.</p>
          <p className="mt-3">The paper explains how Lean verified 53,348,784,896,091 as the least starting value for fifteen aligned blocks from a particular four-block family. It also covers a separate Left to Solve parity-count problem, where every fixed step cutoff misses some eligible starts. The appendices preserve the notes and point to the code and proof audits. Collatz remains open.</p>
          <nav aria-label="Consolidated Collatz paper" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href={consolidatedPaper}>Read the preprint on SciLayer</a>
            <a className="underline underline-offset-4" href={consolidatedPdf}>Download the full paper (PDF)</a>
          </nav>
        </section>
        <section id="h2-progress" aria-labelledby="h2-progress-heading">
          <h2 id="h2-progress-heading" className="font-heading text-3xl font-semibold">Progress on the Left to Solve H2 parity step</h2>
          <p className="mt-2 text-sm text-muted-foreground">December 8, 2026 · H2 remains open</p>
          <p className="mt-3">I used the parity tree to study when a Collatz orbit accumulates enough even steps to satisfy H2. The count starts at the shifted value (3n+1)/2. After any shortcut prefix, Lean verified an input-dependent bound that applies when the next odd run is followed by enough halvings to clear the accumulated deficit.</p>
          <p className="mt-3">Lean also verified that a 19-standard-step prefix meets the H2 inequality for every eligible start n congruent to 33,023 modulo 8,192. An exact scan found witnesses for all 37,365 eligible starts from 32,768 up to, but excluding, 2<sup>20</sup>. The latest first witness in the scan took 296 standard steps.</p>
          <p className="mt-3">The same parity tree explains why a fixed number of runs cannot settle H2. Eligible inputs can start with arbitrarily many repetitions of <code>110</code>, two odd shortcut inputs followed by an even one. Each block increases the deficit. The open step is to prove that every eligible orbit eventually clears it.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href={h2Brief}>Left to Solve · progress note #2004239</a>
        </section>
        <section id="research-thread" aria-labelledby="research-thread-heading">
          <h2 id="research-thread-heading" className="font-heading text-3xl font-semibold">How I explored Collatz</h2>
          <ol className="mt-4 divide-y">
            <li className="space-y-3 pb-4">
              <p>I saw the animation from @GuillaumeAIinSF - a simple demonstration of Collatz Conjecture</p>
              <p>As soon as I saw it I just knew.</p>
              <p>Fractals! Limitations of 3D space.</p>
            </li>
            <li className="py-4">
              <p><strong>2/18</strong> Could the repeating shape explain why Collatz numbers come back down? Could the 3 in 3n+1 have anything to do with three-dimensional space? I could draw the same tree in different dimensions. The repetition gave me something I could test in the arithmetic.</p>
            </li>
            <li className="py-4">
              <p><strong>3/18</strong> I started at 1 and ran Collatz backward. This makes a tree of the numbers that reach 1. To prove every positive integer is in the tree, it would be enough to show that every start greater than 1 eventually falls below itself. Then I could keep applying the same argument.</p>
            </li>
            <li className="py-4">
              <p><strong>4/18</strong> The backward branches repeat locally. But I found pairs of starting points that agree modulo any fixed modulus and still disagree later about whether the same backward moves are allowed. A residue label can tell me what happens nearby. Deeper branches can require more digits.</p>
            </li>
            <li className="py-4">
              <p><strong>5/18</strong> Then I looked at the odd/even choices going forward. I used the shortcut rule: halve an even number, and send an odd number to (3n+1)/2. Each new choice splits the possible starting numbers into two classes. That gives another tree, one bit at a time.</p>
            </li>
            <li className="py-4">
              <p><strong>6/18</strong> Follow one branch and watch its smallest nonnegative starting value. Each new bit leaves that value where it is or makes it jump. The branch comes from a positive integer exactly when the value eventually settles at that integer. Could I force the jumps to keep coming?</p>
            </li>
            <li className="py-4">
              <p><strong>7/18</strong> I counted odd steps. An orbit that never repeats and never falls below its start needs a long-run odd fraction of at least about 63.1%. A positive cycle needs an odd fraction below that threshold. Could the order of the odd steps tell me more than the count?</p>
            </li>
            <li className="py-4">
              <p><strong>8/18</strong> Long repeats of an expanding block like <code>110</code> let me rule out some branches. I also used the Thue–Morse sequence to build branches that keep jumping without long repeats. In that construction I choose the next block. In an actual orbit, the arithmetic chooses it.</p>
            </li>
            <li className="py-4">
              <p><strong>9/18</strong> I focused on four five-step blocks: <code>11110</code>, <code>11101</code>, <code>11011</code>, <code>10111</code>. Each has four odd steps. The start modulo 32 tells me which block comes next. The endpoint modulo 81 tells me which block just happened. I could read the same path from either end.</p>
            </li>
            <li className="py-4">
              <p><strong>10/18</strong> Every finite string of those blocks occurs for some positive start. Counting the possible starts gives a stronger restriction: at most 4X^(2/5) integers up to X could stay in the family forever. I could also show that sorting by smallest start gives the same order as sorting by endpoint.</p>
            </li>
            <li className="py-4">
              <p><strong>11/18</strong> Then I asked a finite question. What is the smallest start whose first 15 aligned blocks all come from those four? <strong>Lean verified 53,348,784,896,091.</strong> It checked that this number works and used 1,024 subtree certificates to rule out every smaller start.</p>
            </li>
            <li className="py-4">
              <p><strong>12/18</strong> Lean also checked the four block formulas, the bounds on their accumulated offsets, the endpoint ordering, and the rules for extending a branch and pruning the search. For the backward tree, it checked the inverse branches and the equivalence between full coverage and universal descent.</p>
            </li>
            <li className="py-4">
              <p><strong>13/18</strong> I built a sieve that keeps refining classes of starts. If the smallest member greater than 1 drops below itself at a given step, that same step works for the whole class. Lean checked the rule and proved that a surviving branch with bounded representatives would give a start that never descends.</p>
            </li>
            <li className="py-4">
              <p><strong>14/18</strong> Could a surviving branch be forced to jump within a fixed number of steps? Lean verified arbitrarily long stretches where the smallest start stays the same and the orbit still hasn’t descended. I also developed a test that uses the start and its odd-step count to certify descent.</p>
            </li>
            <li className="py-4">
              <p><strong>15/18</strong> Lean verified that test. If a start reaches 1 in h shortcut steps, the test succeeds by 11h. For 27, Lean checked that the first drop comes at step 59 and the test fires at step 65. Showing the test eventually succeeds for every start is equivalent to proving convergence.</p>
            </li>
            <li className="py-4">
              <p><strong>16/18</strong> In a related parity-count problem, Lean verified that every fixed cutoff misses some allowed starts. It also checked a conditional bound that depends on the input, a whole progression that qualifies at step 39, and an example whose first qualifying prefix takes 446 standard steps.</p>
            </li>
            <li className="py-4">
              <p><strong>17/18</strong> I ran an exact-integer scan of 4,096 consecutive starts beginning at 2^73+1. All reached 1. The longest trip took 872 standard steps. Lean separately checked that the first start reaches 1 in 567 standard steps.</p>
            </li>
            <li className="py-4">
              <p><strong>18/18</strong> I started by asking whether a fractal could explain why Collatz comes back down. Now I can ask it in arithmetic: can an infinite surviving branch settle on a positive integer greater than 1? The 15-block minimum gives an exact finite answer. The infinite question is still open.</p>
            </li>
          </ol>
          <nav aria-label="Thread sources" className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href={paper}>Parity-fractal preprint</a>
            <a className="underline underline-offset-4" href={archive}>Lean proofs and certificate checker</a>
          </nav>
        </section>
        <section id="papers-and-notes" aria-labelledby="papers-and-notes-heading">
          <h2 id="papers-and-notes-heading" className="font-heading text-3xl font-semibold">Collatz papers and research notes</h2>
          <div className="mt-4 divide-y">
            <article className="space-y-2 pb-4">
              <h3 className="text-xl font-semibold">From Collatz Parity Fractals to a Lean-Verified 15-Block Minimum</h3>
              <p>Covers posts 5–12 and the finite result in post 18. It traces the binary parity tree, residue jumps, odd-step density, and the repeated-block and Thue–Morse constructions. It then explains the input and endpoint congruences for the four-block family and the Lean proof that 53,348,784,896,091 is the smallest start for 15 aligned blocks.</p>
              <p className="text-sm text-muted-foreground">Posted on SciLayer. Preprints.org received it as Technical Note 248997 and declined it for posting.</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li><a className="underline underline-offset-4" href={paper}>SciLayer preprint</a></li>
                <li><a className="underline underline-offset-4" href={pdf}>Paper (PDF)</a></li>
                <li><a className="underline underline-offset-4" href={archive}>Lean proofs and certificate checker</a></li>
              </ul>
            </article>
            <article className="space-y-2 py-4">
              <h3 className="text-xl font-semibold">The Backward Collatz Fractal and the Problem of Descent</h3>
              <p>Covers posts 2–4, the backward-tree results in post 12, posts 13–15, and posts 17–18. It develops the inverse tree and the limits of fixed residue labels, then studies residue-class descent certificates, arbitrarily long plateaus, and the odd-step exit test. It records the scan of 4,096 starts above 2<sup>73</sup> and the first start’s Lean-checked 567-step path to 1.</p>
              <p className="text-sm text-muted-foreground">Version 4 is posted on SciLayer. Preprints.org confirmed receipt as Technical Note 249275.</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/backward-collatz-fractal-descent">SciLayer preprint</a></li>
                <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/backward-collatz-fractal-descent/backward-collatz.pdf">Paper (PDF)</a></li>
                <li><a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/backward-collatz-fractal-descent">Lean proofs and scan files</a></li>
              </ul>
            </article>
            <article className="space-y-2 py-4">
              <h3 className="text-xl font-semibold">Three Dimensional Geometry and Collatz Descent</h3>
              <p>Covers the geometric questions in posts 2–4. It proves that an integer-valued geometric rank that eventually decreases for every start above 1 would imply convergence. It also shows why fixed residue labels fail at arbitrary inverse depth and why a uniform step cutoff cannot guarantee strict descent.</p>
              <p className="text-sm text-muted-foreground">An earlier version is posted on SciLayer. Preprints.org declined Technical Note 249041 for posting. The American Mathematical Monthly confirmed receipt of the manuscript.</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/three-dimensional-collatz-descent">SciLayer preprint</a></li>
              </ul>
            </article>
            <article id="parity-count-notes" className="space-y-2 py-4">
              <h3 className="text-xl font-semibold">Left to Solve notes for post 16</h3>
              <ul className="list-disc space-y-2 pl-6">
                <li><a className="underline underline-offset-4" href="/lemmapilot/collatz-notes/finite-depth.txt">Finite-depth obstruction</a> · Lean verified that every fixed standard-step cutoff misses some starts allowed by the specified residue conditions.</li>
                <li><a className="underline underline-offset-4" href="/lemmapilot/collatz-notes/input-dependent-bounds.txt">Input-dependent bounds</a> · Lean verified a conditional bound, a whole progression that qualifies at step 39, and a start whose first qualifying prefix takes 446 standard steps.</li>
              </ul>
              <a className="inline-block underline underline-offset-4" href="https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture.R2.H2.R2.H2.R1.H1/agent.txt">Left to Solve problem brief</a>
            </article>
          </div>
        </section>
        <section id="backward-fractal" aria-labelledby="backward-heading">
          <h2 id="backward-heading" className="font-heading text-3xl font-semibold">The backward Collatz fractal</h2>
          <p className="mt-3">Can the geometry of a repeating tree explain why every Collatz orbit eventually drops below where it started? The inverse tree gives that question a precise form. Start at 1, double each vertex, and add its odd predecessor (m−1)/3 when m is 4 modulo 6. Omit the return edge from 4 to 1 to display first-arrival paths. Radius shows reverse depth, and angles fit the branches on the page.</p>
          <a className="mt-4 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html">Open the interactive tree and orbit simulation</a>
          <iframe title="Interactive backward Collatz tree and exact forward orbit simulation" src="/lemmapilot/collatz-geometry.html" loading="lazy" className="mt-3 h-[780px] w-full rounded-xl border" />
          <h3 className="mt-6 text-xl font-semibold">Where repetition breaks</h3>
          <p className="mt-3">Along a doubling ray, the odd-predecessor rule repeats according to the residue modulo 3. But each inverse division by 3 consumes a digit of that residue information. Two doublings followed by one odd inverse step give B(m) = (4m−1)/3, legal exactly when m is 1 modulo 3. The starts 1 + 2·3<sup>r</sup> and 1 + 2·3<sup>r+1</sup> agree modulo 2·3<sup>r</sup> and follow that same inverse word r times. The next repetition is legal only for the second start. The paper extends this obstruction to any fixed modulus.</p>
          <h3 className="mt-6 text-xl font-semibold">What a geometric proof would need</h3>
          <p className="mt-3">Complete coverage of the backward tree is equivalent to every n &gt; 1 eventually visiting a smaller positive integer. Strong induction then takes that smaller value to 1. A fixed inspection horizon cannot suffice. Starting from 2<sup>r</sup>−1 gives at least 2r standard steps without a strict descent. A geometric proof needs a mechanism that forces descent after a number of steps that can grow with the input. The multiplier three governs the arithmetic, and a link to physical dimensions would require a model that derives the rule from spatial geometry.</p>
          <h3 className="mt-6 text-xl font-semibold">Experiment above 2<sup>73</sup></h3>
          <p className="mt-3">All 4,096 consecutive starts from 9,444,732,965,739,290,427,393 through 9,444,732,965,739,290,431,488 reached 1 under exact integer iteration. The longest run took 872 standard steps. The latest first descent occurred at step 171. The explorer includes presets for these runs and shows what the orbit does before it descends. The interval sits beyond the reported range of the newer path-record search and Bařina’s published bound.</p>
          <h3 className="mt-6 text-xl font-semibold">Variable-length residue certificates</h3>
          <p className="mt-3">Every shortcut parity prefix fixes the affine update on a class modulo 2<sup>k</sup>. If the smallest member greater than 1 descends, every larger member of that class descends at the same step. The simulation now builds that certificate for any entered start and displays how many classes the sieve has yet to resolve. All 4,096 frontier starts received certificates using 1 to 105 parity bits, with no extra bits needed beyond their first descending parity prefix.</p>
          <p className="mt-3">At depth 24, 286,581 of 16,777,216 classes still survive. The all-odd branch survives at every depth but its least representative grows without bound. Lean verifies that a bounded surviving chain would instead produce one positive integer greater than 1 that never descends. Ruling out every bounded surviving chain would close the argument.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#residue-descent">Inspect a residue certificate</a>
          <h3 className="mt-6 text-xl font-semibold">Why a fixed jump window fails</h3>
          <p className="mt-3">Lean verifies that for every m ≥ 1, the start 2<sup>2m</sup>−1 is the same least representative of a surviving class at every depth from 2m through 3m. The sieve can therefore stay at one representative for arbitrarily many refinements even after that representative is fully visible. Exact simulation tested 256 examples. Proving every infinite surviving branch eventually leaves every fixed representative remains open.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#surviving-plateaus">Explore surviving plateaus</a>
          <h3 className="mt-6 text-xl font-semibold">An exit bound from the odd-step count</h3>
          <p className="mt-3">For a least representative n and a prefix of k shortcut steps containing a odd steps, Lean verifies that (3n+1)<sup>a</sup> &lt; 2<sup>k</sup>n<sup>a</sup> forces descent by step k. Every class at depth k or deeper with least representative n then fails the survival test. The exact test succeeded on all 4,096 frontier starts, all 256 plateau starts, and all 9,999 starts from 2 through 10,000. Proving that the inequality eventually holds for every n remains open.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#odd-step-budget">Compare the exit bound with actual descent</a>
          <h3 className="mt-6 text-xl font-semibold">Lean verification</h3>
          <p className="mt-3">Lean 4.33.1 checked the inverse-branch formula, tree membership equivalence, equivalence of universal descent and coverage, and the local residue identities. It also kernel-checked that the first tested start reaches 1 at step 567, with no axioms in that certificate. The other endpoints and the scan statistics come from the exact-integer program. The conjecture remains open.</p>
          <nav aria-label="Backward Collatz paper and code" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/backward-collatz-fractal-descent">SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/backward-collatz-fractal-descent/backward-collatz.pdf">Paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/backward-collatz-fractal-descent">Lean proof and scan files</a>
            <a className="underline underline-offset-4" href="https://collatz.talonsystems.no/">Path-record search</a>
          </nav>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">The fractal idea</h2>
          <p className="mt-3">The Collatz conjecture asks whether every positive integer eventually reaches 1. The shortcut map divides an even input by 2 and sends an odd input n to (3n+1)/2. Each finite sequence of k odd and even choices selects one residue class modulo 2<sup>k</sup>. Each additional choice splits that class in two, forming a Cantor-like tree.</p>
          <p className="mt-3">A branch represents a positive integer only if its least nonnegative representatives eventually stabilize at that integer. The paper follows attempts to force residue jumps using odd-step density and repeated-block divisibility, then studies a finite family using congruences at both ends of an orbit segment.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">The four-block search</h2>
          <p className="mt-3">The allowed five-step blocks are <code>11110</code>, <code>11101</code>, <code>11011</code>, and <code>10111</code>, with 1 denoting an odd step. Each block advances x to (81x+C)/32. The four values of C select distinct input residues modulo 32 and terminal residues modulo 81. After m blocks, the terminal residues and the starting representatives have the same ordering within their canonical ranges.</p>
          <p className="mt-3">A search lifts one residue class at a time. Its starting representative can only increase, so a branch can be pruned as soon as its representative reaches the cutoff. Splitting after five blocks gives 1,024 independent subtrees, checked in 64 Lean modules.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">Exactly what Lean verified</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>The four affine updates for actual shortcut iterates, the offset bounds, and the terminal-residue ordering and canonical-range lemmas.</li>
            <li>The residue-lifting rule and soundness of the pruned search, every subtree certificate, and their combined lower bound for all starts that follow the family for 15 blocks.</li>
            <li>The witness at <strong>53,348,784,896,091</strong>. Together with the lower bound, it proves this is the exact least starting value whose first 15 aligned blocks belong to the family.</li>
          </ul>
          <p className="mt-3">The exact theorem’s Lean 4.33.1 axiom audit lists <code>propext</code>, <code>Classical.choice</code>, and <code>Quot.sound</code>. Whether any positive start can remain in the family forever remains open, as does the Collatz conjecture.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <li><a className="underline underline-offset-4" href={source + "/CollatzFourBlocksCertificates.lean"}>Exact theorem</a></li>
            <li><a className="underline underline-offset-4" href={source + "/CollatzFourBlocks.lean"}>Search soundness and arithmetic</a></li>
            <li><a className="underline underline-offset-4" href={source + "/collatz_check_certificates.sh"}>Reproduction script</a></li>
            <li><a className="underline underline-offset-4" href="https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture/agent.txt">Left to Solve · note #1740179</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
