import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FilingTraceDemo, ShareLab, CoverageLab } from "./demo";
import { InterviewPresentation } from "./presentation";
import { FilingTraceUpload } from "./upload";
import data from "./demo-data.json";

export const metadata: Metadata = {
  title: "FilingTrace",
  description: "Explore page-cited geographic revenue extraction from SEC 10-Ks, the latency and coverage benchmark, and the project presentation.",
};

const assets = "/filingtrace";
const section = "scroll-mt-[23rem] space-y-5 sm:scroll-mt-40 lg:scroll-mt-24";
const heading = "font-heading text-2xl font-semibold tracking-tight sm:text-3xl";
const copy = "max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base";
const link = "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4";

const pipeline = [
  ["Parse", "Read the PDF text layer and preserve physical page order."],
  ["Locate", "Rank pages with geographic revenue signals, then select a shortlist."],
  ["Extract", "Align fiscal rows and columns. Separate revenue from assets and subtotals."],
  ["Normalize", "Reconcile scope and totals, preserve decimal precision, and return citations or an abstention."],
];

const faq = [
  ["Why do the two Alphabet revenue figures appear without a share?", "The filing separately reports unallocated hedging gains. The U.S. and foreign line items are supported, but they do not partition consolidated revenue in this filing. The share therefore abstains."],
  ["Why can four pages have a worse p95 than twelve?", "Each configuration had one measurement per filing. Tail measurements vary by run, and the entire PDF is parsed at every limit. The benchmark does not establish that parsing more candidate pages makes the program faster."],
  ["What changes with a hard 10-second budget?", "None of the measured configurations qualifies. Profile PDF parsing first, then change one component and rerun the same labels. Check p95 and coverage together before choosing an operating point."],
  ["What does 100% mean here?", "The 12-page configuration matched 234 answerable values and all 63 labeled abstentions across 33 known filings. Some of those documents informed the rules. The last frozen holdout recovered 0 of 27 values on first encounter."],
  ["How would you add year-over-year foreign revenue growth?", "Define the change as (current minus prior) divided by prior for compatible consecutive periods. Abstain for missing, incompatible, or zero prior revenue. Add independent labels and cases for fiscal-date and reporting-basis changes."],
  ["What if the filing is scanned?", "Check whether text extraction yields a usable layer. An OCR stage would need its own latency and accuracy measurements, including page recall and wrong-period errors."],
  ["What if a wrong answer costs five times a miss?", "Define that weighted loss before choosing a threshold, then compare policies on challenging unseen filings. The current rank signal changed coverage, but all returned values on this benchmark were correct."],
  ["Where does AI fit?", "AI tools assisted development. The Python CLI uses deterministic PDF parsing and decimal arithmetic with zero runtime LLM calls. The upload mode runs the Python extractor on Vercel. The sample controls replay recorded runs, and the what-if calculations run in your browser."],
];

export default function FilingTracePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 md:px-6 md:py-14">
      <header>
        <Link href="/projects" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> Projects</Link>
        <div className="overflow-hidden rounded-2xl border border-[#25476b] bg-[#10243b] px-6 py-9 text-white sm:px-10 sm:py-12">
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">FilingTrace</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">Follow a geographic revenue figure from a 10-K PDF to a cited result. Explore the extraction decisions, change the page limit, and see when the system abstains.</p>
          <nav className="mt-6 flex flex-wrap gap-3 text-sm font-medium" aria-label="FilingTrace sections">
            <a className="rounded-lg bg-white px-4 py-2 text-[#10243b]" href="#upload">Upload a 10-K</a>
            <a className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="#demo">Sample demo</a>
            <a className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="#about">About</a>
            <a className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="#presentation">Presentation</a>
          </nav>
        </div>
      </header>

      <section id="upload" className={section}>
        <h2 className={heading}>Run FilingTrace on a new PDF</h2>
        <p className={copy}>Upload a 10-K to extract U.S. revenue, non-U.S. revenue, and share by fiscal period. Each supported result links to its source page.</p>
        <FilingTraceUpload />
      </section>

      <section id="demo" className={section}>
        <h2 className={heading}>Explore a filing</h2>
        <p className={copy}>Choose a filing and a page limit to compare recorded extractor runs. Open a cited page to check the result yourself.</p>
        <FilingTraceDemo />
        <div className="grid gap-4 md:grid-cols-2"><ShareLab /><CoverageLab /></div>
      </section>

      <section id="about" className={section}>
        <div>
          <h2 className={heading}>About</h2>
          <p className={`mt-3 ${copy}`}>FilingTrace is a rules-based Python pipeline for extracting U.S. and non-U.S. revenue from 10-Ks and computing non-U.S. revenue share when the filing supports it. It retains fiscal period, currency, source page, and the reason for an abstention.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {pipeline.map(([title, description]) => (
            <div key={title} className="rounded-xl border border-border bg-card p-4">
              <h3 className="font-heading font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
        <details className="rounded-xl border border-border bg-card p-5">
          <summary className="cursor-pointer font-heading text-lg font-semibold">Field specification</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
            <li>Use consolidated external revenue and preserve the issuer’s geography basis. Match the United States explicitly, and use a disclosed foreign aggregate or complete, non-overlapping foreign components.</li>
            <li>Keep financial amounts in millions of the stated reporting currency. Record the fiscal period-end date and physical PDF pages. Prefer audited notes, then the best comparable source.</li>
            <li>Compute 100 × non-U.S. ÷ (U.S. + non-U.S.) only for a compatible pair that partitions total revenue. Round once to two decimals, half up.</li>
            <li>Prefer the latest comparable filing for a period. Preserve original values and flag attribution changes or unresolved conflicts. Return an abstention when evidence is insufficient.</li>
          </ul>
        </details>

        <section id="benchmark" className={section}>
          <div>
            <h3 className="font-heading text-xl font-semibold">Benchmark and write-up</h3>
            <p className={`mt-2 ${copy}`}>33 labeled filings, 297 expected outcomes, and 99 timed runs. The initial 10-second p95 target was missed. The selected 12-page configuration reached 11.81 seconds, supporting a provisional 12.5-second local budget that still needs fresh validation.</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Benchmark by candidate-page limit</caption>
              <thead className="bg-muted/60"><tr>{["Pages", "Exact outcomes", "Answerable coverage", "Local p95", "LLM tokens"].map((value) => <th key={value} scope="col" className="px-4 py-3">{value}</th>)}</tr></thead>
              <tbody>
                {Object.entries(data.benchmarks).map(([limit, point]) => (
                  <tr key={limit} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-medium">{limit}</th>
                    <td className="px-4 py-3 tabular-nums">{point.exact}/{point.expected}</td>
                    <td className="px-4 py-3 tabular-nums">{(point.coverage * 100).toFixed(1)}%</td>
                    <td className="px-4 py-3 tabular-nums">{point.p95.toFixed(2)} s</td>
                    <td className="px-4 py-3 tabular-nums">{point.tokens}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <a href={`${assets}/tradeoff.png`} className="block overflow-hidden rounded-xl border border-border bg-white">
              <Image src={`${assets}/tradeoff.png`} alt="Accuracy versus p95 latency for one, four, and twelve candidate pages. Each configuration uses zero LLM tokens." width={1295} height={481} className="h-auto w-full" />
            </a>
            <a href={`${assets}/accuracy-coverage.png`} className="block overflow-hidden rounded-xl border border-border bg-white">
              <Image src={`${assets}/accuracy-coverage.png`} alt="Numeric accuracy stays at 100 percent as page-rank filtering changes answerable coverage." width={1295} height={428} className="h-auto w-full" />
            </a>
          </div>
          <p className={copy}>Exact outcome accuracy credits correct abstentions. Answerable coverage considers slots with a labeled number. In the 1-page run, all 20 missing shares coincided with a direct-field miss. A simulated +5% error in one direct value moved the share by about 1.1 percentage points at the median.</p>
          <a className={link} href={`${assets}/FilingTrace-report.pdf`} target="_blank" rel="noreferrer">Read the three-page report (PDF) <ArrowUpRight className="size-4" aria-hidden /></a>
        </section>

        <section id="presentation" className={section}>
          <h3 className="font-heading text-xl font-semibold">20-minute interview presentation</h3>
          <InterviewPresentation />
        </section>

        <section id="faq" className={section}>
          <h3 className="font-heading text-xl font-semibold">FAQs and live-change practice</h3>
          <div className="space-y-2">
            {faq.map(([question, answer]) => (
              <details key={question} className="rounded-lg border border-border bg-card px-4 py-3">
                <summary className="cursor-pointer text-sm font-medium">{question}</summary>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
