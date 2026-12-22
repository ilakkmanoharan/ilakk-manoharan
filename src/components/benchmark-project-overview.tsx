import Link from "next/link";
import type { ReactNode } from "react";

type Item = { title: string; description: string };
type Stat = { value: string; label: string };
type Related = { title: string; href: string; description: string };

export type BenchmarkOverview = {
  title: string;
  summary: string;
  purpose: string;
  researchQuestion: string;
  stats: Stat[];
  validationNote: string;
  capabilities: Item[];
  workflow: Item[];
  metrics: Item[];
  current: string[];
  roadmap: string[];
  stack: string[];
  related: Related[];
};

export function BenchmarkProjectOverview({ benchmark, infographics }: { benchmark: BenchmarkOverview; infographics?: ReactNode }) {
  const headingClass = "font-heading text-2xl font-semibold tracking-tight md:text-3xl";

  return (
    <article className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link className="text-sm font-medium text-primary underline underline-offset-4" href="/projects">
        All projects
      </Link>

      <header className="mt-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-muted-foreground">Independent research benchmark · private development</p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight [overflow-wrap:anywhere] sm:text-5xl">
            {benchmark.title === "DistributedSpatialIntelligenceBench" ? <>Distributed<wbr />Spatial<wbr />Intelligence<wbr />Bench</> : benchmark.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{benchmark.summary}</p>
        </div>
        <div className="mt-8 rounded-2xl border bg-card p-5 md:p-7">
          <p className="text-sm font-semibold text-primary">Research question</p>
          <p className="mt-2 font-heading text-xl font-semibold leading-relaxed md:text-2xl">{benchmark.researchQuestion}</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{benchmark.purpose}</p>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {benchmark.stats.map((stat) => (
            <div key={stat.label} className="rounded-xl border bg-card p-4 md:p-5">
              <dt className="text-sm leading-snug text-muted-foreground">{stat.label}</dt>
              <dd className="mt-2 font-heading text-2xl font-semibold tracking-tight md:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{benchmark.validationNote}</p>
      </header>

      <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-y py-4 text-sm text-primary">
        {infographics ? <a className="hover:underline" href="#infographics">At a glance</a> : null}
        <a className="hover:underline" href="#capabilities">Capabilities</a>
        <a className="hover:underline" href="#verification">Verification workflow</a>
        <a className="hover:underline" href="#metrics">Evaluation metrics</a>
        <a className="hover:underline" href="#status">Development status</a>
      </nav>

      {infographics ? (
        <section id="infographics" className="mt-12 scroll-mt-24" aria-labelledby="infographics-title">
          <h2 id="infographics-title" className={headingClass}>Benchmark at a glance</h2>
          <div className="mt-5 space-y-5">{infographics}</div>
        </section>
      ) : null}

      <section id="capabilities" className="mt-12 scroll-mt-24" aria-labelledby="capabilities-title">
        <h2 id="capabilities-title" className={headingClass}>What the benchmark measures</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {benchmark.capabilities.map((item) => (
            <div key={item.title} className="rounded-xl border bg-card p-5">
              <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="verification" className="mt-12 scroll-mt-24" aria-labelledby="verification-title">
        <h2 id="verification-title" className={headingClass}>How answers are verified</h2>
        <ol className="mt-5 space-y-3 border-l-2 border-border pl-5">
          {benchmark.workflow.map((step, index) => (
            <li key={step.title} className="relative rounded-xl border bg-card p-5">
              <span aria-hidden="true" className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-background bg-primary" />
              <h3 className="font-semibold">{index + 1}. {step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="metrics" className="mt-12 scroll-mt-24" aria-labelledby="metrics-title">
        <h2 id="metrics-title" className={headingClass}>Evaluation metrics</h2>
        <div className="mt-5 overflow-hidden rounded-xl border bg-card">
          <dl className="divide-y">
            {benchmark.metrics.map((metric) => (
              <div key={metric.title} className="grid gap-2 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                <dt className="font-semibold">{metric.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{metric.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="status" className="mt-12 scroll-mt-24" aria-labelledby="status-title">
        <h2 id="status-title" className={headingClass}>Development status and research roadmap</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-heading text-lg font-semibold">Implemented and verified</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {benchmark.current.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <h3 className="font-heading text-lg font-semibold">Next milestones</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {benchmark.roadmap.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <p className="mt-4 rounded-xl border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
          The benchmark is an independent project in private development. This page describes its
          methodology and aggregate validation only. Task prompts, solutions, held-out examples
          and restricted scoring assets have not been published; no official Kaggle leaderboard,
          funding award or model-comparison result is claimed.
        </p>
        <h3 className="mt-7 font-heading text-lg font-semibold">Technical stack</h3>
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
          {benchmark.stack.map((item) => (
            <li key={item} className="rounded-md border bg-card px-3 py-1.5 text-sm">{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12 border-t pt-8" aria-labelledby="related-title">
        <h2 id="related-title" className="font-heading text-xl font-semibold">Related projects</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {benchmark.related.map((item) => (
            <li key={item.href}>
              <Link className="group block h-full rounded-xl border bg-card p-5 transition-colors hover:border-primary/50 focus-visible:outline-2" href={item.href}>
                <h3 className="font-semibold text-primary group-hover:underline">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
