import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { atlas, atlasProofs, atlasReductions } from "../fractal-data";
import type { AtlasProof, AtlasReduction, MathlibReference } from "../fractal-data";
import { LeanCode, Module, Prose, References, ResearchHeader, Section, linkClass, researchPath } from "../../research-ui";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return atlas.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const entry = atlas.find((item) => item.id === id);
  if (!entry) notFound();
  return {
    title: `${entry.title} | Fractal-inspired conjectures | LemmaPilot`,
    description: `Exact rule, cycle-entry hypothesis, supporting reductions, Lean evidence, and papers for ${entry.title}.`,
    authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
  };
}

function MathlibLinks({ entries }: { entries: readonly MathlibReference[] }) {
  if (!entries.length) return null;
  return (
    <ul className="space-y-2 text-sm">
      {entries.map(({ url, number, status, scope }) => (
        <li key={url} className="border-l-2 border-emerald-700/45 pl-3">
          <a className={linkClass} href={url}>Mathlib PR #{number}</a>
          <span className="ml-2 text-xs font-medium text-muted-foreground">{status}</span>
          <p className="mt-1 leading-6 text-muted-foreground">{scope}</p>
        </li>
      ))}
    </ul>
  );
}

function ProofRecord({ id, proof }: { id: string; proof: AtlasProof }) {
  return (
    <Module id={`proof-${id}`} title={proof.declaration} status={[proof.status, proof.version].filter(Boolean).join(" · ")}>
      <Prose>{proof.scope}</Prose>
      <LeanCode text={proof.lean} />
      <div className="space-y-1 text-xs leading-5 text-muted-foreground">
        <p>Axioms · {proof.axioms.length ? proof.axioms.join(", ") : "None reported by the kernel"}</p>
        {proof.commit && <p className="break-all">Recorded revision · <code>{proof.commit}</code></p>}
      </div>
      <References links={[
        { label: proof.report === proof.source ? "Lean source and axiom report" : "Lean source", url: proof.source },
        ...(proof.report && proof.report !== proof.source ? [{ label: "Axiom report", url: proof.report }] : []),
        ...(proof.pr ? [{ label: "Evidence PR", url: proof.pr }] : []),
      ]} />
    </Module>
  );
}

function ReductionRecord({ reduction }: { reduction: AtlasReduction }) {
  return (
    <Module id={reduction.id} title={reduction.title} status={reduction.status}>
      <Prose>{reduction.scope}</Prose>
      <References links={reduction.papers} />
      {!!reduction.proofIds.length && (
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {reduction.proofIds.map((id) => <li key={id}><a className={`${linkClass} break-all`} href={`#proof-${id}`}>{atlasProofs[id]?.declaration ?? id}</a></li>)}
        </ul>
      )}
      <MathlibLinks entries={reduction.mathlib} />
    </Module>
  );
}

export default async function ConjecturePage({ params }: Props) {
  const { id } = await params;
  const entry = atlas.find((item) => item.id === id);
  if (!entry) notFound();
  const common = entry.sharedReductionIds.map((reductionId) => atlasReductions[reductionId]);
  const proofIds = [...new Set([
    ...entry.proofIds,
    ...[...entry.reductions, ...common].flatMap((reduction) => reduction.proofIds),
  ])];
  const audit = entry.computationalEvidence;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <ResearchHeader
        title={entry.title}
        description={`Atlas rule ${entry.number} · modulus ${entry.formula.modulus.toLocaleString("en-US")} · universal cycle entry open`}
        back={{ label: "Fractal-inspired conjectures", href: `${researchPath}/fractal` }}
      />
      <div className="grid gap-8 pt-7 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        <nav aria-label="Conjecture contents" className="flex flex-wrap gap-x-5 gap-y-2 text-sm lg:sticky lg:top-24 lg:grid lg:self-start">
          <a className={linkClass} href="#rule">Rule and target</a>
          <a className={linkClass} href="#reductions">Reductions</a>
          <a className={linkClass} href="#hypotheses">Hypotheses</a>
          <a className={linkClass} href="#lean">Lean evidence</a>
          <a className={linkClass} href="#papers">Papers and PRs</a>
        </nav>
        <div className="min-w-0 space-y-10 sm:space-y-12">
          <Section id="rule" title="Exact rule and target cycle">
            <div className="space-y-4 rounded-xl border border-border bg-muted/25 p-5">
              <p className="whitespace-pre-line break-words font-mono text-sm leading-7">{entry.formula.exact}</p>
              <div>
                <p className="text-sm font-semibold">Designated cycle</p>
                <p className="mt-1 whitespace-pre-line break-words text-sm leading-6">{entry.targetCycle.display}</p>
              </div>
              <LeanCode text={entry.definition.lean} />
              <References links={[
                { label: "Pinned rule source", url: entry.formula.source },
                { label: `Lean statement · ${entry.definition.declaration}`, url: entry.definition.url },
                ...(entry.formula.coefficientData ? [{ label: "Exact coefficient data", url: entry.formula.coefficientData }] : []),
              ]} />
            </div>
          </Section>
          <Section id="reductions" title="Reductions">
            <div className="space-y-5">
              <div className="space-y-2">
                <h3 className="font-heading text-xl font-semibold">Map-specific results</h3>
                {entry.reductions.length
                  ? entry.reductions.map((reduction) => <ReductionRecord key={reduction.id} reduction={reduction} />)
                  : <Prose>The catalogued work for this map uses the shared conditional reductions and the finite checks below. A separate map-specific reduction is still open.</Prose>}
              </div>
              <div className="space-y-2">
                <h3 className="font-heading text-xl font-semibold">Shared conditional reductions</h3>
                {common.map((reduction) => <ReductionRecord key={reduction.id} reduction={reduction} />)}
              </div>
            </div>
          </Section>
          <Section id="hypotheses" title="Hypotheses">
            {entry.hypotheses.map((hypothesis) => (
              <article id={hypothesis.id} key={hypothesis.id} className="scroll-mt-24 space-y-2 rounded-xl border border-border px-4 py-4 sm:px-5">
                <h3 className="font-medium">{hypothesis.title}</h3>
                <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">{hypothesis.state}</p>
                <Prose>{hypothesis.statement}</Prose>
                <References links={[{ label: "Hypothesis source", url: hypothesis.source }]} />
              </article>
            ))}
          </Section>
          <Section id="lean" title="Lean evidence and finite computation">
            <div className="space-y-2">
              {proofIds.map((proofId) => <ProofRecord key={proofId} id={proofId} proof={atlasProofs[proofId]} />)}
            </div>
            <article className="space-y-3 rounded-xl border border-border bg-muted/25 p-5">
              <h3 className="font-heading text-xl font-semibold">Bounded orbit audit</h3>
              <Prose>{audit.status}. All seeds from {audit.minSeed.toLocaleString("en-US")} through {audit.maxSeed.toLocaleString("en-US")} entered the designated cycle. The maximum entry time was {audit.maxEntryTime.toLocaleString("en-US")} steps, first attained at seed {audit.firstMaximizingSeed.toLocaleString("en-US")}.</Prose>
              <Prose>The separate competing-cycle audit checked least periods through {audit.competingPeriodCutoff.toLocaleString("en-US")}.</Prose>
              <References links={[
                { label: "Exact-integer audit data", url: audit.source },
                ...(audit.periodAuditSource ? [{ label: "Period audit reference", url: audit.periodAuditSource }] : []),
              ]} />
            </article>
          </Section>
          <Section id="papers" title="Papers and pull requests">
            <References links={[
              { label: `Left to Solve proposal #${entry.leftToSolve.number} · ${entry.leftToSolve.state}`, url: entry.leftToSolve.url },
              { label: "Pinned proposal statement", url: entry.leftToSolve.source },
              ...entry.papers,
            ]} />
            <MathlibLinks entries={entry.mathlib} />
          </Section>
        </div>
      </div>
    </main>
  );
}
