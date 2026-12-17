import type { Metadata } from "next";
import Link from "next/link";
import archive from "./dossier-data.json";
import { PullRequestIndex } from "./pull-request-index";

type Reference = { label: string; url: string };

type Evidence = {
  declaration?: string;
  title?: string;
  statement?: string;
  lean?: string;
  status?: string;
  source?: string;
  axioms?: string;
  report?: string;
  toolchain?: string;
  pr?: string;
  links?: Reference[];
};

type Route = {
  id: string;
  title: string;
  statement?: string;
  lean?: string;
  status?: string;
  credit?: string;
  proof?: string;
  links?: Reference[];
  hypotheses?: Route[];
  evidence?: Evidence[];
};

type LeanFile = {
  id: string;
  title: string;
  origin: string;
  url: string;
  report?: string;
  toolchain?: string;
};

type Paper = { id: string; title: string; summary?: string; links: Reference[] };
type AtlasRule = {
  number: number;
  name: string;
  modulus: number;
  cycle: string;
  period: number;
  checked: number;
  cutoff: number;
  coefficients?: string;
  links: Reference[];
};

const data = archive as {
  date: string;
  root: Route;
  registered: Route[];
  descendants: Route[];
  reductions: Route[];
  pullRequests: Parameters<typeof PullRequestIndex>[0]["entries"];
  leanFiles: LeanFile[];
  declarationAudit: Evidence[];
  atlas: AtlasRule[];
  papers: Paper[];
  coverage: string[];
};

const project = "/projects/lemmapilot/collatz-conjecture";
const assets = "/lemmapilot/collatz-research-dossier";
const consolidatedPublicationLinks: Reference[] = [{"label": "Version 2 on SciLayer", "url": "https://sci-layer.vercel.app/articles/collatz-research-record"}, {"label": "Zenodo version 1 DOI", "url": "https://doi.org/10.5281/zenodo.25143332"}, {"label": "CCC version 1 record", "url": "https://ccchallenge.org/#Manoharan2026v"}, {"label": "Version 1 on alphaXiv", "url": "https://www.alphaxiv.org/abs/2612.collatz-research-record"}];
const allPrs = data.pullRequests.length;
const leftToSolvePrs = data.pullRequests.filter((entry) => entry.venue === "Left to Solve").length;

export const metadata: Metadata = {
  title: "Collatz reductions and proof record | LemmaPilot",
  description: "The Collatz target, registered reductions, open hypotheses, and Ilakkuvaselvi Manoharan’s proof and publication record.",
  authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
};

const textLink = "font-medium underline decoration-emerald-600/55 underline-offset-4 hover:decoration-emerald-500";
const lightCard = "rounded-2xl border border-border bg-background";
const anchor = "scroll-mt-28";

function References({ links }: { links?: Reference[] }) {
  if (!links?.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {links.map(({ label, url }) => (
        <li key={`${label}-${url}`}><a className={textLink} href={url}>{label}</a></li>
      ))}
    </ul>
  );
}

function LeanStatement({ text }: { text: string }) {
  return (
    <pre className="overflow-x-auto rounded-xl border border-border bg-muted/45 px-4 py-3 font-mono text-[0.85rem] leading-6" tabIndex={0} aria-label="Formal Lean statement">
      <code>{text}</code>
    </pre>
  );
}

function EvidenceItem({ record }: { record: Evidence }) {
  const links = [...(record.links ?? [])];
  if (record.source) links.push({ label: "Pinned Lean source", url: record.source });
  if (record.report) links.push({ label: "Axiom report", url: record.report });
  if (record.pr) links.push({ label: "Research PR", url: record.pr });
  return (
    <li className="space-y-2 border-l-2 border-emerald-700/45 pl-4">
      <p className="break-words text-sm font-semibold">{record.declaration ?? record.title}</p>
      {record.status && <p className="text-xs font-medium text-muted-foreground">{record.status}{record.toolchain && ` · ${record.toolchain}`}</p>}
      {record.statement && <p className="text-sm leading-6">{record.statement}</p>}
      {record.lean && <LeanStatement text={record.lean} />}
      {record.axioms && <p className="break-words font-mono text-xs leading-5 text-muted-foreground">{record.axioms}</p>}
      <References links={links} />
    </li>
  );
}

function RouteContent({ route }: { route: Route }) {
  return (
    <div className="space-y-4">
      {route.credit && <p className="text-sm text-muted-foreground">Credit · {route.credit}</p>}
      {route.statement && <p className="whitespace-pre-line text-sm leading-6 sm:text-base sm:leading-7">{route.statement}</p>}
      {route.lean && <LeanStatement text={route.lean} />}
      {route.proof && (
        <div className="rounded-xl bg-emerald-500/7 px-4 py-3 dark:bg-emerald-500/10">
          <p className="text-sm font-semibold">Proof argument</p>
          <p className="mt-1 whitespace-pre-line text-sm leading-6">{route.proof}</p>
        </div>
      )}
      <References links={route.links} />
      {!!route.evidence?.length && (
        <div className="space-y-3">
          <p className="text-sm font-semibold">Declarations and evidence</p>
          <ul className="grid gap-4">
            {route.evidence.map((record, i) => <EvidenceItem key={`${record.declaration ?? record.title}-${i}`} record={record} />)}
          </ul>
        </div>
      )}
    </div>
  );
}

function Reduction({ route }: { route: Route }) {
  return (
    <details className={`${lightCard} ${anchor} group`} id={route.id}>
      <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr] items-start gap-3 rounded-2xl px-4 py-4 text-left transition-colors hover:bg-muted/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:gap-5 sm:px-6 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="mt-1 text-lg font-semibold text-emerald-700 transition-transform group-open:rotate-90 dark:text-emerald-300">›</span>
        <span>
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground">{route.id}</span>
            <span className="font-heading text-xl font-semibold">{route.title}</span>
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {route.status}{route.hypotheses?.length ? ` · ${route.hypotheses.length} hypotheses or steps` : ""}
          </span>
        </span>
      </summary>
      <div className="space-y-5 border-t border-border px-4 py-5 sm:px-6 sm:py-6">
        <RouteContent route={route} />
        {route.hypotheses?.map((hypothesis) => (
          <details className={`${anchor} rounded-xl border border-border bg-muted/25`} key={hypothesis.id} id={`${route.id}-${hypothesis.id}`}>
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">
              <span className="mr-2 font-mono text-xs font-medium text-muted-foreground">{hypothesis.id}</span>
              {hypothesis.title}
              {hypothesis.status && <span className="ml-2 text-xs font-medium text-muted-foreground">{hypothesis.status}</span>}
            </summary>
            <div className="border-t border-border px-4 py-4"><RouteContent route={hypothesis} /></div>
          </details>
        ))}
      </div>
    </details>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${anchor} space-y-5`}>
      <h2 id={`${id}-heading`} className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function AtlasItem({ rule }: { rule: AtlasRule }) {
  return (
    <details id={`map-${rule.number}`} className={`${anchor} ${lightCard}`}>
      <summary className="cursor-pointer px-4 py-3 font-medium">
        {rule.number}. {rule.name} <span className="ml-2 text-xs text-muted-foreground">Universal entry open</span>
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-4 text-sm leading-6">
        <p><strong>Hypothesis.</strong> Every positive start eventually enters the cycle {rule.cycle}.</p>
        <p><strong>Rule.</strong> Put n = {rule.modulus.toLocaleString("en-US")}q + r and apply aᵣq + bᵣ on branch r.</p>
        {rule.coefficients && <pre className="overflow-x-auto rounded-lg bg-muted/45 p-3 text-xs leading-5" tabIndex={0}><code>{rule.coefficients}</code></pre>}
        <p><strong>Evidence.</strong> The designated cycle has least period {rule.period}. The finite orbit audit covers positive starts through {rule.checked.toLocaleString("en-US")}. The individual entry records competing-cycle exclusions through period {rule.cutoff.toLocaleString("en-US")} and the scope of the formal certificate.</p>
        <References links={rule.links} />
      </div>
    </details>
  );
}

export default function CollatzReductionsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <Link href={project} className={`${textLink} text-sm`}>← Collatz project</Link>
      <header className="mt-7 border-b border-border pb-8 md:pb-10">
        <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300">Classical Collatz · Open conjecture</p>
        <h1 className="mt-3 max-w-4xl font-heading text-4xl font-semibold tracking-tight sm:text-6xl">Reductions and proof record</h1>
        <p className="mt-4 max-w-3xl text-balance text-base leading-7 text-muted-foreground sm:text-lg">Follow each route from its exact hypothesis to its Lean declaration, pull request, and paper.</p>
        <p className="mt-4 max-w-3xl text-sm leading-6">
          <strong>Ilakkuvaselvi Manoharan</strong> · Independent Researcher, Naperville, Illinois, USA ·{" "}
          <a className={textLink} href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
        </p>
        <nav aria-label="Modular research tracks" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link className={textLink} href={`${project}/research/classical`}>Classical reductions, hypotheses, and proofs</Link>
          <Link className={textLink} href={`${project}/research/fractal`}>Individual fractal conjectures</Link>
        </nav>
        <nav aria-label="Read the consolidated paper" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <a href={`${assets}/paper.html`} className="rounded-lg bg-emerald-800 px-4 py-2.5 font-semibold text-white shadow-sm transition-colors hover:bg-emerald-900 dark:bg-emerald-300 dark:text-emerald-950 dark:hover:bg-emerald-200">Read the consolidated paper</a>
          <a className={textLink} href={`${assets}/collatz-research-dossier.pdf`}>PDF</a>
          <a className={textLink} href={`${assets}/collatz-research-sources.zip`}>Source archive</a>
          {consolidatedPublicationLinks.map(({ label, url }) => <a className={textLink} key={url} href={url}>{label}</a>)}
          <a className={textLink} href="https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture">Left to Solve statement</a>
        </nav>
      </header>

      <div className="grid gap-10 pt-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Proof record contents" className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3 lg:grid-cols-1">
            <a className={textLink} href="#exact-target">Exact target</a>
            <a className={textLink} href="#analytic-collatz-reductions">Analytic reductions</a>
            <a className={textLink} href="#collatz-orbit-meetings-and-cycle-residues">Orbit meetings and cycles</a>
            <a className={textLink} href="#registered">Registered reductions</a>
            <a className={textLink} href="#lemmapilot">LemmaPilot reductions</a>
            <a className={textLink} href="#atlas">59-map atlas</a>
            <a className={textLink} href="#pull-requests">Pull requests</a>
            <a className={textLink} href="#lean-files">Lean files</a>
            <a className={textLink} href="#papers">Papers</a>
          </nav>
        </aside>

        <div className="min-w-0 space-y-14">
          <Section id="exact-target" title="What remains to be proved">
            <div className="space-y-4 rounded-2xl border border-emerald-700/25 bg-emerald-500/7 p-5 sm:p-6 dark:bg-emerald-500/10">
              <p className="font-semibold">Exact Left to Solve target</p>
              <RouteContent route={data.root} />
            </div>
          </Section>
          <Section id="shifted-parity-witness-counts" title="Follow-up on the shifted parity witness">
            <p className="max-w-3xl leading-relaxed text-muted-foreground">
              December 13, 2026 · Ilakkuvaselvi Manoharan. For residue 27 modulo 4096, Lean 4.33.1 checks an exponential bound on the cofactor classes still without a witness by ordinary time 19 + 54k. The accompanying note proves the exact exponential rate at shortcut boundaries.
              The pointwise witness remains open.
            </p>
            <References links={[{"label": "Left to Solve #288015", "url": "https://github.com/lefttosolve2/open-math-agents/pull/288015"}, {"label": "LemmaPilot #25", "url": "https://github.com/ilakkmanoharan/LemmaPilot/pull/25"}, {"label": "Pinned source and axiom reports", "url": "https://github.com/lefttosolve2/open-math-agents/tree/b7983166c314fff20b22af2a330c5ac7be3a6d98/research/collatz-frontier-prefix-bounds"}, {"label": "SciLayer preprint", "url": "https://sci-layer.vercel.app/articles/collatz-parity-witness-counts"}, {"label": "Zenodo archive", "url": "https://doi.org/10.5281/zenodo.25166722"}]} />
          </Section>
          <Section id="analytic-collatz-reductions" title="Analytic Collatz reductions">
            <p className="max-w-3xl leading-relaxed text-muted-foreground">
              December 13, 2026 · Ilakkuvaselvi Manoharan, Independent Researcher, Naperville, Illinois, USA. Lean 4.33.1 checked the supporting results in GitHub Codespaces. The universal Collatz conjecture remains open.
            </p>
            {/* analytic-collatz-release-links */}
            <References links={[{"label": "SciLayer preprint", "url": "https://sci-layer.vercel.app/articles/analytic-collatz-reductions"}, {"label": "Collatz Conjecture Challenge record", "url": "https://ccchallenge.org/#Manoharan2026aa"}, {"label": "Zenodo archive", "url": "https://doi.org/10.5281/zenodo.25169667"}]} />
            <div className="space-y-2">
              <h3 className="font-heading text-lg font-semibold">Seed-dependent harmonic bound</h3>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">The paper bounds the logarithmic correction by a shifted reciprocal sum. The formal reduction connects a sound finite descent certificate to the absence of injective positive orbits and then to cycle entry under cycle exclusion.</p>
              <References links={[{"label": "Left to Solve #289164", "url": "https://github.com/lefttosolve2/open-math-agents/pull/289164"}, {"label": "LemmaPilot #27", "url": "https://github.com/ilakkmanoharan/LemmaPilot/pull/27"}, {"label": "Pinned Lean source and axiom report", "url": "https://github.com/ilakkmanoharan/open-math-agents/tree/2610231e9efa04e1b909b3efe8c5d828427df394/research/collatz-harmonic-descent"}]} />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-lg font-semibold">Odd-count descent and a finite stopping deadline</h3>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">A seed at least 500 descends if at most 756k of its first 1200k shortcut steps have odd inputs. With the dyadic size bound, the same count gives an ordinary stopping deadline of 2400k + 258.</p>
              <References links={[{"label": "Left to Solve #289230", "url": "https://github.com/lefttosolve2/open-math-agents/pull/289230"}, {"label": "LemmaPilot #28", "url": "https://github.com/ilakkmanoharan/LemmaPilot/pull/28"}, {"label": "Pinned Lean source and axiom report", "url": "https://github.com/ilakkmanoharan/open-math-agents/tree/7c0a1aeb430f197a16e53803c454eecb03b96148/research/collatz-odd-window"}]} />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-lg font-semibold">Survivor exhaustion and Dirichlet energy</h3>
              <p className="max-w-3xl leading-relaxed text-muted-foreground">Finite survivor exhaustion characterizes Collatz convergence. The paper derives the finite log-frequency mean and the equivalent small-energy criterion at exponent 2σ for σ &gt; 1/2.</p>
              <References links={[{"label": "Left to Solve #289150", "url": "https://github.com/lefttosolve2/open-math-agents/pull/289150"}, {"label": "LemmaPilot #26", "url": "https://github.com/ilakkmanoharan/LemmaPilot/pull/26"}, {"label": "Pinned Lean source and axiom report", "url": "https://github.com/ilakkmanoharan/open-math-agents/tree/c0229fcdbe9d8360077fe521359a8c162ce264df/research/collatz-survivor-dirichlet-energy"}]} />
            </div>
          </Section>
          <Section id="collatz-orbit-meetings-and-cycle-residues" title="Orbit meetings and cycle residues">
            <p className="max-w-3xl leading-relaxed text-muted-foreground">Lean checks two new implications. The first uses finite weighted orbit meetings and positive predecessor density at 1 to reach a registered logarithmic-density step. The second excludes multiples of 3 from positive periodic orbits, removing 19 of 57 refinements modulo 768 from the registered cycle corridor. The pair estimate and both remaining cycle cases are open.</p>
            <References links={[
              {label: "Left to Solve batch #304872", url: "https://github.com/lefttosolve2/open-math-agents/pull/304872"},
              {label: "LemmaPilot research PR #64", url: "https://github.com/ilakkmanoharan/LemmaPilot/pull/64"},
              {label: "LemmaLib evidence PR #12", url: "https://github.com/ilakkmanoharan/lemmalib/pull/12"},
              {label: "Pinned axiom report", url: "https://github.com/ilakkmanoharan/lemmalib/blob/68aa0c216d81bc53cf3cb70c2f29622de0b94db3/research/collatz-coalescence/AXIOMS.txt"},
            ]} />
          </Section>
          <Section id="registered" title="Registered reductions">
            <p className="text-sm leading-6 text-muted-foreground">Each reduction gives an alternative route to the same conjecture. All hypotheses within the chosen reduction must hold.</p>
            {data.registered.map((route) => <Reduction key={route.id} route={route} />)}
            <h3 className="font-heading text-2xl font-semibold">Registered follow-up steps</h3>
            {data.descendants.map((route) => <Reduction key={route.id} route={route} />)}
          </Section>
          <Section id="lemmapilot" title="LemmaPilot reductions">
            {data.reductions.map((route) => <Reduction key={route.id} route={route} />)}
          </Section>
          <Section id="atlas" title="59 residue-affine cycle-entry hypotheses">
            <p className="text-sm leading-6 text-muted-foreground">Each map has its own rule, designated cycle, and Left to Solve proposal.</p>
            <p><a href={`${assets}/atlas-catalogue.json`} className={`${textLink} text-sm`}>Download every exact coefficient and cycle</a></p>
            <div className="space-y-2">
              {data.atlas.map((rule) => <AtlasItem key={rule.number} rule={rule} />)}
            </div>
          </Section>
          <Section id="pull-requests" title="Pull requests">
            <p className="text-sm text-muted-foreground">{leftToSolvePrs} Left to Solve records · {allPrs - leftToSolvePrs} companion or related records · Snapshot {data.date}</p>
            <PullRequestIndex entries={data.pullRequests} />
          </Section>
          <Section id="lean-files" title="Lean source and axiom reports">
            <p className="text-sm leading-6 text-muted-foreground">A source entry identifies its revision. Axiom reports and verifier outcomes apply only to the declarations they name.</p>
            <p><a className={`${textLink} text-sm`} href={`${assets}/collatz-research-sources.zip`}>Download the complete source archive</a></p>
            <details id="declaration-audit" className={`${anchor} rounded-2xl border border-border`}>
              <summary className="cursor-pointer px-4 py-3 font-semibold">{data.declarationAudit.length} declarations with recorded dependencies</summary>
              <ul className="space-y-4 border-t border-border px-4 py-4">
                {data.declarationAudit.map((record, i) => <EvidenceItem key={`${record.declaration}-${i}`} record={record} />)}
              </ul>
            </details>
            <ul className="divide-y divide-border rounded-2xl border border-border">
              {data.leanFiles.map((file) => (
                <li key={file.id} className="grid min-w-0 gap-1 px-4 py-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
                  <div className="min-w-0">
                    <a className={`${textLink} break-all`} href={file.url}>{file.title}</a>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{file.origin}{file.toolchain ? ` · ${file.toolchain}` : ""}</p>
                  </div>
                  {file.report && <a className={`${textLink} self-start text-xs`} href={file.report}>Axiom report</a>}
                </li>
              ))}
            </ul>
          </Section>
          <Section id="papers" title="Paper and publication record">
            <ul className="divide-y divide-border rounded-2xl border border-border">
              <li id="consolidated-paper-publications" className="space-y-2 px-5 py-4">
                <h3 className="font-heading text-lg font-semibold">The Collatz Research Record: Reductions, Formal Proofs, and Residue-Affine Dynamics</h3>
                <p className="text-sm leading-6 text-muted-foreground">The 162-page second edition adds the odd-count deadline, harmonic certificate, and survivor-energy characterization to the consolidated reductions, Lean evidence, and 59-map atlas. Universal Collatz convergence remains open.</p>
                <References links={consolidatedPublicationLinks} />
              </li>
              {data.papers.map((paper) => (
                <li key={paper.id} className="space-y-2 px-5 py-4">
                  <h3 className="font-heading text-lg font-semibold">{paper.title}</h3>
                  {paper.summary && <p className="text-sm leading-6 text-muted-foreground">{paper.summary}</p>}
                  <References links={paper.links} />
                </li>
              ))}
            </ul>
          </Section>
          <section className="space-y-3 border-t border-border pt-6 text-sm leading-6 text-muted-foreground" aria-label="Scope of the record">
            {data.coverage.map((note) => <p key={note}>{note}</p>)}
          </section>
        </div>
      </div>
    </main>
  );
}
