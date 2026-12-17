import type { Metadata } from "next";
import Link from "next/link";
import { CollatzMap } from "./collatz-map";
import data from "./research-progress.json";
import type { EvidenceLink, ResearchProblem, ResearchProgress } from "./research-types";

export const metadata: Metadata = {
  title: "Research progress and Collatz map | LemmaPilot",
  description: "A dependency map and scoped research milestones for Ilakkuvaselvi Manoharan’s Lean formalizations and open problems.",
  openGraph: {
    title: "LemmaPilot research dashboard",
    description: "Follow the Collatz prerequisites, checked results, and open claims alongside other research milestones.",
    url: "https://ilakk-manoharan.vercel.app/projects/lemmapilot/research-dashboard",
  },
};

const { asOf, author, methodology, problems, collatzMap } = data as ResearchProgress;

function Sources({ links }: { links: EvidenceLink[] }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
      {links.map((link) => (
        <li key={link.url}><a href={link.url} className="font-medium underline underline-offset-4">{link.label}</a></li>
      ))}
    </ul>
  );
}

function ProblemCard({ problem }: { problem: ResearchProblem }) {
  const completed = problem.milestones.filter((milestone) => milestone.status === "complete").length;
  const total = problem.milestones.length;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  return (
    <article id={problem.id} className="scroll-mt-20 rounded-2xl border border-border bg-card p-5 sm:p-6" aria-labelledby={problem.id + "-heading"}>
      <p className="text-sm font-medium leading-snug text-muted-foreground">{problem.exactStatus}</p>
      <h3 id={problem.id + "-heading"} className="mt-2 font-heading text-2xl font-semibold tracking-tight">{problem.title}</h3>
      <div className="mt-4 flex items-baseline gap-3">
        <strong className="font-heading text-4xl font-semibold tabular-nums">{percent}%</strong>
        <span className="text-sm font-medium text-muted-foreground">{completed} of {total} milestones complete</span>
      </div>
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label={problem.title + " milestone coverage"}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-valuetext={completed + " of " + total + " tracked milestones"}
      >
        <div className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400" style={{ width: percent + "%" }} />
      </div>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">{problem.scope}</p>
      <p className="mt-3 text-sm leading-6">{problem.summary}</p>
      <details className="mt-4 border-t border-border pt-4">
        <summary className="cursor-pointer text-sm font-semibold underline decoration-border underline-offset-4">View milestones and evidence</summary>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">{problem.statement}</p>
        <p className="mt-2 text-sm leading-6">{problem.researchStatus}</p>
        <ol className="mt-4 space-y-4">
          {problem.milestones.map((milestone) => (
            <li key={milestone.id} className="rounded-xl border border-border p-3 text-sm">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className={milestone.status === "complete" ? "font-semibold text-emerald-800 dark:text-emerald-300" : "font-semibold text-muted-foreground"}>
                  {milestone.status === "complete" ? "Complete" : "Open"}
                </span>
                <span className="font-semibold">{milestone.title}</span>
              </div>
              <p className="mt-1 font-medium">{milestone.scope}</p>
              <p className="my-2 leading-6 text-muted-foreground">{milestone.detail}</p>
              <Sources links={milestone.links} />
            </li>
          ))}
        </ol>
      </details>
      <div className="mt-4"><Sources links={problem.links} /></div>
    </article>
  );
}

export default function ResearchDashboardPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16">
      <nav aria-label="LemmaPilot research pages" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
        <Link href="/projects/lemmapilot" className="underline underline-offset-4">LemmaPilot</Link>
        <Link href="/projects/lemmapilot/research-versions" className="underline underline-offset-4">PR version graph</Link>
        <Link href="/projects/lemmapilot/collatz-conjecture/reductions" className="underline underline-offset-4">Collatz research dossier</Link>
      </nav>
      <header className="mb-9 mt-8 max-w-3xl sm:mt-12">
        <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">Research progress</h1>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          {author.name} · {author.affiliation} ·{" "}
          <a href={author.orcid} className="underline underline-offset-4">ORCID 0009-0008-8073-5416</a>
        </p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">{methodology}</p>
        <p className="mt-2 text-xs font-medium text-muted-foreground"><time dateTime={asOf}>{asOf}</time></p>
      </header>

      <CollatzMap map={collatzMap} />

      <section id="milestones" aria-labelledby="milestone-heading" className="mt-12 scroll-mt-24">
        <h2 id="milestone-heading" className="font-heading text-3xl font-semibold tracking-tight">Milestones by problem</h2>
        <div className="mt-4 grid items-start gap-4 md:grid-cols-2">
          {problems.map((problem) => <ProblemCard key={problem.id} problem={problem} />)}
        </div>
      </section>
    </main>
  );
}
