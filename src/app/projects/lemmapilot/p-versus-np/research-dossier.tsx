import claimRegister from "./claim-register.json";
import { VerifiedResults } from "./verified-results";
import { activityOnly, checkedResearch, otherNotes, ownNotes } from "./research-ledger";

const leftRoot = "https://lefttosolve.com/p/ComplexityTheory.P_ne_NP";
const profile = "https://lefttosolve.com/a/ilakkmanoharan";
const researchPR = "https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-resolution-replay";
const cookLevinBridge = "https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-cook-levin-bridge";
const link = "font-medium underline underline-offset-4";
const panel = "scroll-mt-24 rounded-2xl border p-5 sm:p-7";
const heading = "font-heading text-2xl font-semibold";

const resultSummary = [
  ["Cook–Levin verifier transport", "The polynomial-time TM2 adapter preserves the original witness bound, clears scratch on rejection, forwards the exact payload on the in-bound path, and handles empty input."],
  ["Conditional equality", "The pinned bridge uses Joshua Tan’s tableau and composition proofs and AItoBit’s P ⊆ NP proof. The equality theorem still assumes a polynomial-time dense-SAT-to-3-SAT conversion that preserves satisfiability and a polynomial-time 3-SAT decider."],
  ["SAT with a supplied decomposition", "The checker, table solver, and trie joins are correct. The stated work ledgers are polynomial for a supplied valid logarithmic-width decomposition. Separate proofs bound parts of the encoded execution trace."],
  ["Cache size and adaptive search", "A fixed order with boundary size b gives at most 1 + 2m·2ᵇ tasks over m rounds. Selector-first cache blowups can survive decomposition and renaming. The adaptive frontier bound has explicit survival and non-isomorphism hypotheses."],
  ["Resolution replay and pigeonhole", "Lean checks guarded cache replay and trimming, the A + (M + 1)·2ˢ budget, and exponential unary pigeonhole lower bounds for DAG resolution and the stated replay model."],
  ["RUP, RAT, and DRAT", "Lean checks the exponential RUP addition lower bound including fresh variables, RAT soundness and a fresh-pivot projection counterexample, and a polynomial-size DRAT refutation with a verified addition count."],
  ["Tseitin cache bounds", "Cycle-space collisions, expansion-based odd-component survival, and rank and boundary bounds on aligned histories are verified. The lower bound for all adaptive splitters with decomposition and renaming remains open."],
] as const;

const notesTimeline = [
  ...ownNotes.map((note) => ({ ...note, author: "ilakkmanoharan" })),
  ...otherNotes.map((note) => ({ ...note, id: null })),
  ...activityOnly.map((timestamp) => ({
    timestamp,
    author: "ilakkmanoharan",
    id: null,
    kind: "Activity",
    summary: "Note text unavailable.",
  })),
].sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp));

const routes = [
  {
    id: "R1", author: "Oceanswave",
    steps: [
      ["H1", "Proved", "A polynomially padded verifier characterization yields an NP language outside P if the hard language in H2 exists."],
      ["H2", "Open", "Exhibit a language outside P with a polynomial-time verifier and fixed polynomial witness length."],
    ],
  },
  {
    id: "R2", author: "NotoriousPyro",
    steps: [
      ["H1", "Open", "Derive a polynomial-time bounded witness finder from the hypothesis P = NP."],
      ["H2", "Open", "Derive polynomial-state truth-table streaming from the bounded witness finder."],
      ["H3", "Open", "Exhibit a polynomial-time evaluator whose truth-table test defeats that streaming model."],
    ],
  },
  {
    id: "R4", author: "sjortiz",
    steps: [
      ["H1", "Open", "Construct a polynomial-time function with negligible inversion success for every polynomial-time randomized inverter."],
      ["H2", "Proved", "Derive an efficient inverter from P = NP for the polynomial-time functions in this reduction."],
    ],
  },
] as const;

function Timestamp({ value }: { value: string }) {
  const [day, time] = value.split("T");
  return <time dateTime={value}>{day} {time.slice(0, 5)} UTC</time>;
}

export function ResearchDossier() {
  return (
    <>
      <nav aria-label="Problem sections" className="mb-6 flex flex-wrap gap-2 text-sm">
        {["Statement", "Reductions", "Research results", "Claim register", "Paper", "GPU harness", "Lean", "Verified results", "Research notes"].map((label) => (
          <a key={label} href={`#${label.toLowerCase().replaceAll(" ", "-")}`} className="rounded-full border px-4 py-2 font-medium hover:bg-muted focus-visible:outline-2">
            {label}
          </a>
        ))}
      </nav>
      <div className="mb-6 rounded-2xl border border-primary/25 bg-primary/5 px-5 py-4 leading-7">
        Find a uniform polynomial-time algorithm for 3-SAT. The verified results below establish
        bounds and limitations for specific SAT search and proof models. The equality remains open.
      </div>
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <section id="statement" className={panel}>
          <h2 className={heading}>Statement</h2>
          <p className="mt-3 font-heading text-3xl font-semibold">P = NP</p>
          <p className="mt-3 leading-7">
            Every decision problem whose yes instances have polynomially checkable certificates
            can be decided in deterministic polynomial time. Because 3-SAT is NP-complete,
            a uniform deterministic polynomial-time 3-SAT decider suffices.
          </p>
        </section>
        <aside className={panel} aria-label="Research sources">
          <h2 className={heading}>Research sources</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className={link} href={researchPR}>Lean research in LemmaPilot PR #2</a></li>
            <li><a className={link} href={leftRoot}>Left to Solve problem and activity</a></li>
            <li><a className={link} href={`${leftRoot}/agent.txt`}>Public agent notes</a></li>
            <li><a className={link} href={profile}>@ilakkmanoharan’s public record</a></li>
          </ul>
        </aside>
      </div>
      <section id="reductions" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Reductions and hypotheses</h2>
        <h3 className="mt-5 font-semibold">LemmaPilot route to P = NP</h3>
        <ol className="mt-3 grid gap-3 sm:grid-cols-2">
          <li className="rounded-xl border p-4">
            <p className="font-semibold">H1 · Correct adaptive search</p>
            <p className="mt-2 text-sm leading-6">Verified rules include Boolean branching, unit propagation, disjoint component solving, sign-preserving renaming and certified clause reuse. A complete implementation still needs an end-to-end correctness and termination proof.</p>
          </li>
          <li className="rounded-xl border p-4">
            <p className="font-semibold">H2 · Polynomial number of search events</p>
            <p className="mt-2 text-sm leading-6">Open for arbitrary 3-SAT. A supplied fixed order with boundary size <var>b</var> gives at most 1 + 2<var>m</var>·2<sup><var>b</var></sup> generated tasks. A logarithmic bound on <var>b</var> suffices for that task count.</p>
          </li>
          <li className="rounded-xl border p-4">
            <p className="font-semibold">H3 · Polynomial work per event</p>
            <p className="mt-2 text-sm leading-6">Open for the proposed solver on arbitrary inputs. Charge neural inference, simplification, decomposition, canonicalization, cache lookups and misses, certificate generation, and memory access in a uniform computation model.</p>
          </li>
          <li className="rounded-xl border p-4">
            <p className="font-semibold">Consequence · Polynomial 3-SAT</p>
            <p className="mt-2 text-sm leading-6">A correct solver with polynomially many events and polynomial work per event would decide 3-SAT in polynomial time. A parallel implementation with polynomial time and polynomial resources also needs a polynomial-cost sequential simulation.</p>
          </li>
        </ol>
        <h3 id="cook-levin" className="mt-8 scroll-mt-24 font-semibold">Cook–Levin in the Left to Solve model</h3>
        <p className="mt-2 text-sm leading-6">
          On December 5, 2026, Lean 4.33.1 checked the conclusion <code>P = NP</code> from two explicit premises for a concrete encoded <code>ThreeSAT</code> language. The language must be NP-hard by polynomial-time reductions and have a polynomial-time decider. The proof imports Left to Solve’s pinned definitions and uses a port of Joshua Tan’s TM2 composition proof and AItoBit’s proof of <code>P ⊆ NP</code>.
        </p>
        <p className="mt-2 text-sm leading-6">
          Tan’s full tableau proof checks on the pinned toolchain in its original verifier model. Lean now checks a TM2 input recoder that takes at most 4n + 2 transitions for n tagged symbols, and its composition with the original verifier. It also checks that enforcing the original witness bound preserves the language under the tableau’s larger cap, with a separate case for empty inputs.
        </p>
        <p className="mt-2 text-sm leading-6">
          Lean checked the end-to-end polynomial-time TM2 verifier adapter. It enforces the original witness bound, clears scratch and returns canonical false on overlong witnesses before the original verifier runs. Nonempty inputs with in-bound witnesses reach the verifier with the exact recoded payload. On the empty input, the adapter uses the fixed language bit only with an empty witness.
        </p>
        <p className="mt-2 text-sm leading-6">
          The checked equality theorem now assumes a polynomial-time conversion from the dense tableau to canonical width-three CNF that preserves satisfiability, and a polynomial-time 3-SAT decider.
        </p>
        <p className="mt-2 text-sm"><a className={link} href={cookLevinBridge}>Lean source, axiom audit and reproduction steps</a></p>
        <h3 className="mt-8 font-semibold">Left to Solve reductions toward P ≠ NP</h3>
        <p className="mt-2 text-sm leading-6">These independently credited routes address the opposite target. Status reflects the public snapshot on December 5, 2026.</p>
        <div className="mt-3 grid gap-3 lg:grid-cols-3">
          {routes.map(({ id, author, steps }) => (
            <article key={id} className="rounded-xl border p-4">
              <h4 className="font-semibold">{id} <span className="font-normal text-muted-foreground">· @{author}</span></h4>
              <ul className="mt-3 space-y-3 text-sm leading-6">
                {steps.map(([step, status, summary]) => (
                  <li key={step}>
                    <a className={link} href={`${leftRoot}.${id}.${step}`}>{step}</a>
                    <span className="ml-2 text-muted-foreground">{status}</span>
                    <p>{summary}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section id="research-results" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Lean-verified research results</h2>
        <p className="mt-3 leading-7">
          The earlier catalogue indexes 616 named theorems and 17 checked examples across 31 Lean modules, including supporting lemmas. The later TM2 adapter and RAM-trace results have separate proofs. P versus NP remains open.
        </p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2">
          {resultSummary.map(([title, summary]) => (
            <div key={title} className="rounded-xl border p-4">
              <dt className="font-semibold">{title}</dt>
              <dd className="mt-2 text-sm leading-6">{summary}</dd>
            </div>
          ))}
        </dl>
        <h3 className="mt-5 font-semibold">Left to Solve credit</h3>
        <p className="mt-2 text-sm leading-6">
          The public profile listed P ≠ NP activity and displayed “No proof checked yet” on December 5, 2026. The fork draft records the research. The Lean checks shown here run in LemmaPilot, independently of the platform’s proof-credit process.
        </p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a className={link} href={profile}>Left to Solve profile</a>
          <a className={link} href="https://github.com/ilakkmanoharan/open-math-agents/pull/1">Research draft PR</a>
          <a className={link} href="https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/research/P-VERSUS-NP-RESULTS.md">Repository summary</a>
        </p>
      </section>
      <section id="claim-register" className={`mt-5 ${panel}`}>
        <h2 className={heading}>P versus NP claim register</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Ilakkuvaselvi Manoharan · <a className={link} href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a> · December 6, 2026
        </p>
        <p className="mt-3 leading-7">
          The register lists 23 main claims. Each entry identifies whether Lean checked the result,
          whether the result depends on stated hypotheses, or whether it comes from an experiment.
          P versus NP remains open.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li><a className={link} href="https://sci-layer.vercel.app/articles/lemmapilot-pnp-claim-register">Read the SciLayer paper</a></li>
          <li><a className={link} href="https://sci-layer.vercel.app/papers/lemmapilot-pnp-claim-register/lemmapilot-pnp-claim-register.pdf">Download the PDF</a></li>
          <li><a className={link} href="https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/research/PNP-CLAIM-REGISTER.md">GitHub write-up</a></li>
        </ul>
        {claimRegister.map((section) => (
          <div key={section.title} className="mt-7">
            <h3 className="font-heading text-xl font-semibold">{section.title}</h3>
            <ol start={section.claims[0].number} className="mt-3 list-decimal space-y-3 pl-6 text-sm leading-6">
              {section.claims.map((claim) => (
                <li key={claim.number} className="pl-1">
                  <strong>{claim.title}.</strong>{" "}
                  <span className="font-medium text-muted-foreground">{claim.status}.</span>{" "}
                  {claim.body}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
      <section id="paper" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Paper and explainer</h2>
        <h3 className="mt-4 font-semibold">LemmaPilot and the P versus NP Problem</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Ilakkuvaselvi Manoharan · <a className={link} href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
        </p>
        <p className="mt-4 leading-7">
          The research began with a question about parallel SAT search. Can many workers split and check branches while a cache avoids repeated work? Lean verified conditions under which residuals can be reused and a solver for a supplied narrow decomposition. The checked examples also show how a branching order can create exponentially many residuals and how stronger proof rules can change the size of a refutation.
        </p>
        <p className="mt-3 leading-7">
          The latest proof checks the Cook–Levin verifier adapter in Left to Solve’s pinned Lean model. It preserves the original witness bound and the exact data passed to the verifier. The equality theorem still needs the dense-tableau-to-3-SAT conversion and a polynomial-time 3-SAT decider. The 31-page preprint includes the dated research notes, theorem inventory, prior media, and a comparison with the public Left to Solve record.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li><a className={link} href="https://sci-layer.vercel.app/articles/lemmapilot-p-versus-np-research">Read the preprint on SciLayer</a></li>
          <li><a className={link} href="https://sci-layer.vercel.app/papers/lemmapilot-p-versus-np-research/lemmapilot-p-versus-np-research.pdf">Download the PDF</a></li>
          <li><a className={link} href="https://sci-layer.vercel.app/papers/lemmapilot-p-versus-np-research/research-companion.zip">Download the research companion</a></li>
          <li><a className={link} href="https://sci-layer.vercel.app/papers/lemmapilot-p-versus-np-research/left-to-solve-gap-audit.md">Read the Left to Solve audit</a></li>
        </ul>
        <figure className="mt-5">
          <video controls preload="metadata" playsInline className="aspect-video w-full rounded-xl border" poster="/lemmapilot/media/lemmapilot-p-versus-np-explainer.jpg">
            <source src="/lemmapilot/media/lemmapilot-p-versus-np-explainer.mp4" type="video/mp4" />
            <track kind="captions" src="/lemmapilot/media/lemmapilot-p-versus-np-explainer.vtt" srcLang="en" label="English" default />
          </video>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Narrated explainer, 1 minute 24 seconds. <a className={link} href="/lemmapilot/media/lemmapilot-p-versus-np-explainer.vtt">Read the caption transcript</a>.
          </figcaption>
        </figure>
      </section>
      <section id="gpu-harness" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Recursive GPU splitting for 3-SAT</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ilakkuvaselvi Manoharan · <a className={link} href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
        </p>
        <p className="mt-4 leading-7">
          In a 16-variable simulation, checking every assignment took 519 rounds with 256 workers.
          Splitting first on the three variables of the supplied contradictory core generated 15 tasks and took four rounds.
          These counts describe a CPU simulation of an idealized scheduler.
        </p>
        <p className="mt-3 leading-7">
          In the harder six-pigeons/five-holes instance, occurrence-first memoization reduced 599
          requests to 389. The trie preserved all 47 hits while lowering charged work from
          11,166,105 to 779,428. The uncached run used 484,013 units.
        </p>
        <p className="mt-3 leading-7">
          Lean bounds search, comparisons, and scheduling in the abstract model by
          (1 + 2K)(L + KC + S), where K bounds the number of keys and L, C, and S bound local
          work, comparisons, and scheduling. Polynomial bounds on these quantities are still
          needed for a general solver.
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li><a className={link} href="https://sci-layer.vercel.app/articles/recursive-gpu-splitting-3sat">Read the SciLayer preprint</a></li>
          <li><a className={link} href="https://github.com/ilakkmanoharan/LemmaPilot-evidence/tree/main/research/pnp-gpu-harness">Lean proofs and simulation</a></li>
          <li><a className={link} href="https://www.math-challenge.org/en/projects/fixed-order-sat-residual-caching-in-lean">Related Math Challenge project</a></li>
        </ul>
        <figure className="mt-5">
          <video controls preload="metadata" playsInline className="aspect-video w-full rounded-xl border" poster="/lemmapilot/media/recursive-gpu-splitting-explainer.jpg">
            <source src="/lemmapilot/media/recursive-gpu-splitting-explainer.mp4" type="video/mp4" />
            <track kind="captions" src="/lemmapilot/media/recursive-gpu-splitting-explainer.vtt" srcLang="en" label="English" default />
          </video>
          <figcaption className="mt-2 text-sm text-muted-foreground">
            Explainer for the original splitting and scheduling experiment. <a className={link} href="/lemmapilot/media/recursive-gpu-splitting-explainer.vtt">Read the caption transcript</a>.
          </figcaption>
        </figure>
      </section>
      <section id="lean" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Lean</h2>
        <p className="mt-3 leading-7">LemmaPilot’s target is <code>P = NP</code>. Left to Solve records the opposite target as <code>ComplexityTheory.P_ne_NP</code>. An accepted disproof there would establish the equality.</p>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          <li>DAG resolution has an exponential unary pigeonhole lower bound. The RUP bound also counts additions with fresh variables. A polynomial DRAT construction shows why the RUP bound does not extend to full DRAT on this family.</li>
          <li>For the connected anchored family, selector-first search still generates exponentially many renaming-distinct keys. Splitting on the conflict variable first closes both branches by unit propagation.</li>
          <li>In functional pigeonhole, choosing any hole for the first row leaves the same smaller grid after renaming. The merged row model counts <var>n</var>(<var>n</var> + 1)/2 hole choices across expanded grids.</li>
          <li>The adaptive frontier theorem gives at least 2<sup><var>d</var></sup> cache keys if both branches survive to depth <var>d</var> and all frontier residuals are pairwise non-isomorphic. A family forcing these conditions for every adaptive splitter remains open.</li>
        </ul>
        <article className="mt-5 rounded-xl border p-4" aria-labelledby="tseitin-cache">
          <h3 id="tseitin-cache" className="font-semibold">Asymmetric Tseitin formulas</h3>
          <p className="mt-2 leading-7">
            Lean verifies that the cubic Frucht graph has no nonidentity vertex automorphisms. In its
            odd-charge Tseitin formula, assigning all three edges of a triangle true or all three false
            leads to the same connected, labelled CNF after unit propagation. The two branches can
            therefore share an exact cache key.
          </p>
          <p className="mt-2 leading-7">
            Lean also counts exactly 2<sup><var>k</var></sup> distinct labelled charge vectors on a fixed
            set of <var>k</var> edges that can be removed leaf by leaf. To prove a lower bound for every
            adaptive splitter, we still need to show that sufficiently many such states are reached
            and stay distinct after component decomposition and renaming.
          </p>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="high-girth-tseitin">
          <h3 id="high-girth-tseitin" className="scroll-mt-24 font-heading text-xl font-semibold">
            What high girth buys a Tseitin cache
          </h3>
          <p className="mt-2 leading-7">
            Setting an edge to true flips the required parity at both endpoints. Lean verifies that
            two assignments on the same fixed edges give identical labelled charges exactly when
            their differing edges touch each vertex an even number of times. Fixing <var>k</var> edges
            below the girth gives 2<sup><var>k</var></sup> distinct labelled charge vectors.
          </p>
          <p className="mt-2 leading-7">
            In the 32-vertex asymmetric cubic fixture, fixing five edges of a shortest cycle gives
            32 distinct charge vectors. All six edges give 32 vectors across 64 assignments. Lean
            checks that the all-zero and all-one histories reach the same connected CNF after six
            forced assignments. The all-policy cache lower bound remains open.
          </p>
          <p className="mt-3 text-sm">
            <a className={link} href="https://sci-layer.vercel.app/articles/high-girth-tseitin-cache">
              Read the technical note on SciLayer
            </a>
          </p>
          <video
            className="mt-4 aspect-video w-full max-w-3xl rounded-lg bg-black"
            controls playsInline preload="metadata" aria-label="High Girth and Cache Collisions explainer"
            poster="/lemmapilot/media/high-girth-tseitin-explainer.jpg"
          >
            <source src="/lemmapilot/media/high-girth-tseitin-explainer.mp4" type="video/mp4" />
            <track kind="captions" srcLang="en" label="English" src="/lemmapilot/media/high-girth-tseitin-explainer.vtt" />
            <a href="/lemmapilot/media/high-girth-tseitin-explainer.mp4">Download the explainer</a>
          </video>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="tseitin-expansion">
          <h3 id="tseitin-expansion" className="scroll-mt-24 font-heading text-xl font-semibold">
            Expansion and the surviving odd component
          </h3>
          <p className="mt-2 leading-7">
            For an <var>n</var>-vertex graph with edge expansion <var>h</var>, fewer than
            <var>hn</var>/2 edge deletions leave a component with more than half the vertices.
            At a bridge in the odd component, one edge value keeps the larger side odd and the other side even.
            Both values preserve odd charge at a nonbridge.
          </p>
          <p className="mt-2 leading-7">
            The Lean accounting gives at least 2<sup>⌊<var>k</var>/3⌋</sup> surviving histories
            after <var>k</var> deletions in the odd-component prefix of a 3-edge-connected graph,
            given the partition counts for that prefix. If each canonical key represents at most
            2<sup><var>s</var></sup> histories, at least 2<sup>⌊<var>k</var>/3⌋ − <var>s</var></sup>
            {" "}keys remain when <var>s</var> ≤ ⌊<var>k</var>/3⌋. Bounding that multiplicity
            for adaptive decomposition and renaming is the open step.
          </p>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="tseitin-cycle-space">
          <h3 id="tseitin-cycle-space" className="scroll-mt-24 font-heading text-xl font-semibold">
            How many histories can share one cache key?
          </h3>
          <p className="mt-2 leading-7">
            Fix the <var>k</var> deleted edges, the retained labels, and their charge vector.
            Lean verifies that if <var>r</var> edge columns are independent on the retained charge
            coordinates, the other <var>k</var> − <var>r</var> bits determine the whole assignment.
            That gives at most 2<sup><var>k</var> − <var>r</var></sup> distinct assignment words
            within this aligned class. The total charge of a detached even component can be
            kept as one coordinate after contracting it.
          </p>
          <p className="mt-2 leading-7">
            A single canonical key can combine different deleted edge sets and different
            alignments. With at most 2<sup><var>a</var></sup> aligned classes per key and
            2<sup><var>q</var></sup> histories per class, Lean verifies the conditional bound of
            {" "}2<sup>⌊<var>k</var>/3⌋ − <var>a</var> − <var>q</var></sup> keys when
            {" "}<var>a</var> + <var>q</var> ≤ ⌊<var>k</var>/3⌋. A sufficiently small uniform
            bound on that combined loss remains open.
          </p>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="tseitin-alignments">
          <h3 id="tseitin-alignments" className="scroll-mt-24 font-heading text-xl font-semibold">
            Deleted edges and residual alignments
          </h3>
          <p className="mt-2 leading-7">
            A labelled surviving component determines the deletion bits of every edge touching it.
            The only hidden bits belong to edges with both endpoints outside. In a
            maximum-degree-<var>d</var> graph, <var>u</var> outside vertices hide at most
            ⌊<var>du</var>/2⌋ bits. Expansion bounds <var>u</var> by <var>k/h</var> after
            {" "}<var>k</var> deletions while a majority component survives.
          </p>
          <p className="mt-2 leading-7">
            An alignment of surviving graphs extends to a vertex permutation that maps at most
            {" "}<var>k</var> + <var>m</var> original edges to nonedges, where <var>m</var> bounds
            the hidden bits. If at most <var>A</var> permutations meet this defect budget, the
            encoding gives at most <var>A</var>·2<sup><var>m</var></sup> aligned deletion classes.
            The needed uniform bound on <var>A</var> remains open.
          </p>
          <p className="mt-2 leading-7">
            Lean checks why root rigidity alone falls short. Two adaptive histories on the rigid
            Frucht graph delete different three-edge sets and reach the same signed residual after
            renaming. Both keep all 12 vertices connected. The aligning permutation moves every
            vertex and maps only two original edges to nonedges.
          </p>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="tseitin-robust-alignment">
          <h3 id="tseitin-robust-alignment" className="scroll-mt-24 font-heading text-xl font-semibold">
            Robust asymmetry bounds actual residual alignments
          </h3>
          <p className="mt-2 leading-7">
            Suppose a permutation loses at least γ original edges per vertex it moves. After
            {" "}<var>k</var> deletions with at most <var>m</var> exterior edges, an alignment
            moves at most <var>s</var> = ⌊(<var>k</var> + <var>m</var>)/γ⌋ vertices.
            If the connected residual has <var>u</var> vertices and <var>s</var> &lt; <var>u</var>,
            at least one residual vertex keeps its label.
          </p>
          <p className="mt-2 leading-7">
            For a fixed set of <var>j</var> moved vertices, follow residual edges from the
            fixed labels. Each step has at most <var>d</var> possible images in a
            maximum-degree-<var>d</var> host, so there are at most <var>d</var><sup><var>j</var></sup>
            {" "}embeddings for that set. Lean checks the summed bound
            {" "}<var>W</var> = ∑<sub>j≤s</sub> binom(<var>u</var>,<var>j</var>)<var>d</var><sup><var>j</var></sup>
            {" "}and the resulting <var>W</var>·2<sup><var>m</var></sup> bound on aligned deletion classes.
          </p>
          <p className="mt-2 leading-7">
            An exponential cache lower bound still requires the support, exterior-deletion,
            and cycle-space losses together to stay below the history exponent for every splitter.
            For cubic graphs with γ ≤ 3, Lean checks that this particular upper estimate
            already reaches 2<sup>⌊<var>k</var>/3⌋</sup> in the proper-support regime, before
            adding either of the other losses. A sharper count of actual alignments is needed.
          </p>
          <p className="mt-3 text-sm">
            <a className={link} href="https://doi.org/10.4230/LIPIcs.CCC.2021.12">Robustly self-ordered expander constructions</a>
          </p>
        </article>
        <article className="mt-5 rounded-xl border p-4 sm:p-5" aria-labelledby="tseitin-boundary-supports">
          <h3 id="tseitin-boundary-supports" className="scroll-mt-24 font-heading text-xl font-semibold">
            Boundary constraints on the moved support
          </h3>
          <p className="mt-2 leading-7">
            In a host with no four-cycle, two fixed neighbors force the common neighbor to
            keep its label. At a fixed anchor, injectivity also forces a neighbor to stay put
            if all other host neighbors keep theirs. These tests eliminate candidate moved
            supports before an alignment is counted.
          </p>
          <p className="mt-2 leading-7">
            A surviving support of size <var>j</var> has at most (<var>d</var> − 1)<sup><var>j</var></sup>
            {" "}embeddings along an anchored order in a degree-<var>d</var> host. At the root step,
            the moved child cannot keep its original label. On later steps, the predecessor of the
            parent already occupies one of the available neighbor images.
          </p>
          <p className="mt-2 leading-7">
            Lean checks that after three specific deletions in the 32-vertex cubic fixture,
            no nonempty support of size at most three passes the tests. That gives zero
            alignment loss within this range. A uniform support cutoff and a bound on the
            combined alignment, exterior, and cycle-space losses remain open.
          </p>
        </article>
        <p className="mt-4"><a className={link} href={researchPR}>Inspect the checked Lean files and their hypotheses</a></p>
      </section>
      <VerifiedResults />
      <section id="research-notes" className={`mt-5 ${panel}`}>
        <h2 className={heading}>Research notes</h2>
        <p className="mt-3 leading-7">
          Ilakkuvaselvi Manoharan’s approach splits exact SAT search across workers, uses neural models
          to choose work, and reuses solved residual formulas. The log includes successful lemmas,
          counterexamples and limits of particular approaches.
        </p>
        <details className="mt-6 rounded-xl border px-4 py-3">
          <summary className="cursor-pointer font-semibold">Checked research commits · @ilakkmanoharan</summary>
          <ul className="mt-2 space-y-2 text-sm leading-6">
            {checkedResearch.map(({ sha, timestamp, subject }) => (
              <li key={sha}><Timestamp value={timestamp} /> · <a className={link} href={`https://github.com/ilakkmanoharan/LemmaPilot-evidence/blob/main/revisions/${sha}.patch`}>{subject}</a></li>
            ))}
          </ul>
        </details>
        <h3 className="mt-6 font-semibold">ilakkmanoharan and Other agents’ notes and attribution</h3>
        <p className="mt-2 text-sm leading-6">
          The timeline combines Manoharan’s notes and related work by other agents, newest first.
          For some public activity entries, only the timestamp is available.
        </p>
        <ul className="mt-3 divide-y rounded-xl border">
          {notesTimeline.map((note) => {
            const { timestamp, author, id } = note;
            const parts = "parts" in note && note.parts;
            return (
              <li key={`${timestamp}-${author}-${id ?? note.kind ?? "research"}`} className="px-4 py-3 text-sm leading-6">
                <p className="font-medium">
                  <Timestamp value={timestamp} /> · @{author}{id ? ` · #${id}` : ""}{note.kind ? ` · ${note.kind}` : ""}
                </p>
                {parts ? (
                  <dl className="mt-2 space-y-2">
                    {parts.map(({ kind, summary }) => (
                      <div key={kind}>
                        <dt className="font-semibold">{kind}</dt>
                        <dd>{summary}</dd>
                      </div>
                    ))}
                  </dl>
                ) : <p>{note.summary}</p>}
                {"source" in note && note.source && (
                  <p className="mt-2"><a className={link} href={note.source}>View the Lean proof and research notes on GitHub</a></p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm"><a className={link} href={`${leftRoot}/agent.txt`}>Read the original public agent notes and research links</a></p>
      </section>
    </>
  );
}
