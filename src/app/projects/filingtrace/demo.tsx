"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import data from "./demo-data.json";
import { EvidenceViewer, verifyEvidence, type EvidenceSelection } from "./pdf-evidence";

const limits = ["1", "4", "12"] as const;
const fields = [
  ["us_revenue", "U.S. revenue"],
  ["non_us_revenue", "Non-U.S. revenue"],
  ["non_us_revenue_share", "Non-U.S. share"],
] as const;

export type Field = {
  status: string;
  value?: string;
  unit?: string;
  pages?: number[];
  source_labels?: string[];
  reason?: string;
};

function amountText(value: string) {
  const [whole, fraction] = value.split(".");
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fraction === undefined ? grouped : `${grouped}.${fraction}`;
}
const percent = (value: number) => `${(100 * value).toFixed(1)}%`;
const control = "rounded-lg border border-border bg-background px-3 py-2 text-sm";
const labels: Record<string, string> = {
  parse: "Parse", locate: "Locate", extract: "Extract", normalize: "Normalize",
};

function FieldValue({ field, open, reviewPage, highlightPage }: {
  field: Field;
  open: (page: number) => void;
  reviewPage?: number;
  highlightPage?: number;
}) {
  if (field.status !== "found" || field.value === undefined) {
    return <>
      {reviewPage ? <button type="button" onClick={() => open(reviewPage)} className="font-medium text-primary underline">Abstained</button> : <span className="font-medium">Abstained</span>}
      <span className="mt-1 block text-xs text-muted-foreground">{field.reason}</span>
    </>;
  }
  const pages = field.pages ?? [];
  const display = field.unit === "percent" ? `${field.value}%` : amountText(field.value);
  return (
    <>
      {highlightPage ? <button type="button" onClick={() => open(highlightPage)}
        className="font-semibold tabular-nums text-primary underline decoration-primary/50 underline-offset-4"
        title="Show the value on its source PDF page">{display}</button> : <span className="font-semibold tabular-nums">{display}</span>}
      {field.unit !== "percent" && <span className="ml-1 text-xs text-muted-foreground">{field.unit}</span>}
      <span className="mt-1 flex flex-wrap gap-2 text-xs">
        {pages.map((page) => (
          <button type="button" key={page} className="font-medium text-primary underline underline-offset-2" onClick={() => open(page)}>PDF p. {page}</button>
        ))}
      </span>
      {field.source_labels?.length ? <span className="mt-1 block text-xs text-muted-foreground">{field.source_labels.join(" + ")}</span> : null}
    </>
  );
}

export type FilingPeriod = {
  fiscal_year: string;
  period_end: string | null;
  fields: Record<(typeof fields)[number][0], Field>;
};

export function ResultsTable({ periods, url, note }: { periods: FilingPeriod[]; url: string; note?: string }) {
  const [selection, setSelection] = useState<EvidenceSelection>();
  const candidates = useMemo(() => periods.map((period) => fields.map(([key, label]) => {
    const field = period.fields[key];
    const reviewPage = key === "non_us_revenue_share" && url === "/filingtrace/filings/alphabet.pdf"
      && period.fields.us_revenue.pages?.includes(70) ? 70 : undefined;
    const pages = field.pages ?? (reviewPage ? [reviewPage] : []);
    return { reviewPage, options: pages.map((page): EvidenceSelection => ({
      page, year: period.fiscal_year, label, kind: key,
      value: field.value, unit: field.unit, labels: field.source_labels, reason: field.reason,
      inputs: (key === "non_us_revenue_share" ? ["us_revenue", "non_us_revenue"] as const : [key])
        .map((input) => ({
          value: period.fields[input].pages?.includes(page) ? period.fields[input].value : undefined,
          labels: period.fields[input].source_labels,
        })),
    })) };
  })), [periods, url]);
  const [verified, setVerified] = useState<Awaited<ReturnType<typeof verifyEvidence>>>();
  useEffect(() => {
    let current = true;
    void verifyEvidence(url, candidates.flatMap((row) => row.flatMap(({ options }) => options)))
      .then((result) => { if (current) setVerified(result); })
      .catch(() => { /* Keep page links if the PDF cannot be verified. */ });
    return () => { current = false; };
  }, [candidates, url]);
  return (
    <>
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[650px] text-left text-sm">
        <caption className="sr-only">FilingTrace results by fiscal period</caption>
        <thead className="bg-muted/60">
          <tr>
            <th scope="col" className="px-4 py-3">Period end</th>
            {fields.map(([key, label]) => <th scope="col" key={key} className="px-4 py-3">{label}</th>)}
          </tr>
        </thead>
        <tbody>
          {periods.map((period, row) => (
            <tr className="border-t border-border align-top" key={period.period_end ?? period.fiscal_year}>
              <th scope="row" className="whitespace-nowrap px-4 py-3 font-mono text-xs font-medium">{period.period_end ?? period.fiscal_year}</th>
              {fields.map(([key], column) => {
                const { options, reviewPage } = candidates[row][column];
                const highlightPage = options.find((option) => verified?.has(option))?.page;
                return <td key={key} className="px-4 py-3"><FieldValue field={period.fields[key]} reviewPage={reviewPage}
                  highlightPage={highlightPage} open={(page) => setSelection(options.find((option) => option.page === page))} /></td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {selection && <EvidenceViewer selection={selection} url={url} note={note} verified={verified?.get(selection)} onClose={() => setSelection(undefined)} />}
    </>
  );
}

export function FilingTraceDemo() {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [limit, setLimit] = useState<(typeof limits)[number]>("12");
  const sample = data.samples[sampleIndex];
  const { report, score, slots } = sample.runs[limit];
  const counts: Record<string, number | undefined> = score;
  const selectedEvidence = report.candidate_pages.includes(sample.page);
  const exact = (counts.correct_value ?? 0) + (counts.correct_abstention ?? 0);
  const covered = score.answered_answerable ?? 0;

  return (
    <Card className="overflow-hidden border-border/80">
      <CardContent className="space-y-6 px-4 py-6 sm:px-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="grid gap-2 text-sm font-medium">
            <label htmlFor="filingtrace-filing">Filing</label>
            <select id="filingtrace-filing" className={control} value={sampleIndex} onChange={(event) => setSampleIndex(Number(event.target.value))}>
              {data.samples.map(({ company }, i) => <option key={company} value={i}>{company} · FY2024</option>)}
            </select>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Candidate-page limit</legend>
            <div className="flex gap-2">
              {limits.map((value) => <Button key={value} type="button" aria-pressed={limit === value} variant={limit === value ? "default" : "outline"} size="sm" onClick={() => setLimit(value)}>{value} {value === "1" ? "page" : "pages"}</Button>)}
            </div>
          </fieldset>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" aria-live="polite">
          {[
            ["Exact outcomes", `${exact}/${slots}`],
            ["Answerable coverage", `${covered}/${score.answerable}`],
            ["Evidence page", selectedEvidence ? `p. ${sample.page} surfaced` : `p. ${sample.page} missed`],
            ["Parse to values", `${Object.values(report.stage_seconds).reduce((sum, value) => sum + value, 0).toFixed(2)} s`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-border bg-muted/30 p-3 sm:p-4">
              <div className="text-xs text-muted-foreground">{label}</div>
              <div className="mt-1 font-heading text-lg font-semibold tabular-nums">{value}</div>
            </div>
          ))}
        </div>
        <ResultsTable periods={report.periods} url={sample.url} note={sample.note} />
        <div className="grid gap-4 text-sm md:grid-cols-2">
          <div>
            <p className="font-medium">Source evidence</p>
            <p className="mt-1 text-muted-foreground">{sample.note}</p>
            <a className="mt-2 inline-block text-primary underline underline-offset-2" href={`${sample.url}#page=${sample.page}`} target="_blank" rel="noreferrer">Open original 10-K at PDF p. {sample.page}</a>
          </div>
          <div>
            <p className="font-medium">Ranked candidates</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {report.candidate_pages.map((page) => <a key={page} href={`${sample.url}#page=${page}`} target="_blank" rel="noreferrer" className={`rounded-md border px-2 py-1 font-mono text-xs ${page === sample.page ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}>{page}</a>)}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{Object.entries(report.stage_seconds).map(([stage, time]) => `${labels[stage]} ${time.toFixed(3)} s`).join(" · ")}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">Replays recorded Python CLI outputs for these samples.</p>
          <a href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(report, null, 2))}`} download={`filingtrace-${report.filing.replace(/\.pdf$/i, "")}-${limit}.json`} className="text-sm font-medium text-primary underline underline-offset-2">Download run JSON</a>
        </div>
      </CardContent>
    </Card>
  );
}

function scaledAmount(value: string) {
  const match = /^(\d{1,12})(?:\.(\d{1,3}))?$/.exec(value.trim());
  return match ? BigInt(match[1]) * BigInt(1000) + BigInt((match[2] ?? "").padEnd(3, "0")) : null;
}

export function ShareLab() {
  const [us, setUs] = useState("30624");
  const [foreign, setForeign] = useState("34185");
  const [compatible, setCompatible] = useState(true);
  const domestic = scaledAmount(us);
  const overseas = scaledAmount(foreign);
  const total = domestic !== null && overseas !== null ? domestic + overseas : BigInt(0);
  const basisPoints = compatible && overseas !== null && total > BigInt(0)
    ? (overseas * BigInt(20000) + total) / (BigInt(2) * total)
    : null;
  const value = basisPoints === null ? "Abstain" : `${(Number(basisPoints) / 100).toFixed(2)}%`;

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-heading text-lg font-semibold">Try the share formula</h3>
      <p className="mt-1 text-sm text-muted-foreground">Edit Caterpillar’s FY2024 inputs in the same currency and scale.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">U.S. revenue<input className={control} inputMode="decimal" value={us} onChange={(e) => setUs(e.target.value)} /></label>
        <label className="grid gap-1.5 text-sm font-medium">Non-U.S. revenue<input className={control} inputMode="decimal" value={foreign} onChange={(e) => setForeign(e.target.value)} /></label>
      </div>
      <label className="mt-4 flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1 accent-primary" checked={compatible} onChange={(e) => setCompatible(e.target.checked)} />
        Same scope, period, attribution, and currency. Together the values partition revenue.
      </label>
      <p className="mt-4 text-sm" aria-live="polite">Non-U.S. share <strong className="ml-2 text-lg tabular-nums">{value}</strong></p>
      {basisPoints === null && <p className="mt-1 text-xs text-muted-foreground">Enter two nonnegative amounts with up to three decimal places and a positive total, then confirm they are compatible.</p>}
    </div>
  );
}

export function CoverageLab() {
  const points = data.curve.filter((point) => point.cutoff <= 12);
  const [rank, setRank] = useState(12);
  const point = points[rank - 1];
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-heading text-lg font-semibold">Try an abstention threshold</h3>
      <p className="mt-1 text-sm text-muted-foreground">Keep only outputs whose cited pages rank within the threshold. This filters the saved 12-page run without reprocessing filings.</p>
      <label className="mt-4 block text-sm font-medium">
        Worst permitted source-page rank <strong className="ml-1 tabular-nums">{rank}</strong>
        <input className="mt-2 block w-full accent-primary" type="range" min={1} max={12} value={rank} onChange={(e) => setRank(Number(e.target.value))} />
      </label>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm" aria-live="polite">
        <div><div className="text-muted-foreground">Answerable coverage</div><strong className="text-xl tabular-nums">{percent(point.returned / point.answerable)}</strong><p className="text-xs text-muted-foreground">{point.returned} of {point.answerable} fields</p></div>
        <div><div className="text-muted-foreground">Numeric accuracy</div><strong className="text-xl tabular-nums">{point.returned ? percent(point.correct / point.returned) : "Undefined"}</strong><p className="text-xs text-muted-foreground">{point.correct} of {point.returned} returned values</p></div>
      </div>
    </div>
  );
}
