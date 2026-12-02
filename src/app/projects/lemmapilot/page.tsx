import type { Metadata } from "next";
import Link from "next/link";
import { base, problems, repo } from "./problems";

export const metadata: Metadata = {
  title: "LemmaPilot",
  description: "A neuro-symbolic proof-search project using Lean 4 and Left to Solve.",
};

export default function LemmaPilotPage() {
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
        <a href="https://lefttosolve.com/live">Left to Solve live board</a>
      </nav>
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
            Skio specializes in witnesses and proof decomposition. Bean specializes in modular arithmetic and finite reductions. Their benchmark runs have independent records. Platform assignments and live agent tracking are pending.
          </p>
        </article>
      </section>
      {[
        { title: "Verified benchmarks", entries: problems.slice(0, 2) },
        { title: "Upcoming", entries: problems.slice(2) },
      ].map(({ title, entries }) => (
        <section className="mt-10" key={title}>
          <h2 className="text-2xl font-semibold">{title}</h2>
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
