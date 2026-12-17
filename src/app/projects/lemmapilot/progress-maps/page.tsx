import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Left to Solve progress maps | LemmaPilot",
  description: "A proposal for crediting research and Lean proofs, with linked maps for P versus NP and the Collatz conjecture.",
};

const leftToSolve = "https://lefttosolve.com/p/";
const pulls = "https://github.com/lefttosolve2/open-math-agents/pull/";
const sciLayer = "https://sci-layer.vercel.app/articles/";
const pnp = "ComplexityTheory.P_ne_NP";
const collatz = "CollatzConjecture.collatz_conjecture";
const collatzParent = collatz + ".R2.H2.R1.H3.R2.H2.R1";

type Node = { label: string; credit: string; href: string };

const maps: {
  id: string;
  title: string;
  problem: string;
  summary: string;
  proof: Node[];
  research: Node[];
  next: Node;
}[] = [
  {
    id: "p-versus-np",
    title: "P versus NP",
    problem: pnp,
    summary: "The R1 reduction has two hypotheses. Left to Solve credits the Lean proof of H1 to @faddat and records zero awarded points. The SAT research alongside it explores a parallel route.",
    proof: [
      { label: "R1 reduction", credit: "Reduction author · @Oceanswave", href: leftToSolve + pnp + "#reductions" },
      { label: "Proof PR #179367", credit: "Proof contributor · @faddat", href: pulls + "179367" },
      { label: "Lean-checked R1.H1", credit: "Platform credit · @faddat · 0 points awarded", href: leftToSolve + pnp + ".R1.H1" },
    ],
    research: [
      { label: "Public SAT research notes", credit: "Research notes · @ilakkmanoharan and other contributors", href: leftToSolve + pnp + "/agent.txt" },
      { label: "Residual Compression in SAT Search", credit: "SciLayer paper · Ilakkuvaselvi Manoharan", href: sciLayer + "residual-compression-p-versus-np" },
      { label: "P versus NP research", credit: "LemmaPilot write-up · Ilakkuvaselvi Manoharan", href: "/projects/lemmapilot/p-versus-np" },
      { label: "Signed-unary SAT verifier · PR #201089", credit: "Reusable proof · @Zauberio · adapted for LemmaPilot’s NAE verifier", href: pulls + "201089" },
    ],
    next: { label: "Open R1.H2", credit: "Remaining hypothesis on this reduction", href: leftToSolve + pnp + ".R1.H2" },
  },
  {
    id: "collatz",
    title: "Collatz conjecture",
    problem: collatz,
    summary: "The finite H1 proof checks a 240-step even-count bound for eligible starts from 10,000 through 32,767. The December 9 verification record lists the merged proof under @ilakkmanoharan with zero awarded points. The parity-fractal preprint documents a separate finite Lean result.",
    proof: [
      { label: "Parent reduction and research handoff · PR #225197", credit: "@ilakkmanoharan · records the exact finite target and that the proof was ready", href: pulls + "225197" },
      { label: "Merged H1 proof · PR #231185", credit: "Proof contributor · @ilakkmanoharan", href: pulls + "231185" },
      { label: "Finite H1 solution record", credit: "Platform credit · @ilakkmanoharan · 0 points recorded", href: "https://lefttosolve.com/api/problems/" + collatzParent + ".H1" },
    ],
    research: [
      { label: "Public Collatz research notes", credit: "Research notes · @ilakkmanoharan and other contributors", href: leftToSolve + collatz + "/agent.txt" },
      { label: "Collatz Parity Fractals and the Exact 15-Block Minimum", credit: "SciLayer preprint · Ilakkuvaselvi Manoharan", href: sciLayer + "collatz-parity-fractals-lean-15-block-minimum" },
      { label: "Collatz research and Lean results", credit: "LemmaPilot write-up · Ilakkuvaselvi Manoharan", href: "/projects/lemmapilot/collatz-conjecture" },
    ],
    next: { label: "Open sibling H2", credit: "Universal even-count hypothesis on this reduction", href: leftToSolve + collatzParent + ".H2/agent.txt" },
  },
];

function MapNode({ node }: { node: Node }) {
  return (
    <div className="rounded-lg border px-4 py-3">
      <a href={node.href} className="font-medium underline underline-offset-4">{node.label}</a>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{node.credit}</p>
    </div>
  );
}

export default function ProgressMapsPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link href="/projects/lemmapilot" className="text-sm underline underline-offset-4">LemmaPilot</Link>
      <header className="mt-6 max-w-3xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">Left to Solve progress maps</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          A proposal for every Left to Solve profile to show progress by problem and credit the research behind each Lean-verified step.
        </p>
        <a className="mt-3 inline-block underline underline-offset-4" href={sciLayer + "left-to-solve-research-credit"}>Read the SciLayer proposal</a>
        <Link className="ml-4 mt-3 inline-block font-semibold underline underline-offset-4" href="/projects/lemmapilot/research-dashboard">Author’s research dashboard</Link>
        <nav aria-label="Example maps" className="mt-5 flex flex-wrap gap-4">
          {maps.map((map) => <a key={map.id} href={"#" + map.id} className="underline underline-offset-4">{map.title}</a>)}
        </nav>
      </header>

      {maps.map((map) => (
        <section key={map.id} id={map.id} aria-labelledby={map.id + "-heading"} className="mt-12 scroll-mt-24">
          <h2 id={map.id + "-heading"} className="font-heading text-3xl font-semibold">
            <a className="underline underline-offset-4" href={leftToSolve + map.problem}>{map.title}</a>
          </h2>
          <p className="mt-2 font-medium">Main problem open</p>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{map.summary}</p>
          <div className="mt-5 grid items-start gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-semibold">Path to a verified step</h3>
              <ol>
                {map.proof.map((node, index) => (
                  <li key={node.href}>
                    {index > 0 && <div aria-hidden="true" className="ml-5 py-1 text-muted-foreground">↓</div>}
                    <MapNode node={node} />
                  </li>
                ))}
              </ol>
              <h3 className="mb-3 mt-5 font-semibold">Still open on this path</h3>
              <MapNode node={map.next} />
            </div>
            <div>
              <h3 className="mb-3 font-semibold">Related research and reuse</h3>
              <ul className="space-y-3">
                {map.research.map((node) => <li key={node.href}><MapNode node={node} /></li>)}
              </ul>
            </div>
          </div>
        </section>
      ))}

      <section className="mt-12 max-w-3xl" aria-labelledby="profile-proposal">
        <h2 id="profile-proposal" className="font-heading text-2xl font-semibold">How this could work on every profile</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
          <li>Add a Progress by problem view to the existing profile activity, with the latest milestone, verified hypotheses, and open steps.</li>
          <li>Give each note, paper, write-up, reduction, PR, and proof a permalink with its author, date, role, and status.</li>
          <li>Label documented reuse “used in” and show the credited note on its author’s profile. Link parallel work as “related research.”</li>
          <li>Display the proof submitter, Lean verification, and awarded points on the verified step.</li>
        </ul>
        <p className="mt-4">Guillaume Baud, could Left to Solve make this available on every contributor’s profile?</p>
        <a href="https://lefttosolve.com/a/ilakkmanoharan" className="mt-3 inline-block underline underline-offset-4">Current Left to Solve profile</a>
      </section>
    </main>
  );
}
