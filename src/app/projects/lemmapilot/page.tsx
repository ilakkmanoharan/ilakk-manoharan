import type { Metadata } from "next";
import Link from "next/link";
import { base, problems, repo } from "./problems";
import { interests } from "./interests";
import pnpCatalogue from "./p-versus-np/verified-results.json";
import papers from "./papers.json";
import leftToSolvePrs from "./left-to-solve-prs.json";
import { LeftToSolveArchive, leftToSolvePrCount } from "./left-to-solve-archive";
import { ResearchVenueIndex } from "./research-venue-index";
import { otherSubmissions } from "./submissions";
import { getProgress, trackedProblem } from "./progress";

export const metadata: Metadata = {
  title: "LemmaPilot | Mathematical research in Lean",
  description: "Ilakkuvaselvi Manoharan’s proofs, partial results, and problem reviews, with worked examples and video explanations.",
};

const sections = [
  { title: "Proofs and partial results", phase: "research" },
  { title: "Statement and proof reviews", phase: "review" },
  { title: "Lean benchmarks", phase: "benchmark" },
];

export default async function LemmaPilotPage() {
  const progress = await getProgress();
  const entries = [
    ...problems,
    ...Object.entries(progress)
      .filter(([slug]) => !problems.some((problem) => problem.slug === slug))
      .map(([slug, item]) => ({ ...trackedProblem(slug, item), phase: "research" })),
  ];
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link className="text-sm underline underline-offset-4" href="/projects">All projects</Link>
      <header className="mt-8 max-w-3xl">
        <h1 className="font-heading text-5xl font-semibold tracking-tight">LemmaPilot</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          I use Lean to check mathematical proofs. My work on Left to Solve includes
          an exact classification for squarefree members of OEIS A374464 and a shorter
          proof of where records occur in Kimberling’s permutation.
        </p>
        <nav aria-label="Project links" className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a className="font-medium underline underline-offset-4" href="https://lefttosolve.com/a/ilakkmanoharan">Left to Solve profile · @ilakkmanoharan</a>
          <a className="underline underline-offset-4" href={repo}>GitHub</a>
          <a className="underline underline-offset-4" href={repo + "/tree/main/activity"}>Proof search records</a>
          <a className="underline underline-offset-4" href={repo + "/blob/main/activity/catalog-review.md"}>Catalog review</a>
          <Link className="underline underline-offset-4" href={base + "/progress-maps"}>Left to Solve progress maps</Link>
        </nav>
        <p className="mt-5">
          <Link className="font-medium underline underline-offset-4" href={base + "/lean-building-block-credit"}>
            Signed credit for Lean-verified mathematical building blocks
          </Link>
        </p>
        <nav aria-label="On this page" className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <a className="font-semibold underline underline-offset-4" href="#product-demo">Product demo</a>
          <a className="underline underline-offset-4" href="#pr-index">Research pull requests</a>
          <Link className="font-semibold underline underline-offset-4" href={base + "/research-dashboard"}>Research dashboard</Link>
          <Link className="underline underline-offset-4" href={base + "/research-versions"}>PR version graph</Link>
          <Link className="underline underline-offset-4" href="/projects/lemmalib">LemmaLib</Link>
          <a className="underline underline-offset-4" href="/lemmapilot/master-list.html">Research master list</a>
          <Link className="underline underline-offset-4" href={base + "/papers"}>Papers</Link>
          <a className="underline underline-offset-4" href="#submissions">Submissions</a>
          <Link className="font-semibold underline underline-offset-4" href={base + "/collatz-conjecture/research"}>Collatz research records</Link>
          <Link className="underline underline-offset-4" href={base + "/collatz-conjecture#experimental-cycle-conjectures"}>Experimental cycle conjectures</Link>
        </nav>
      </header>
      <section id="product-demo" className="mt-8 scroll-mt-24 rounded-xl border p-5" aria-labelledby="product-demo-heading">
        <h2 id="product-demo-heading" className="font-heading text-2xl font-semibold">Product demo</h2>
        <p id="product-demo-description" className="mt-2 max-w-3xl text-muted-foreground">
          See the Collatz explorer, a Lean-checked proof composition, and a preview of the planned color-coded proof maps.
        </p>
        <video
          className="mt-4 aspect-video w-full rounded-lg bg-black"
          controls
          playsInline
          preload="metadata"
          aria-labelledby="product-demo-heading"
          aria-describedby="product-demo-description"
        >
          <source src="/lemmapilot/lemmapilot-demo.mp4" type="video/mp4" />
          <a href="/lemmapilot/lemmapilot-demo.mp4">Watch the LemmaPilot demo (MP4)</a>
        </video>
        <a className="mt-3 inline-block font-medium underline underline-offset-4" href="/lemmapilot/lemmapilot-demo.mp4" download>
          Download the demo (MP4)
        </a>
      </section>
      <section className="mt-8 rounded-xl border p-5" aria-labelledby="pnp-proof-catalogue">
        <h2 id="pnp-proof-catalogue" className="font-heading text-2xl font-semibold">
          Lean-verified P versus NP research
        </h2>
        <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
          {pnpCatalogue.modules.length} checked modules, {pnpCatalogue.namedTheorems} named theorems,
          and {pnpCatalogue.examples} checked examples across SAT solvers, resolution, RUP, DRAT,
          and Tseitin caching. The catalogue links each result to its Lean source.
        </p>
        <Link
          className="mt-3 inline-block font-medium underline underline-offset-4"
          href={base + "/p-versus-np#verified-results"}
        >
          Browse the proof catalogue
        </Link>
      </section>
      <section className="mt-12 scroll-mt-24" id="top-interests">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">Top interests</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {interests.map((interest) => (
            <li key={interest.slug}>
              <Link href={base + "/" + interest.slug} className="group block h-full rounded-xl border border-border p-5 hover:border-primary/50 focus-visible:outline-2">
                <span className="text-sm font-medium text-muted-foreground">{interest.slug === "beal-conjecture" ? "External proof checked in Lean" : "Open problem · $1 million prize"}</span>
                <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">{interest.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{interest.question}</p>
              </Link>
            </li>
          ))}
          <li>
            <a href="#noisy-memory-retrocausal-capacity" className="group block h-full rounded-xl border border-border p-5 hover:border-primary/50 focus-visible:outline-2">
              <span className="text-sm font-medium text-muted-foreground">Open problem · Quantum information</span>
              <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">Noisy-memory retrocausal capacity</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">Determine the exact rate when both links erase half their qubits.</p>
            </a>
          </li>
          <li>
            <Link href={base + "/collatz-conjecture"} className="group block h-full rounded-xl border border-border p-5 hover:border-primary/50 focus-visible:outline-2">
              <span className="text-sm font-medium text-muted-foreground">Open problem · Lean-verified finite result</span>
              <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">Collatz conjecture</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">Parity fractals, a Lean-checked 15-block minimum, and eleven cycle conjectures proposed on Left to Solve.</p>
            </Link>
          </li>
        </ul>
      </section>
      <section className="mt-12 scroll-mt-24 rounded-xl border p-5 md:p-7" id="noisy-memory-retrocausal-capacity" aria-labelledby="retrocausal-heading">
        <h2 id="retrocausal-heading" className="font-heading text-2xl font-semibold tracking-tight">
          The Noisy-Memory Retrocausal Capacity Problem
        </h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Imagine two terrestrial stations roughly 13,000 km apart, operating one week apart.
          Ordinary quantum dynamics give the earlier station no information about a bit independently
          chosen later. The research question asks how much quantum information could be recovered
          earlier if the stations were given a hypothetical backward channel in a postselected model.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          Each link has an equal use budget and flags its erased qubits. With 50% erasure on the
          backward link, the capacity is positive for every forward erasure probability below 100%.
          When both links erase 50%, the paper gives an achievable rate of about 0.15936 and an
          upper bound of about 1.16096 qubits per backward use.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
          The open problem is to determine the exact symmetric capacity. One route is to use
          shared encoder and decoder marginals to bound the ratio of target overlap to the
          feedback-dependent normalization weight. The current manuscript gives analytical proofs.
        </p>
        <nav aria-label="Retrocausal capacity links" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/retrocausal-erasure-capacity">SciLayer preprint</a>
          <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/retrocausal-erasure-capacity/retrocausal-erasure-capacity.pdf">Paper PDF</a>
          <a className="underline underline-offset-4" href="https://arxiv.org/abs/2509.08965">Prior work</a>
        </nav>
      </section>
      {sections.map(({ title, phase }) => {
        const group = entries.filter((entry) => entry.phase === phase);
        if (!group.length) return null;
        return (
          <section className="mt-12" key={phase}>
            <h2 className="font-heading text-2xl font-semibold tracking-tight">{title}</h2>
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {group.map((entry) => (
                <li key={entry.slug}>
                  <Link href={base + "/" + entry.slug} className="group block h-full rounded-xl border border-border p-5 hover:border-primary/50 focus-visible:outline-2">
                    <span className="text-sm font-medium text-muted-foreground">{entry.status}</span>
                    <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">{entry.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{entry.statement}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <section id="left-to-solve-prs" className="mt-12 scroll-mt-24" aria-labelledby="left-to-solve-prs-heading">
        <h2 id="left-to-solve-prs-heading" className="font-heading text-2xl font-semibold">Left to Solve pull requests</h2>
        <Link className="mt-3 inline-block underline underline-offset-4" href={base + "/collatz-conjecture#fractal-cycle-proposals"}>
          Eleven fractal-inspired cycle proposals and their exact cycles
        </Link>
        <h3 className="mt-4 font-semibold">LemmaPilot research and its Left to Solve records</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Related LemmaPilot PRs can share a Left to Solve research record. Open the upstream PR for its current status and any checker verdict.
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li id="left-to-solve-featured-pr-274551" className="scroll-mt-24">
            <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/274551">
              Left to Solve #274551 · Four-hypothesis Lean reduction for strong BSD over ℚ
            </a>
            {" · "}
            <a className="underline underline-offset-4" href="https://github.com/google-deepmind/formal-conjectures/pull/10342">
              Formal Conjectures #10342 · Statement dependency fix
            </a>
          </li>
          <li id="left-to-solve-featured-pr-289820" className="scroll-mt-24">
            <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/289820">
              Left to Solve #289820 · Strong BSD checker pin repair
            </a>
            {" · Draft with a one-file backport and a statement-type audit"}
          </li>
          <li id="left-to-solve-featured-pr-273896" className="scroll-mt-24">
            <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/273896">
              Left to Solve #273896 · Strong BSD research for the conductor-32 curve
            </a>
            {" · Conditional Sha[3] lemmas checked in Lean 4.33.1 · "}
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/lemmalib/blob/research/bsd-level32-sha-three-verified-20261222/research-history/bsd-level32-sha-three-pr-273896/GRAPH.md">
              Version graph (v1 → v2)
            </a>
            {" · "}
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/lemmalib/pull/22">
              LemmaLib PR #22
            </a>
          </li>
          {leftToSolvePrs.paired.map(({ lemmaPilot, title, leftToSolve, verification }) => (
            <li key={lemmaPilot} id={verification?.anchor} className={verification ? "scroll-mt-24" : undefined}>
              <a className="underline underline-offset-4" href={`https://github.com/ilakkmanoharan/LemmaPilot/pull/${lemmaPilot}`}>
                LemmaPilot #{lemmaPilot} · {title}
              </a>
              {" · "}
              <a className="underline underline-offset-4" href={`https://github.com/lefttosolve2/open-math-agents/pull/${leftToSolve}`}>
                Left to Solve #{leftToSolve}{leftToSolve === 248158 ? " (closed)" : ""}
              </a>
              {leftToSolve === 248158 && (
                <>{" · "}<a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/issues/284635">Credit policy issue #284635</a></>
              )}
              {verification && (
                <div className="mt-2 max-w-3xl space-y-1 text-sm leading-relaxed text-muted-foreground">
                  <p><strong>Verified with {verification.toolchain} in {verification.environment}.</strong> {verification.result}</p>
                  <p>Lean axiom dependencies are {verification.axioms}</p>
                  <p><a className="underline underline-offset-4" href={verification.sourceUrl}>Pinned Lean source and axiom audit</a></p>
                </div>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          <a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/257417">
            Left to Solve #257417 · Contributor profile reconciliation (closed)
          </a>
        </p>
      </section>
      <section id="pr-index" className="mt-12 scroll-mt-24" aria-labelledby="pr-index-heading">
        <h2 id="pr-index-heading" className="font-heading text-2xl font-semibold">Ilakkuvaselvi Manoharan’s research pull requests</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The index links to the original pull requests and records their GitHub status as of December 15, 2026. Open an entry for the latest status, checker verdict, and available proof evidence.
        </p>
        <nav aria-label="Pull request index" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="underline underline-offset-4" href="#left-to-solve-by-problem">Left to Solve</a>
          <a className="underline underline-offset-4" href="#lemmapilot-repository">LemmaPilot</a>
          <a className="underline underline-offset-4" href="#left-to-solve-research-fork">Research fork</a>
          <a className="underline underline-offset-4" href="#mathlib">Mathlib</a>
          <a className="underline underline-offset-4" href="#tau-ceti">Tau Ceti</a>
          <a className="underline underline-offset-4" href="#research-venues">All venues</a>
          <Link className="underline underline-offset-4" href="/projects/lemmalib">LemmaLib archive</Link>
        </nav>
        <h3 id="left-to-solve-by-problem" className="mt-6 scroll-mt-24 font-heading text-xl font-semibold">{leftToSolvePrCount} Left to Solve PRs by problem</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          The December 15 intake audit links each PR to its exact checker filing or records the prerequisite still open.
          {" "}<a className="underline underline-offset-4" href="/lemmapilot/checker-intake-2026-12-15.md">Read the audit</a>
          {" · "}<a className="underline underline-offset-4" href="/lemmapilot/checker-intake-2026-12-15.json">Download the JSON ledger</a>
        </p>
        <LeftToSolveArchive />
        <ResearchVenueIndex />
      </section>
      <section id="papers" className="mt-12 scroll-mt-24" aria-labelledby="papers-heading">
        <h2 id="papers-heading" className="font-heading text-2xl font-semibold">Research papers</h2>
        <Link className="mt-2 inline-block underline underline-offset-4" href={base + "/papers"}>Browse papers by venue</Link>
        <div id="submissions" className="mt-4 scroll-mt-24 rounded-xl border p-5">
          <h3 className="font-heading text-xl font-semibold">Confirmed submissions</h3>
          <Link className="mt-2 inline-block underline underline-offset-4" href={base + "/collatz-conjecture#collatz-publications"}>
            Collatz papers and submission record
          </Link>
          <dl className="mt-2 divide-y divide-border">
            {otherSubmissions.map(({ title, filings, doi }) => (
              <div key={title} className="py-2">
                <dt className="font-medium">{title}</dt>
                {filings.map((filing) => <dd key={filing} className="text-sm text-muted-foreground">{filing}</dd>)}
                {doi && <dd><a className="text-sm underline underline-offset-4" href={`https://doi.org/${doi}`}>Read the posted preprint</a></dd>}
              </div>
            ))}
          </dl>
        </div>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {papers.map((paper) => (
            <li key={paper.title} className="rounded-xl border p-5">
              <h3 className="font-semibold">{paper.title}</h3>
              <p className="mt-2 text-muted-foreground">{paper.summary}</p>
              <div className="mt-3 flex flex-wrap gap-4 text-sm">
                {paper.links.map(({ label, href }) => (
                  <a key={href} className="underline underline-offset-4" href={href}>{label}</a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
