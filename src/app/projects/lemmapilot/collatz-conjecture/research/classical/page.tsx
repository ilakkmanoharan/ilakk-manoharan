import type { Metadata } from "next";
import Link from "next/link";
import record from "../classical-collatz-index.json";
import { LeanCode, Module, Prose, References, ResearchHeader, Section, linkClass, projectPath, researchPath } from "../research-ui";
import type { Reference } from "../research-ui";

type Proof = {
  declaration: string;
  statement?: string;
  lean?: string;
  status?: string;
  toolchain?: string;
  axioms?: string | readonly string[] | null;
  axiomsRecorded?: boolean;
  pr?: string;
  source?: string;
  report?: string;
  links?: readonly Reference[];
};

type Hypothesis = {
  id: string;
  title: string;
  status: string;
  statement?: string;
  lean?: string;
  proof?: string;
  links?: readonly Reference[];
};

type Reduction = Hypothesis & {
  kind: string;
  credit?: string;
  hypotheses?: readonly Hypothesis[];
  evidence?: readonly Proof[];
  paperLinks?: readonly Reference[];
  mathlib?: readonly number[];
  requires?: readonly string[];
  remainingScope?: string;
};

type MathlibItem = {
  id: string;
  number?: number | null;
  track?: "classical" | "fractal";
  title: string;
  status: string;
  build?: string;
  statement?: string;
  scope?: string;
  lean?: string;
  declarations?: readonly Proof[];
  paperLinks?: readonly Reference[];
  paperLinksInPr?: readonly Reference[];
  links?: readonly Reference[];
  pr?: string | { url: string; number?: number; state?: string } | null;
  fork?: string | { url: string } | null;
  dependsOn?: readonly (string | number)[];
};

const data = record as unknown as {
  title: string;
  statement: string;
  lean: string;
  status: string;
  links: readonly Reference[];
  reductions: readonly Reduction[];
  mathlib: readonly MathlibItem[];
};

export const metadata: Metadata = {
  title: "Classical Collatz reductions and Lean proofs | LemmaPilot",
  description: "Classical Collatz reductions, explicit hypotheses, and checked Lean results with papers and Mathlib pull requests.",
  authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
};

const reductionGroups: Record<string, string> = {
  registered: "Registered reductions",
  "registered-descendant": "Registered follow-ups",
  research: "Research reductions and supporting proofs",
  "research-proof": "Supporting Lean proofs",
  "research-proposal": "Proposed statements",
  "left-to-solve-exact": "Recent exact checker reductions",
};
const mathlibByNumber = new Map(data.mathlib.flatMap((entry) => entry.number ? [[entry.number, entry] as const] : []));

function LeanEvidence({ proof }: { proof: Proof }) {
  const axioms = typeof proof.axioms === "string"
    ? proof.axioms
    : proof.axioms?.length
      ? proof.axioms.join(", ")
      : proof.axioms && proof.axiomsRecorded !== false ? "None reported by the kernel" : undefined;
  const links = [...(proof.links ?? [])];
  if (proof.source) links.push({ label: proof.report === proof.source ? "Lean source and axiom report" : "Lean source", url: proof.source });
  if (proof.report && proof.report !== proof.source) links.push({ label: "Axiom report", url: proof.report });
  if (proof.pr) links.push({ label: "Source PR", url: proof.pr });
  return (
    <li className="min-w-0 space-y-2 border-l-2 border-emerald-700/45 pl-4">
      <h4 className="break-all font-mono text-sm font-semibold">{proof.declaration}</h4>
      {(proof.status || proof.toolchain) && <p className="text-xs font-medium text-muted-foreground">{[proof.status, proof.toolchain].filter(Boolean).join(" · ")}</p>}
      {proof.statement && <Prose>{proof.statement}</Prose>}
      <LeanCode text={proof.lean} />
      {axioms && <p className="text-xs text-muted-foreground">Axioms · {axioms}</p>}
      <References links={links} />
    </li>
  );
}

function ReductionRecord({ entry }: { entry: Reduction }) {
  const mathlib = (entry.mathlib ?? []).flatMap((number) => {
    const match = mathlibByNumber.get(number);
    const url = typeof match?.pr === "string" ? match.pr : match?.pr?.url;
    return url ? [{ label: `Mathlib PR #${number}`, url }] : [];
  });
  return (
    <Module id={entry.id} title={`${entry.id} · ${entry.title}`} status={entry.status}>
      {entry.credit && <p className="text-sm text-muted-foreground">Proof credit · {entry.credit}</p>}
      {entry.statement && <Prose>{entry.statement}</Prose>}
      <LeanCode text={entry.lean} />
      {entry.proof && <Prose>{entry.proof}</Prose>}
      {entry.remainingScope && <p className="border-l-2 border-amber-600/60 pl-3 text-sm leading-6 text-muted-foreground"><strong>Remaining scope.</strong> {entry.remainingScope}</p>}
      {!!entry.requires?.length && (
        <ul aria-label="Required hypotheses" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {entry.requires.map((id) => <li key={id}>
            {entry.hypotheses?.some((hypothesis) => hypothesis.id === id)
              ? <a className={linkClass} href={`#${entry.id}-${id}`}>{id}</a>
              : <span className="font-mono text-muted-foreground">{id}</span>}
          </li>)}
        </ul>
      )}
      <References links={[...(entry.links ?? []), ...(entry.paperLinks ?? []), ...mathlib]} />
      {!!entry.hypotheses?.length && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold">Hypotheses</h3>
          {entry.hypotheses.map((hypothesis) => (
            <Module key={hypothesis.id} id={`${entry.id}-${hypothesis.id}`} title={`${hypothesis.id} · ${hypothesis.title}`} status={hypothesis.status}>
              {hypothesis.statement && <Prose>{hypothesis.statement}</Prose>}
              <LeanCode text={hypothesis.lean} />
              {hypothesis.proof && <Prose>{hypothesis.proof}</Prose>}
              <References links={hypothesis.links} />
            </Module>
          ))}
        </div>
      )}
      {!!entry.evidence?.length && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold">Lean declarations and proof evidence</h3>
          <ul className="space-y-5">
            {entry.evidence.map((proof, index) => <LeanEvidence key={`${proof.declaration}-${index}`} proof={proof} />)}
          </ul>
        </div>
      )}
    </Module>
  );
}

function MathlibRecord({ entry }: { entry: MathlibItem }) {
  const pr = typeof entry.pr === "string" ? entry.pr : entry.pr?.url;
  const fork = typeof entry.fork === "string" ? entry.fork : entry.fork?.url;
  const number = pr?.match(/\/pull\/(\d+)$/)?.[1];
  const citations = entry.paperLinksInPr ?? [];
  const links = [...(entry.links ?? []), ...(entry.paperLinks ?? []).filter((paper) => !citations.some(({ url }) => url === paper.url))];
  if (pr) links.unshift({ label: `Mathlib PR${number ? ` #${number}` : ""}`, url: pr });
  if (fork) links.push({ label: pr ? "Submitted source" : "Staged fork commit", url: fork });
  for (const prerequisite of entry.dependsOn ?? []) {
    links.push({ label: `Prerequisite PR #${prerequisite}`, url: `https://github.com/leanprover-community/mathlib4/pull/${prerequisite}` });
  }
  return (
    <Module id={number ? `mathlib-${number}` : entry.id} title={entry.title} status={[entry.status, entry.build].filter(Boolean).join(" · ")}>
      {entry.statement && <Prose>{entry.statement}</Prose>}
      {entry.scope && <Prose>{entry.scope}</Prose>}
      <LeanCode text={entry.lean} />
      <References links={links} />
      {!!citations.length && <div className="space-y-2"><h3 className="text-sm font-semibold">Papers cited in the PR</h3><References links={citations} /></div>}
      {!!entry.declarations?.length && <ul className="space-y-4">{entry.declarations.map((proof) => <LeanEvidence key={proof.declaration} proof={proof} />)}</ul>}
    </Module>
  );
}

export default function ClassicalCollatzPage() {
  const kinds = [...new Set(data.reductions.map((entry) => entry.kind))];
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <ResearchHeader
        current="classical"
        title="Classical Collatz conjecture"
        description="Reductions, exact hypotheses, Lean evidence, and Mathlib submissions for the positive-integer 3n + 1 problem."
        back={{ label: "Collatz research", href: researchPath }}
      />
      <div className="grid gap-8 pt-7 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="Classical research contents" className="flex flex-wrap gap-x-5 gap-y-2 text-sm lg:sticky lg:top-24 lg:grid lg:self-start">
          <a className={linkClass} href="#exact-conjecture">Exact conjecture</a>
          <a className={linkClass} href="#reductions">Reductions and hypotheses</a>
          <a className={linkClass} href="#mathlib">Mathlib submissions</a>
          <Link className={linkClass} href={`${projectPath}/reductions`}>Full research dossier</Link>
        </nav>
        <div className="min-w-0 space-y-12">
          <Section id="exact-conjecture" title="Exact conjecture">
            <div className="space-y-3 rounded-xl border border-emerald-700/25 bg-emerald-500/7 p-5">
              <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">{data.status}</p>
              <Prose>{data.statement}</Prose>
              <LeanCode text={data.lean} />
              <References links={data.links} />
            </div>
          </Section>
          <Section id="reductions" title="Reductions and hypotheses">
            <Prose>Each module names its assumptions, links the paper or source PR, and identifies the exact claim checked in Lean.</Prose>
            {kinds.map((kind) => (
              <div key={kind} className="space-y-2.5">
                <h3 className="mb-2 font-heading text-xl font-semibold">{reductionGroups[kind] ?? kind}</h3>
                {data.reductions.filter((entry) => entry.kind === kind).map((entry) => <ReductionRecord key={entry.id} entry={entry} />)}
              </div>
            ))}
          </Section>
          <Section id="mathlib" title="Mathlib submissions">
            <Prose>Mathlib closed these submissions without merging them. The Lean build results, exact declarations, and paper links remain available in the entries below.</Prose>
            <References links={[{ label: "Mathlib maintainer’s closure explanation", url: "https://github.com/leanprover-community/mathlib4/pull/47400#issuecomment-7734870849" }]} />
            <div className="space-y-2.5">
              {data.mathlib.filter((entry) => entry.track !== "fractal").map((entry) => <MathlibRecord key={entry.id} entry={entry} />)}
            </div>
          </Section>
        </div>
      </div>
    </main>
  );
}
