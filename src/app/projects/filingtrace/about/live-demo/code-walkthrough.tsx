import excerpts from "./extractor-excerpts.json";

function CodeExcerpt({ excerpt, label }: {
  excerpt: { source: string; text: string };
  label: string;
}) {
  return (
    <div className="space-y-2">
      <pre tabIndex={0} aria-label={label} className="overflow-x-auto rounded-xl bg-[#10243b] p-4 text-xs leading-6 text-slate-100 sm:text-sm"><code>{excerpt.text}</code></pre>
      <a href={excerpt.source} target="_blank" rel="noreferrer" className="text-sm font-medium text-primary underline underline-offset-4">{label}</a>
    </div>
  );
}

export function CodeWalkthrough() {
  return (
    <section id="code-walkthrough" aria-labelledby="code-walkthrough-title" className="scroll-mt-24 space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <h2 id="code-walkthrough-title" className="font-heading text-2xl font-semibold">From page retrieval to highlighted evidence</h2>
      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">Retrieve the top candidate pages</h3>
        <p className="text-sm leading-6">The eligibility check requires revenue language plus geographic or recognized disclosure evidence. The lexical score then rewards matches in the page text. Amazon page 79 scored <strong>35</strong> from a U.S. reference (+2), three geographic phrase matches (+3), a numeric U.S. row (+20), and a country net sales heading (+10). Qualifying revenue prose can also add 20 points.</p>
        <CodeExcerpt excerpt={excerpts.ranking} label="View rank_pages in filingtrace.py" />
        <p className="text-sm leading-6">Sorting tuples by negative score puts the highest score first and breaks ties by earlier page number. The top-k slice caps detailed extraction after the document-wide text pass. With a cap of 12, Amazon qualified six pages in order: <strong>79, 28, 33, 34, 32, 38</strong>.</p>
      </div>
      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">Read the numbers and validate the share</h3>
        <p className="text-sm leading-6">The parser uses PDF layout spacing to separate labels from amounts. It skips percentage tokens in amount rows, treats dashes as missing, and parses amounts with <code>Decimal</code>, including negatives shown in parentheses.</p>
        <CodeExcerpt excerpt={excerpts.cells} label="View numeric_row and amount_cells in revenue.py" />
        <p className="text-sm leading-6">The extractor aligns each value to its fiscal-year column and reconciles the U.S. and foreign rows against a comparable total. The share requires compatible evidence from one disclosure, matching units and geographic attribution, and a positive denominator. It rounds half up to two decimals.</p>
        <CodeExcerpt excerpt={excerpts.columns} label="View fiscal column selection and reconciliation" />
        <CodeExcerpt excerpt={excerpts.share} label="View share validation and calculation" />
      </div>
      <div className="space-y-3">
        <h3 className="font-heading text-xl font-semibold">Verified Amazon clicks</h3>
        <p className="text-sm leading-6">The browser checks the cited page, fiscal year, source labels, and matching amounts before making a result number clickable. For an uploaded filing, it locates the cells using the PDF’s positioned text. The checks below verified the highlights in the selected column and checked that the other year columns stayed unmarked.</p>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6">
          <li><strong>FY2024 demo · 199,944</strong> highlights only the four foreign rows on page 79: 40,856 + 37,855 + 27,401 + 93,832.</li>
          <li><strong>FY2024 demo · 31.34%</strong> highlights those same rows plus the U.S. amount of 438,015 and the consolidated total of 637,959.</li>
          <li><strong>FY2023 upload · 179,148 and 31.17%</strong> highlights the 2023 foreign rows on page 81. The share also highlights U.S. revenue of 395,637 and shows the denominator as the sum of U.S. and foreign revenue.</li>
          <li><strong>FY2023 upload · 157,870</strong> highlights only the 2022 foreign rows on page 81, leaving the 2023 column unmarked.</li>
        </ul>
        <div className="flex flex-wrap gap-4 text-sm font-medium text-primary">
          <a className="underline underline-offset-4" href="/projects/filingtrace#upload">Run extraction</a>
          <a className="underline underline-offset-4" href="/filingtrace/filings/amazon.pdf#page=79">FY2024 PDF page 79</a>
          <a className="underline underline-offset-4" href="https://s2.q4cdn.com/299287126/files/doc_financials/2024/ar/Amazon-com-Inc-2023-Annual-Report.pdf#page=81">FY2023 PDF page 81</a>
        </div>
      </div>
    </section>
  );
}
