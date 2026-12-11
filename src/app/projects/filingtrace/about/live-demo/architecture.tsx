const stages = [
  ["Parse PDF", "Extract text and retain physical page numbers."],
  ["Rank pages", "Score likely geographic revenue disclosures and shortlist candidates."],
  ["Extract tables", "Align geographic rows and fiscal-year columns. Filter out point-in-time asset tables."],
  ["Validate and publish", "Check period, units, and scope. Return cited values or record an abstention."],
];

const agents = [
  ["Page selection", "Prioritize geographic headings, explicit U.S. labels, fiscal-year columns, and revenue totals. Keep lower-ranked pages available for a bounded retry."],
  ["Table selection", "Favor revenue tables with compatible periods and geographic scope. Reject point-in-time asset tables, even when their country labels match."],
  ["Validation and retry", "Check units, periods, and reconciliation to comparable consolidated revenue. Expand the shortlist only when evidence is weak and the time and compute budget allows it. Otherwise record the reason for abstaining."],
];

export function LiveDemoArchitecture() {
  return (
    <section className="space-y-5 rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="pipeline-architecture">
      <h2 id="pipeline-architecture" className="scroll-mt-24 font-heading text-2xl font-semibold">Pipeline architecture and interview talking points</h2>
      <figure className="space-y-5">
        <figcaption className="text-sm font-semibold text-sky-700 dark:text-sky-300">Live today · Deterministic single-filing pipeline</figcaption>
        <ol className="flex flex-col gap-2 lg:flex-row">
          {stages.map(([title, detail], index) => (
            <li key={title} className="flex flex-1 flex-col items-center gap-2 lg:flex-row">
              {index > 0 && <span aria-hidden className="text-sky-600"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>}
              <div className="h-full w-full rounded-lg border border-sky-500/40 bg-sky-500/10 p-3 text-sm">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="space-y-3 rounded-xl border border-violet-500/40 bg-violet-500/10 p-4">
          <h3 className="font-semibold text-violet-700 dark:text-violet-300">Proposed · Automated agents with a bounded retry</h3>
          <ol className="grid gap-3 md:grid-cols-3">
            {agents.map(([title, detail]) => (
              <li key={title} className="rounded-lg border border-violet-500/30 bg-card p-3 text-sm">
                <h4 className="font-semibold">{title}</h4>
                <p className="mt-1 text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm font-medium">Weak evidence → expand candidate pages within budget → extract and validate again.</p>
        </div>
      </figure>
      <div className="space-y-3 text-sm leading-6">
        <h3 className="font-heading text-lg font-semibold">What to point at and say</h3>
        <p><strong>Point to ranking and validation.</strong> “The live pipeline ranks pages before inspecting tables. Amazon has a complete split that reconciles to the total. Disney’s Americas grouping leaves the requested split unsupported.”</p>
        <p><strong>Point to table selection and the retry path.</strong> “Uber shows why geographic keywords alone are insufficient. The ‘As of’ heading marks a point-in-time asset table. In the proposed design, agents use those signals to prune tables and revisit lower-ranked pages only when more evidence could help.”</p>
        <p><strong>Point to the budget.</strong> “I’d compare the adaptive retry with a fixed shortlist on frozen, page-cited ground truth. I’d track numeric accuracy, answerable coverage, correct abstentions, p95 latency, and compute cost per filing. The live system makes zero runtime LLM calls. I’d profile PDF parsing first and keep the retry if it improves quality within the time and cost budget.”</p>
      </div>
    </section>
  );
}
