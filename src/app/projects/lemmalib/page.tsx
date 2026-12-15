import type { Metadata } from "next";
import Link from "next/link";
import { LeftToSolveArchive, leftToSolvePrCount } from "../lemmapilot/left-to-solve-archive";
import { ResearchVenueIndex } from "../lemmapilot/research-venue-index";

export const metadata: Metadata = {
  title: "LemmaLib | Lean research archive",
  description: "The public index of Ilakkuvaselvi Manoharan’s reductions, hypotheses, and Lean-checked contributions.",
};

export default function LemmaLibPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link className="text-sm underline underline-offset-4" href="/projects/lemmapilot">LemmaPilot</Link>
      <header className="mt-8 max-w-3xl">
        <h1 className="font-heading text-5xl font-semibold tracking-tight">LemmaLib</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          A public index of my reductions, hypotheses, and Lean-checked proofs. Each contribution links to its public submission and available evidence.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Ilakkuvaselvi Manoharan · Independent Researcher, Naperville, Illinois, USA ·{" "}
          <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
        </p>
        <nav aria-label="LemmaLib links" className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
          <a className="underline underline-offset-4" href="#left-to-solve">Left to Solve</a>
          <a className="underline underline-offset-4" href="#research-venues">Other PR venues</a>
          <Link className="underline underline-offset-4" href="/projects/lemmapilot/papers">Research papers</Link>
          <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/lemmalib">Private GitHub archive</a>
        </nav>
      </header>
      <section id="left-to-solve" className="mt-12 scroll-mt-24" aria-labelledby="left-to-solve-heading">
        <h2 id="left-to-solve-heading" className="font-heading text-2xl font-semibold">{leftToSolvePrCount} Left to Solve pull requests</h2>
        <nav aria-label="Left to Solve links" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="underline underline-offset-4" href="https://lefttosolve.com/a/ilakkmanoharan">Contributor profile</a>
          <Link className="underline underline-offset-4" href="/projects/lemmapilot#pr-index">LemmaPilot pull request index</Link>
        </nav>
        <LeftToSolveArchive />
      </section>
      <ResearchVenueIndex />
    </main>
  );
}
