import type { Metadata } from "next";
import Link from "next/link";
import { base, problems, repo } from "./problems";
import { interests } from "./interests";
import pnpCatalogue from "./p-versus-np/verified-results.json";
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
        </nav>
      </header>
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
                <span className="text-sm font-medium text-muted-foreground">Open problem · $1 million prize</span>
                <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">{interest.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{interest.question}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link href={base + "/collatz-conjecture"} className="group block h-full rounded-xl border border-border p-5 hover:border-primary/50 focus-visible:outline-2">
              <span className="text-sm font-medium text-muted-foreground">Open problem · Lean-verified finite result</span>
              <h3 className="mt-2 font-heading text-xl font-semibold group-hover:underline">Collatz conjecture</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">From the binary tree of parity patterns to an exact minimum for 15 aligned blocks.</p>
            </Link>
          </li>
        </ul>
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
    </main>
  );
}
