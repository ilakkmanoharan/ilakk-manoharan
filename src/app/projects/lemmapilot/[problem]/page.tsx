import Link from "next/link";
import { notFound } from "next/navigation";
import { base, problems } from "../problems";
import { getProgress, stages, trackedProblem } from "../progress";

type Props = { params: Promise<{ problem: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return problems.map(({ slug }) => ({ problem: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { problem } = await params;
  const progress = (await getProgress())[problem];
  return { title: progress?.title ?? problems.find(({ slug }) => slug === problem)?.title ?? "LemmaPilot" };
}

export default async function ProblemPage({ params }: Props) {
  const { problem } = await params;
  const progress = await getProgress();
  const tracked = progress[problem];
  const previous = problems.find(({ slug }) => slug === problem);
  const current = tracked ? trackedProblem(problem, tracked) : undefined;
  const entry = previous && current
    ? { ...previous, status: current.status }
    : current ?? previous;
  if (!entry) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
      <Link className="text-sm underline" href={base}>LemmaPilot overview</Link>
      <nav aria-label="Problems" className="mt-6 flex flex-wrap gap-2">
        {problems.map((item) => (
          <Link key={item.slug} href={base + "/" + item.slug}
            aria-current={item.slug === problem ? "page" : undefined}
            className="rounded-lg border px-3 py-2 text-sm aria-[current=page]:bg-muted">
            {item.title}
          </Link>
        ))}
      </nav>
      <h1 className="mt-8 font-heading text-4xl font-semibold">{entry.title}</h1>
      <p className="mt-3 text-muted-foreground">{entry.status} · {entry.team}</p>
      <dl className="mt-7 space-y-5">
        {[
          ["Problem", entry.statement],
          ["Approach", entry.approach],
          ["Agent activity", entry.activity],
          ["Result", entry.result],
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border p-5">
            <dt className="font-semibold">{label}</dt>
            <dd className="mt-2 text-muted-foreground">{value}</dd>
          </div>
        ))}
      </dl>
      {tracked && (
        <section className="mt-7 rounded-xl border p-5">
          <h2 className="font-semibold">Verification and submission</h2>
          <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
            {tracked.history.map(({ stage, at }, index) => (
              <li key={`${at}-${index}`}>
                <time dateTime={at}>{new Date(at).toISOString().slice(0, 16).replace("T", " ")} UTC</time>
                {" · "}{stages[stage] ?? stage}
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
        <a href={entry.source}>Problem source</a>
        <a href={entry.evidence}>Proofs and activity for this problem</a>
        {tracked?.live_url && <a href={tracked.live_url}>Left to Solve Live</a>}
        {tracked?.proof_url && <a href={tracked.proof_url}>Upstream pull request</a>}
        {tracked?.accepted_proof_url && <a href={tracked.accepted_proof_url}>Accepted Lean proof</a>}
      </div>
    </main>
  );
}
