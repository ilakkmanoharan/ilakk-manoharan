import type { Metadata } from "next";
import Link from "next/link";
import { AboutNavigation } from "../navigation";

export const metadata: Metadata = {
  title: "FilingTrace Live Demo",
  description: "Walk through Amazon’s FY2024 10-K, the exact extraction results, and the source table.",
};

const pdfPage = "/filingtrace/filings/amazon.pdf#page=79";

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
    </>
  );
}
