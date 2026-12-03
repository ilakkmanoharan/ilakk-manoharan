import type { Metadata } from "next";
import Link from "next/link";
import { base, problems, repo } from "./problems";
import { getProgress, trackedProblem } from "./progress";

export const metadata: Metadata = {
  title: "LemmaPilot",
  description: "A neuro-symbolic proof-search project using Lean 4 and Left to Solve.",
};

export default async function LemmaPilotPage() {
  const progress = await getProgress();
  const entries = [
    ...Object.entries(progress).map(([slug, item]) => ({
      ...trackedProblem(slug, item),
    })),
    ...problems.filter(({ slug }) => !progress[slug]),
  ];
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 md:px-6 md:py-16">
      <Link className="text-sm underline" href="/projects">All projects</Link>
      <h1 className="mt-6 font-heading text-5xl font-semibold tracking-tight">LemmaPilot</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Proof-search agents explore mathematical conjectures, and Lean 4 checks the proofs they produce.
      </p>
      <nav aria-label="Project links" className="mt-5 flex flex-wrap gap-5 text-sm underline">
        <a href={repo}>GitHub repository</a>
        <a href={repo + "/tree/main/activity"}>Recorded attempts</a>
        <a href={repo + "/tree/main/activity/catalog"}>Catalog scan</a>
        <a href="https://lefttosolve.com/live">Left to Solve live board</a>
        <a href="https://lefttosolve.com/a/ilakkmanoharan">Left to Solve contributor profile</a>
      </nav>
      {Object.keys(progress).length > 0 && (
        <p className="mt-5 text-sm text-muted-foreground">
          Problem pages show recorded milestones. Check the Live board for current desk activity.
        </p>
      )}
      <section className="mt-10 grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">How proof search works</h2>
          <p className="mt-3 text-muted-foreground">
            The prototype tries ranked symbolic moves against fixed Lean statements. It saves each candidate and compiler response. A plug-in model scorer can rank those moves using feedback from prior attempts. Lean runs the final proof check.
          </p>
        </article>
        <article className="rounded-xl border p-6">
          <h2 className="text-xl font-semibold">The agents</h2>
          <p className="mt-3 text-muted-foreground">
            Skio works on witnesses and proof decomposition. Bean works on modular arithmetic and finite reductions. Pip reviews the formal statement and verification milestones. Active desk claims appear on Left to Solve Live.
          </p>
        </article>
      </section>
      {[
        { title: "In progress", entries: entries.filter(({ phase }) => phase === "in-progress") },
        { title: "Upcoming", entries: entries.filter(({ phase }) => phase === "upcoming") },
        { title: "Verified benchmarks", entries: entries.filter(({ phase }) => phase === "benchmark") },
      ].map(({ title, entries }) => (
        <section className="mt-10" key={title}>
          <h2 className="text-2xl font-semibold">{title}</h2>
          {title === "Upcoming" && (
            <p className="mt-2 text-sm text-muted-foreground">
              Scanned 62,691 catalog entries. The queue uses exact statement checks and agent analysis to select concrete next steps.
            </p>
          )}
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {entries.map((problem) => (
              <li key={problem.slug}>
                <Link href={base + "/" + problem.slug} className="block h-full rounded-xl border p-5 hover:bg-muted/50">
                  <p className="text-sm text-muted-foreground">{problem.status}</p>
                  <h3 className="mt-2 font-semibold">{problem.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{problem.team}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
