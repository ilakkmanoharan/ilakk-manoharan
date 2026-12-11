import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { AboutNavigation } from "../navigation";
import data from "../../demo-data.json";

export const metadata: Metadata = {
  title: "FilingTrace Project Details",
  description: "The 10-K input requirements and the measures FilingTrace uses to evaluate quality, time, and cost.",
};

const inputFlow = [
  ["Select PDFs", "Use at least 10 annual Form 10-K PDFs, each from a different public company."],
  ["Vary the sample", "Choose different industries, fiscal year-ends, and geographic reporting structures."],
  ["Label the evidence", "Record expected values, fiscal periods, and PDF source pages. Include at least one legitimately unreported field."],
  ["Score the run", "Compare U.S. revenue, non-U.S. revenue, and non-U.S. revenue share against the labels."],
];

const evaluationFlow = [
  ["KPO · Objectives", "Return reliable, page-cited numbers while keeping time and cost reasonable."],
  ["KPA · Areas", "Evaluate data quality, processing time, and operating cost."],
  ["KPI · Indicators", "Track exact outcomes, answerable coverage, p95 latency, and runtime LLM token usage."],
];

const colors = [
  "border-sky-400/50 bg-sky-500/10",
  "border-violet-400/50 bg-violet-500/10",
  "border-emerald-400/50 bg-emerald-500/10",
  "border-amber-400/50 bg-amber-500/10",
];

function BlockDiagram({ steps, label }: { steps: string[][]; label: string }) {
  return (
    <ol aria-label={label} className="flex flex-col gap-3 md:flex-row md:items-stretch">
      {steps.map(([title, description], index) => (
        <li key={title} className="flex min-w-0 flex-1 flex-col items-center gap-3 md:flex-row">
          <div className={`h-full w-full rounded-xl border p-4 ${colors[index]}`}>
            <h4 className="font-semibold">{title}</h4>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          </div>
          {index < steps.length - 1 && <ArrowRight aria-hidden className="size-4 shrink-0 rotate-90 text-muted-foreground md:rotate-0" />}
        </li>
      ))}
    </ol>
  );
}

const selected = data.benchmarks["12"];
const indicators = [
  ["Exact outcome accuracy", "All matching outcomes, including correct abstentions, divided by all labeled field slots.", `${selected.exact}/${selected.expected}`],
  ["Answerable coverage", "Slots with a numeric output divided by the slots that have an expected number.", `${(selected.coverage * 100).toFixed(1)}%`],
  ["p95 latency", "The 95th percentile of elapsed time across the measured local filing runs.", `${selected.p95.toFixed(2)} s`],
  ["Runtime LLM tokens", "Tokens used by model calls during extraction. Compute and hosting are separate costs.", String(selected.tokens)],
];

export default function FilingTraceDetailsPage() {
  return (
    <>
      <AboutNavigation current="Project Details" />
      <section className="space-y-7" aria-labelledby="input">
        <div className="rounded-2xl border border-sky-400/40 bg-linear-to-br from-sky-500/15 via-violet-500/10 to-emerald-500/10 p-6 sm:p-8">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">Input and evaluation</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">How FilingTrace selects 10-Ks, handles missing evidence, and measures the trade-off between quality, time, and cost.</p>
        </div>
        <h3 id="input" className="font-heading text-2xl font-semibold">Input requirements</h3>
        <BlockDiagram steps={inputFlow} label="From 10-K PDFs to scored outputs" />
        <div className="rounded-xl border border-amber-400/50 bg-amber-500/10 p-5">
          <h4 className="font-semibold">Expected abstention</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">If a filing reports an Americas region and gives no separate U.S. figure or evidence to derive it, leave U.S. revenue blank. Apply the same evidence rule to the other two fields. A disclosed value missed by the extractor is an extraction failure.</p>
        </div>
        <ul aria-label="Input keywords" className="flex flex-wrap gap-2">
          {["Form 10-K", "Fiscal year-end", "Geographic revenue", "Ground truth", "Source page", "Abstention"].map((word) => (
            <li key={word} className="rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-sm font-medium">{word}</li>
          ))}
        </ul>
      </section>
      <section className="space-y-5" aria-labelledby="evaluation">
        <h3 id="evaluation" className="font-heading text-2xl font-semibold">KPIs, KPAs, and KPOs</h3>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">Connect key performance objectives (KPOs) to key performance areas (KPAs), then assess those areas with key performance indicators (KPIs).</p>
        <BlockDiagram steps={evaluationFlow} label="From evaluation objectives to measurable indicators" />
        <h4 className="font-heading text-lg font-semibold">12-candidate-page benchmark · 33 known filings</h4>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {indicators.map(([label, definition, value], index) => (
            <div key={label} className={`rounded-xl border p-4 ${colors[index]}`}>
              <dt className="text-sm font-semibold">{label}</dt>
              <dd className="my-2 text-2xl font-semibold tabular-nums">{value}</dd>
              <dd className="text-sm leading-6 text-muted-foreground">{definition}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">The known set includes filings that informed the rules. Use frozen, unseen filings to measure generalization, and compare quality and latency on the same labels when choosing a candidate-page budget.</p>
      </section>
    </>
  );
}
