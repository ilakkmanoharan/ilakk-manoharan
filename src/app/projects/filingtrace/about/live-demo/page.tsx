import type { Metadata } from "next";
import Link from "next/link";
import { AboutNavigation } from "../navigation";
import { CodeWalkthrough } from "./code-walkthrough";
import { LiveDemoArchitecture } from "./architecture";
import { RankingWalkthrough } from "./ranking-walkthrough";

export const metadata: Metadata = {
  title: "FilingTrace Live Demo",
  description: "Walk through live extraction on Amazon, Disney, and Uber FY2024 10-Ks, including results, sources, and interview scripts.",
};

const pdfPage = "/filingtrace/filings/amazon.pdf#page=79";

const uberPage = "/filingtrace/filings/uber.pdf#page=123";
const uberResults = [
  ["2024", "$21,429", "$22,549", "51.27%"],
  ["2023", "$18,620", "$18,661", "50.05%"],
  ["2022", "$17,953", "$13,924", "43.68%"],
];

const uberWalkthrough = [
  {
    title: "Run Uber",
    action: "Choose Select a tested 10-K → Uber · FY2024 → 12 candidate pages → Run extraction.",
    script: "Uber is our regression example. In the first live run, two foreign asset figures slipped into the revenue output, and four fields were left blank. Three of nine values matched the ground truth. After the fix, this live run matches all nine.",
  },
  {
    title: "Show the two tables",
    action: "Open PDF page 123 and point to the headings above both tables in Geographic Information.",
    script: "The upper table says Year Ended December 31 and reports revenue earned over the full year. The lower table says As of December 31 and reports long-lived assets at a point in time. Both tables repeat geographic labels. The parser used to associate the separate year row under As of with the revenue section above it.",
  },
  {
    title: "Explain and verify the fix",
    action: "Point to the 2024 revenue column and then to the 2024 result.",
    script: "The fix excludes point-in-time tables from revenue extraction, including when the years appear on the next line. In the revenue table, the U.S. is $21,429 million and the U.K. plus All other countries is $8,373 million plus $14,176 million, or $22,549 million. Dividing that by total revenue of $43,978 million gives 51.27%. We added a regression test with both tables on one page.",
  },
];

const disneyPage = "/filingtrace/filings/disney.pdf#page=97";
const disneyPeriods = [
  ["2024", "2024-09-28"],
  ["2023", "2023-09-30"],
  ["2022", "2022-10-01"],
];

const results = [
  ["2024", "$438,015", "$199,944", "31.34%"],
  ["2023", "$395,637", "$179,148", "31.17%"],
  ["2022", "$356,113", "$157,870", "30.72%"],
];

const walkthrough = [
  {
    title: "Start the live run",
    action: "Open the extractor. Choose Select a tested 10-K, pick Amazon · FY2024, leave Candidate pages at 12, and click Run extraction.",
    script: "FilingTrace reads the PDF, ranks pages likely to contain geographic revenue, and extracts the values by fiscal year.",
  },
  {
    title: "Open the evidence",
    action: "Click the 2024 source link. On PDF page 79, scroll to the country net sales table in the lower half and point to the 2024 column.",
    script: "Amazon discloses U.S. net sales of $438,015 million. FilingTrace adds Germany, the United Kingdom, Japan, and Rest of world to get $199,944 million outside the U.S.",
  },
  {
    title: "Explain the derived share",
    action: "Point to the Consolidated row, then return to the extraction result.",
    script: "The two amounts add up to Amazon’s disclosed consolidated total of $637,959 million. Dividing $199,944 million by that total gives 31.34% after rounding. The same table supports all three fiscal years.",
  },
  {
    title: "Close with the quality trade-off",
    action: "Show the Candidate pages setting again.",
    script: "If the filing doesn’t give enough evidence to establish the split, FilingTrace leaves the unsupported field blank. I compare candidate-page limits by measuring how often the system recovers supported values and how long the run takes.",
  },
];

export default function FilingTraceLiveDemoPage() {
  return (
    <>
      <AboutNavigation current="Live Demo" />
      <section className="space-y-3 rounded-2xl border border-violet-400/40 bg-violet-500/10 p-6 sm:p-8" aria-labelledby="short-interview-script">
        <h2 id="short-interview-script" className="font-heading text-2xl font-semibold">60-second interview script</h2>
        <blockquote className="max-w-3xl space-y-3 border-l-2 border-violet-500 pl-4 text-sm leading-6 sm:text-base">
          <p>“I’ll start with Amazon. It reports a U.S. row and a complete set of foreign rows. FilingTrace adds the foreign rows, checks the consolidated total, and cites the table behind the 31.34% non-U.S. share.”</p>
          <p>“Next is Disney. It groups the U.S. into Americas, so FilingTrace leaves the split and share blank. I count that as a correct abstention because the filing doesn’t support those values.”</p>
          <p>“Finally, Uber shows a failure we fixed. Its revenue and assets tables repeat geographic labels. We taught the parser to recognize the assets table’s point-in-time heading and added a regression test. The same PDF went from three correct values to nine.”</p>
          <p>“I measure quality against page-cited ground truth, tracking accuracy and coverage separately. At the same 12-page candidate limit, these runs took about 5, 8, and 33 seconds inside the extractor. Those are individual runs, so I use benchmark p95 to compare processing time across configurations. The pipeline makes zero runtime LLM calls, and parsing and hosting still cost money. I’d profile parsing first, then check whether each change improves quality enough to justify its time and compute cost.”</p>
        </blockquote>
      </section>
      <RankingWalkthrough />
      <CodeWalkthrough />
      <LiveDemoArchitecture />
      <header className="rounded-2xl border border-sky-400/40 bg-linear-to-br from-sky-500/15 via-violet-500/10 to-emerald-500/10 p-6 sm:p-8">
        <h2 className="font-heading text-3xl font-semibold tracking-tight">Live demo · Amazon FY2024</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">One country net sales table supports all nine results. The verified run used a 12-candidate-page limit and took 4.79 seconds inside the extractor.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="/projects/filingtrace#upload">Open live extractor</Link>
          <a className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold" href={pdfPage} target="_blank" rel="noreferrer">Open PDF page 79</a>
        </div>
      </header>
      <section className="space-y-4" aria-labelledby="amazon-results">
        <h3 id="amazon-results" className="font-heading text-2xl font-semibold">Exact live results</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[460px] text-left text-sm">
            <caption className="sr-only">Amazon net sales by fiscal year, in millions of U.S. dollars, with non-U.S. share.</caption>
            <thead className="bg-muted/60">
              <tr>{["Fiscal year", "U.S. revenue (USD millions)", "Non-U.S. revenue (USD millions)", "Non-U.S. share"].map((label) => (
                <th key={label} scope="col" className="px-4 py-3">{label}</th>
              ))}</tr>
            </thead>
            <tbody>
              {results.map(([year, us, nonUs, share]) => (
                <tr key={year} className="border-t border-border tabular-nums">
                  <th scope="row" className="px-4 py-3">{year}</th>
                  <td className="px-4 py-3">{us}</td>
                  <td className="px-4 py-3">{nonUs}</td>
                  <td className="px-4 py-3 font-semibold">{share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted-foreground">All nine results cite <a className="font-medium text-primary underline underline-offset-4" href={pdfPage} target="_blank" rel="noreferrer">PDF page 79 (printed page 67)</a>.</p>
      </section>
      <section className="space-y-4" aria-labelledby="amazon-script">
        <h3 id="amazon-script" className="font-heading text-2xl font-semibold">Interview walkthrough</h3>
        <ol className="grid gap-4 lg:grid-cols-2">
          {walkthrough.map(({ title, action, script }, index) => (
            <li key={title} className="space-y-3 rounded-xl border border-border bg-card p-5">
              <h4 className="font-heading text-lg font-semibold">{index + 1}. {title}</h4>
              <p className="text-sm leading-6 text-muted-foreground">{action}</p>
              <blockquote className="border-l-2 border-sky-500 pl-3 text-sm leading-6">“{script}”</blockquote>
            </li>
          ))}
        </ol>
      </section>
      <section className="space-y-5 border-t border-border pt-8" aria-labelledby="disney-demo">
        <header className="rounded-2xl border border-amber-400/40 bg-linear-to-br from-amber-500/15 to-violet-500/10 p-6 sm:p-8">
          <h2 id="disney-demo" className="font-heading text-3xl font-semibold tracking-tight">Live demo · Disney FY2024</h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Disney reports revenue for the Americas, Europe, and Asia Pacific. Its consolidated table groups the U.S. with other markets in the Americas. The verified run resolved all three periods and returned nine abstentions at the 12-candidate-page limit in 7.57 seconds inside the extractor.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="/projects/filingtrace#upload">Open live extractor</Link>
            <a className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold" href={disneyPage} target="_blank" rel="noreferrer">Open Disney PDF page 97</a>
          </div>
        </header>
        <h3 className="font-heading text-2xl font-semibold">Exact live results</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[540px] text-left text-sm">
            <caption className="sr-only">Disney abstention results and resolved fiscal period end dates.</caption>
            <thead className="bg-muted/60">
              <tr>{["Fiscal year", "Period end", "U.S. revenue", "Non-U.S. revenue", "Non-U.S. share"].map((label) => (
                <th key={label} scope="col" className="px-4 py-3">{label}</th>
              ))}</tr>
            </thead>
            <tbody>
              {disneyPeriods.map(([year, end]) => (
                <tr key={year} className="border-t border-border tabular-nums">
                  <th scope="row" className="px-4 py-3">{year}</th>
                  <td className="px-4 py-3">{end}</td>
                  <td className="px-4 py-3">Not found</td>
                  <td className="px-4 py-3">Not found</td>
                  <td className="px-4 py-3">Not found</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">The extractor returned “no qualifying disclosed value” for both revenue amounts and “requires compatible U.S. and non-U.S. values from one disclosure” for the share. <a className="font-medium text-primary underline underline-offset-4" href={disneyPage} target="_blank" rel="noreferrer">PDF page 97 (printed page 91)</a> is a ranked candidate and the ground-truth reference for the abstentions. The returned fields have no value citations.</p>
        <h3 className="font-heading text-2xl font-semibold">What to say in the interview</h3>
        <ol className="grid gap-4 lg:grid-cols-3">
          <li className="space-y-2 rounded-xl border border-border bg-card p-5">
            <h4 className="font-heading font-semibold">1. Run Disney</h4>
            <p className="text-sm text-muted-foreground">Choose Select a tested 10-K → Disney · FY2024 → 12 candidate pages → Run extraction.</p>
            <blockquote className="border-l-2 border-amber-500 pl-3 text-sm leading-6">“Disney tests what FilingTrace does when the filing doesn’t support the requested numbers. The extractor found three fiscal periods and left all three fields blank in each one.”</blockquote>
          </li>
          <li className="space-y-2 rounded-xl border border-border bg-card p-5">
            <h4 className="font-heading font-semibold">2. Show the geographic table</h4>
            <p className="text-sm text-muted-foreground">Open ranked candidate page 97 and point to the 2024 rows.</p>
            <blockquote className="border-l-2 border-amber-500 pl-3 text-sm leading-6">“Disney reports $72,162 million for the Americas, $10,279 million for Europe, and $8,920 million for Asia Pacific. The Americas includes the U.S. and other markets. Europe plus Asia Pacific would omit the non-U.S. portion of the Americas.”</blockquote>
          </li>
          <li className="space-y-2 rounded-xl border border-border bg-card p-5">
            <h4 className="font-heading font-semibold">3. Explain the abstention</h4>
            <p className="text-sm text-muted-foreground">Return to the results and point to the share field.</p>
            <blockquote className="border-l-2 border-amber-500 pl-3 text-sm leading-6">“Without a supported U.S. and non-U.S. split, there’s no defensible share to calculate. I score this as a correct abstention because the ground truth also marks these fields as unavailable. If the filing did support a value and FilingTrace missed it, that would count as an extraction miss.”</blockquote>
          </li>
        </ol>
      </section>
      <section className="space-y-5 border-t border-border pt-8" aria-labelledby="uber-demo">
        <header className="rounded-2xl border border-violet-400/40 bg-linear-to-br from-violet-500/15 to-sky-500/10 p-6 sm:p-8">
          <h2 id="uber-demo" className="font-heading text-3xl font-semibold tracking-tight">Live demo · Uber FY2024</h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Uber puts geographic revenue and long-lived assets on the same page. The original run matched 3 of 9 values. The live rerun with a 12-candidate-page limit matched all 9 values and their source page in 33.01 seconds inside the extractor.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="/projects/filingtrace#upload">Open live extractor</Link>
            <a className="rounded-lg border border-border bg-card px-4 py-2 text-sm font-semibold" href={uberPage} target="_blank" rel="noreferrer">Open Uber PDF page 123</a>
          </div>
        </header>
        <h3 className="font-heading text-2xl font-semibold">Exact live results</h3>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[460px] text-left text-sm">
            <caption className="sr-only">Uber revenue by fiscal year, in millions of U.S. dollars, with non-U.S. share.</caption>
            <thead className="bg-muted/60">
              <tr>{["Fiscal year", "U.S. revenue (USD millions)", "Non-U.S. revenue (USD millions)", "Non-U.S. share"].map((label) => (
                <th key={label} scope="col" className="px-4 py-3">{label}</th>
              ))}</tr>
            </thead>
            <tbody>
              {uberResults.map(([year, us, nonUs, share]) => (
                <tr key={year} className="border-t border-border tabular-nums">
                  <th scope="row" className="px-4 py-3">{year}</th>
                  <td className="px-4 py-3">{us}</td>
                  <td className="px-4 py-3">{nonUs}</td>
                  <td className="px-4 py-3 font-semibold">{share}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">All nine results cite <a className="font-medium text-primary underline underline-offset-4" href={uberPage} target="_blank" rel="noreferrer">PDF page 123 (printed page 121)</a>. On that page, the 2024 foreign long-lived assets figure is $353 million. The 2024 foreign revenue total is $22,549 million.</p>
        <h3 className="font-heading text-2xl font-semibold">What to say in the interview</h3>
        <ol className="grid gap-4 lg:grid-cols-3">
          {uberWalkthrough.map(({ title, action, script }, index) => (
            <li key={title} className="space-y-2 rounded-xl border border-border bg-card p-5">
              <h4 className="font-heading font-semibold">{index + 1}. {title}</h4>
              <p className="text-sm text-muted-foreground">{action}</p>
              <blockquote className="border-l-2 border-violet-500 pl-3 text-sm leading-6">“{script}”</blockquote>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
