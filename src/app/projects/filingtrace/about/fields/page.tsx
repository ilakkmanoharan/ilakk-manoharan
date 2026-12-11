import type { Metadata } from "next";
import { AboutNavigation } from "../navigation";

export const metadata: Metadata = {
  title: "FilingTrace Field Guide",
  description: "Definitions, formulas, examples, and evidence requirements for direct and derived 10-K fields.",
};

type Field = {
  name: string;
  definition: string;
  formula: string;
  example: string;
  evidence: string;
};

const selected: Field[] = [
  { name: "U.S. revenue · Direct", definition: "Consolidated external revenue that the company attributes to the United States for a fiscal period.", formula: "Read the U.S. revenue amount in the filing and normalize it to millions of the reporting currency.", example: "$600 million attributed to the United States.", evidence: "Use the geographic revenue table or note and retain its attribution basis, such as customer location. An Americas row alone cannot establish U.S. revenue." },
  { name: "Non-U.S. revenue · Direct", definition: "Consolidated external revenue attributed to countries outside the United States for the same period.", formula: "Read the disclosed foreign total. If needed, add a complete set of non-overlapping foreign revenue rows from the same disclosure.", example: "Canada $100M + Europe $200M + other foreign markets $100M = $400M.", evidence: "Check that the rows cover all foreign markets on the same reporting basis. Keep the disclosed currency, fiscal period, and PDF source pages." },
  { name: "Non-U.S. revenue share · Derived", definition: "The percentage of consolidated revenue generated outside the United States.", formula: "100 × non-U.S. revenue ÷ (U.S. revenue + non-U.S. revenue).", example: "100 × $400M ÷ ($600M + $400M) = 40.00%.", evidence: "Calculate only when the two inputs partition consolidated revenue and the denominator is positive. Round once to two decimals, half up. If an input is missing or an unallocated amount prevents reconciliation, abstain." },
];

const direct: Field[] = [
  { name: "Segment revenue", definition: "Sales attributable to a named business unit.", formula: "Read the segment’s external revenue for the stated fiscal period.", example: "Cloud segment external revenue = $500M.", evidence: "Segment note. Use external revenue consistently and check whether the disclosure includes intersegment sales." },
  { name: "Segment operating profit", definition: "Operating profit attributed to a named business unit under the company’s segment reporting basis.", formula: "Read the disclosed segment operating profit amount.", example: "Cloud segment operating profit = $75M.", evidence: "Segment note. Record the company’s exact profit measure and check that it matches the segment and period used for revenue." },
  { name: "Prior-year regional revenue", definition: "Sales attributed to a named region in the previous fiscal year.", formula: "Read the prior-year column for that region, using a comparable prior-year disclosure if needed.", example: "Europe revenue in the preceding fiscal year = $160M.", evidence: "Geographic revenue note. Check that geography, currency, and reporting basis match the current period." },
  { name: "Operating count", definition: "The number of units in an issuer-defined operating metric, such as locations or subscribers.", formula: "Read the disclosed count and preserve its unit and measurement date or period.", example: "Stores open at fiscal year-end = 250.", evidence: "Operating metrics table or note. Distinguish end-of-period counts from period averages." },
];

const derived: Field[] = [
  { name: "Segment operating margin", definition: "The operating profit a segment earns per dollar of segment revenue, expressed as a percentage.", formula: "100 × segment operating profit ÷ segment revenue.", example: "100 × $75M ÷ $500M = 15%.", evidence: "Pair the same segment, period, and reporting basis. Revenue must be positive and match the scope of the profit measure." },
  { name: "Year-over-year regional revenue growth", definition: "How much revenue in a region increased or decreased compared with the prior fiscal year.", formula: "100 × (current regional revenue − prior regional revenue) ÷ prior regional revenue.", example: "100 × ($200M − $160M) ÷ $160M = 25%.", evidence: "Use comparable consecutive periods and a positive prior-year value. Check for changes to the geographic definition or reporting basis." },
  { name: "Revenue per location", definition: "Average annual revenue per operating location across the group being measured.", formula: "Annual revenue for the group ÷ average location count for the same period and group.", example: "$500M ÷ 250 average locations = $2M per location.", evidence: "Use comparable location revenue and a positive average count. A year-end count would define a different metric." },
];

function FieldCards({ fields, color }: { fields: Field[]; color: string }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {fields.map(({ name, definition, formula, example, evidence }) => (
        <article key={name} className={`rounded-xl border p-5 ${color}`}>
          <h4 className="font-heading text-lg font-semibold">{name}</h4>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{definition}</p>
          <dl className="mt-4 space-y-3 text-sm leading-6">
            <div><dt className="font-semibold">Formula or read rule</dt><dd>{formula}</dd></div>
            <div><dt className="font-semibold">Example</dt><dd>{example}</dd></div>
            <div><dt className="font-semibold">What to verify</dt><dd className="text-muted-foreground">{evidence}</dd></div>
          </dl>
        </article>
      ))}
    </div>
  );
}

export default function FilingTraceFieldsPage() {
  return (
    <>
      <AboutNavigation current="Fields" />
      <header className="rounded-2xl border border-violet-400/40 bg-linear-to-br from-violet-500/15 via-sky-500/10 to-emerald-500/10 p-6 sm:p-8">
        <h2 className="font-heading text-3xl font-semibold">10-K field guide</h2>
        <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">Choose two meaningful numbers disclosed in a table or note and calculate one field from at least two extracted values. The brief leaves the field choices open. Avoid simple top-line totals, and use the same definitions across reports.</p>
      </header>
      <section className="space-y-4" aria-labelledby="chosen-fields">
        <h3 id="chosen-fields" className="font-heading text-2xl font-semibold">The three fields FilingTrace extracts</h3>
        <p className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm font-semibold">U.S. revenue + non-U.S. revenue → check against consolidated revenue → calculate non-U.S. share</p>
        <FieldCards fields={selected} color="border-sky-400/40 bg-sky-500/10" />
      </section>
      <section className="space-y-4" aria-labelledby="direct-options">
        <h3 id="direct-options" className="font-heading text-2xl font-semibold">Other direct field options</h3>
        <FieldCards fields={direct} color="border-violet-400/40 bg-violet-500/10" />
      </section>
      <section className="space-y-4" aria-labelledby="derived-options">
        <h3 id="derived-options" className="font-heading text-2xl font-semibold">Other derived field options</h3>
        <p className="text-sm text-muted-foreground">Choose a compatible pair of inputs for each calculation. For regional growth, the pair is current and prior regional revenue.</p>
        <FieldCards fields={derived} color="border-emerald-400/40 bg-emerald-500/10" />
      </section>
    </>
  );
}
