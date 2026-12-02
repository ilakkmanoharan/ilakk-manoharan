import Link from "next/link";
import { notFound } from "next/navigation";
import { base, problems, repo } from "../problems";

type Props = { params: Promise<{ problem: string }> };

export function generateStaticParams() {
  return problems.map(({ slug }) => ({ problem: slug }));
}

export async function generateMetadata({ params }: Props) {
  const { problem } = await params;
  return { title: problems.find(({ slug }) => slug === problem)?.title ?? "LemmaPilot" };
}

export default async function ProblemPage({ params }: Props) {
  const { problem } = await params;
  const entry = problems.find(({ slug }) => slug === problem);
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
      <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
        <a href={entry.source}>Problem source</a>
        <a href={repo + "/tree/main/activity"}>LemmaPilot activity archive</a>
      </div>
    </main>
  );
}
