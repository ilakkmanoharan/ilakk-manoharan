import Link from "next/link";
import { notFound } from "next/navigation";
import { base, problems } from "../problems";
import { getProgress, stages, trackedProblem } from "../progress";

type Props = { params: Promise<{ problem: string }> };

export function generateStaticParams() {
  return problems.map(({ slug }) => ({ problem: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { problem } = await params;
  const recorded = problems.find(({ slug }) => slug === problem);
  if (recorded) return { title: recorded.title, description: recorded.statement };
  return { title: (await getProgress())[problem]?.title ?? "LemmaPilot" };
}

export default async function ProblemPage({ params }: Props) {
  const { problem } = await params;
  const recorded = problems.find(({ slug }) => slug === problem);
  const tracked = (await getProgress())[problem];
  const entry = recorded ?? (tracked && trackedProblem(problem, tracked));
  if (!entry) notFound();
  const sources = [
    { label: "Problem source", url: entry.source },
    { label: "Research record", url: entry.evidence },
    ...(recorded?.links ?? []),
    ...(tracked?.proof_url ? [{ label: "Upstream pull request", url: tracked.proof_url }] : []),
    ...(tracked?.accepted_proof_url ? [{ label: "Accepted proof", url: tracked.accepted_proof_url }] : []),
    ...(tracked?.live_url ? [{ label: "Desk activity", url: tracked.live_url }] : []),
  ].filter((source, index, items) => items.findIndex(({ url }) => url === source.url) === index);
  const index = problems.findIndex(({ slug }) => slug === problem);
  const next = index >= 0 ? problems[index + 1] : undefined;
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
      <Link href={base} className="text-sm underline underline-offset-4">All LemmaPilot problems</Link>
      <article className="mt-8">
        <header className="border-b pb-6">
          <p className="text-sm font-medium text-muted-foreground">{entry.status}</p>
          <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight md:text-5xl">{entry.title}</h1>
        </header>
        {[
          ["The problem", entry.statement],
          ["The mathematics", entry.approach],
          ["My contribution", entry.activity],
          ["Result and open questions", entry.result],
        ].map(([label, text]) => (
          <section key={label} className="mt-7">
            <h2 className="font-heading text-xl font-semibold">{label}</h2>
            <p className="mt-2 whitespace-pre-line leading-7">{text}</p>
          </section>
        ))}
        {recorded && (
          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold">Video explanation</h2>
            <video controls playsInline preload="metadata" poster={`/lemmapilot/media/${recorded.slug}.jpg`} aria-label={entry.title + " video explanation"}
              className="mt-3 aspect-video w-full rounded-lg bg-black">
              <source src={`/lemmapilot/media/${recorded.slug}.mp4`} type="video/mp4" />
              <track kind="captions" srcLang="en" label="English" src={`/lemmapilot/media/${recorded.slug}.vtt`} />
            </video>
          </section>
        )}
        <section className="mt-7 border-t pt-6">
          <h2 className="font-heading text-xl font-semibold">Sources and proof files</h2>
          <ul className="mt-3 space-y-2">
            {sources.map(({ label, url }) => <li key={url}><a className="underline underline-offset-4" href={url}>{label}</a></li>)}
          </ul>
        </section>
        {tracked?.history?.length > 0 && (
          <section className="mt-7">
            <h2 className="font-heading text-xl font-semibold">Recorded milestones</h2>
            <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
              {tracked.history.map(({ stage, at }, i) => <li key={at + i}><time dateTime={at}>{at.slice(0, 10)}</time> · {stages[stage] ?? stage}</li>)}
            </ol>
          </section>
        )}
      </article>
      <nav className="mt-9 flex flex-wrap justify-between gap-4 border-t pt-5" aria-label="More problems">
        <Link href={base} className="underline underline-offset-4">All problems</Link>
        {next && <Link href={base + "/" + next.slug} className="underline underline-offset-4">Next: {next.title}</Link>}
      </nav>
    </main>
  );
}
