const signals = [
  ["U.S. reference present", 2],
  ["Three geography matches: two “attributed to countries” matches and one “Rest of world”", 3],
  ["Explicit numeric United States row", 20],
  ["Strong heading: “Net sales attributed to countries”", 10],
] as const;

const examples = [
  {
    name: "Disney", page: "97", url: "/filingtrace/filings/disney.pdf#page=97",
    show: "Point to Americas ($72,162M), Europe ($10,279M), and Asia Pacific ($8,920M) in the FY2024 Total column. Then show the nine Not found results.",
    say: "Americas includes the U.S. and other markets. Europe plus Asia Pacific leaves out foreign revenue in the Americas. The filing does not support the requested split, so leaving all nine fields blank is a correct abstention.",
  },
  {
    name: "Uber", page: "123", url: "/filingtrace/filings/uber.pdf#page=123",
    show: "Point to Year Ended over revenue and As of over long-lived assets. Compare $353M in foreign assets with $22,549M in foreign revenue.",
    say: "The page ranked first, but the original parser carried the revenue context into the assets table. I fixed recognition of the point-in-time heading when the years appear on the next line and added a regression test. The rerun went from 3/9 to 9/9 and returned a 51.27% FY2024 non-U.S. revenue share.",
  },
  {
    name: "AMD", page: "89", url: "https://ir.amd.com/financial-information/sec-filings/content/0001193125-25-067185/0001193125-25-067185.pdf#page=89",
    show: "Point to the fiscal dates and the external-customer sales table. For FY2024, show $8,693M U.S. and $25,785M total.",
    say: "The right page ranked first, but detached date headers blocked extraction. I repaired the headers and recognized the external-sales total for reconciliation. Both modes went from 0/9 to 9/9. Adaptive inspected one page versus four and used 2.14 versus 2.70 median local CPU seconds.",
  },
  {
    name: "AT&T", page: "63", url: "https://investors.att.com/~/media/Files/A/ATT-IR-V2/financial-reports/annual-reports/2024/complete-annual-report-2024.pdf#page=63",
    show: "Point to the paired FY2024 columns. The U.S. row has $116,882M revenue beside $125,573M net property, plant, and equipment.",
    say: "This table interleaves two measures for each year. I restored compact headers and required a matching revenue and PP&E pattern before selecting revenue cells. Both modes went from 0/9 to 9/9.",
  },
  {
    name: "Cisco", page: "122", url: "https://www.cisco.com/c/dam/en_us/about/annual-reports/2024-cisco-full-annual-report.pdf#page=122",
    show: "Point to the U.S. revenue sentence on page 122 and the international long-lived assets row on page 123.",
    say: "The audited note reports $28.7B in FY2024 U.S. revenue in prose. I added support for repeated billion units and fiscal-year labels. Both modes recovered three U.S. values and kept six correct foreign-field abstentions.",
  },
];

export function RankingWalkthrough() {
  return (
    <section className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="ranking-walkthrough">
      <h2 id="ranking-walkthrough" className="scroll-mt-24 font-heading text-2xl font-semibold">Step-by-step walkthrough · Amazon and five follow-ups</h2>
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-6">
        <li><strong>Run.</strong> Select Amazon · FY2024, leave Candidate pages at 12, and click Run extraction. The browser posts the hosted PDF bytes to the FastAPI endpoint on Vercel.</li>
        <li><strong>Parse.</strong> pypdf reads the text layer across all 91 pages and retains physical page numbers. Document-wide text supplies fiscal context. Detailed extraction uses layout spacing on candidate pages.</li>
        <li><strong>Rank.</strong> The fixed-mode uploader shortlisted pages <strong>79, 28, 33, 34, 32, and 38</strong>, in that order. Six pages qualified under the 12-page cap. Page 79 earned 35 points from the signals below.</li>
        <li><strong>Extract and validate.</strong> Open the country net sales table on PDF page 79, printed page 67. Point to the 2024 U.S. row ($438,015M), then Germany, United Kingdom, Japan, and Rest of world. Those four rows sum to $199,944M. Together the two amounts reconcile to $637,959M, and the foreign share rounds to 31.34%.</li>
        <li><strong>Show the result.</strong> Return to the browser output. All nine numeric results across 2022–2024 cite page 79. Explain which figure is disclosed, which is aggregated, and which is calculated.</li>
      </ol>
      <div className="rounded-xl border border-sky-400/40 bg-sky-500/10 p-4">
        <h3 className="font-semibold">Why Amazon PDF page 79 scores 35 points</h3>
        <dl className="mt-3 space-y-2 text-sm">
          {signals.map(([label, score]) => (
            <div key={label} className="flex justify-between gap-4"><dt>{label}</dt><dd className="font-semibold tabular-nums">+{score}</dd></div>
          ))}
          <div className="flex justify-between gap-4 border-t border-border pt-2 font-semibold"><dt>Total ranking score</dt><dd>35</dd></div>
        </dl>
      </div>
      <blockquote className="border-l-2 border-sky-500 pl-3 text-sm leading-6">“This is rules-based lexical retrieval. The score decides which pages to inspect first. The table rows, fiscal periods, and reconciliation determine which values to return.”</blockquote>
      <a className="inline-block text-sm font-medium text-primary underline underline-offset-4" href="/filingtrace/filings/amazon.pdf#page=79" target="_blank" rel="noreferrer">Open Amazon PDF page 79</a>
      <h3 className="font-heading text-xl font-semibold">What to show and say for the other filings</h3>
      <div className="grid gap-4 lg:grid-cols-2">
        {examples.map(({ name, page, url, show, say }) => (
          <article key={name} className="space-y-2 rounded-xl border border-border p-4 text-sm leading-6">
            <h4 className="font-heading text-lg font-semibold">{name}</h4>
            <p><strong>Show.</strong> {show}</p>
            <p><strong>Say.</strong> “{say}”</p>
            <a className="inline-block font-medium text-primary underline underline-offset-4" href={url} target="_blank" rel="noreferrer">Open {name} PDF page {page}</a>
          </article>
        ))}
      </div>
      <p className="text-sm leading-6 text-muted-foreground">Close by distinguishing a page-ranking miss, a parser miss, and insufficient disclosure. Compare quality and the time and compute spent to recover supported values. <a className="font-medium text-primary underline underline-offset-4" href="https://github.com/ilakkmanoharan/FilingTrace/tree/00472b5/evaluation/adaptive-refinement" target="_blank" rel="noreferrer">Open the paired benchmark and raw runs</a></p>
    </section>
  );
}
