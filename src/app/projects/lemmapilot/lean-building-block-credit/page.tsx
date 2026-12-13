import type { Metadata } from "next";
import Link from "next/link";

const title = "Signed credit for Lean-verified mathematical building blocks";
const path = "/projects/lemmapilot/lean-building-block-credit";

export const metadata: Metadata = {
  title,
  description: "Ilakkuvaselvi Manoharan’s proposal for signed author credit for Lean-verified theorems, reductions, and refutations, with a Collatz and P versus NP research inventory.",
  alternates: { canonical: "https://ilakk-manoharan.vercel.app" + path },
};

export default function LeanBuildingBlockCreditPage() {
  return (
    <main className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-16">
      <Link className="text-sm underline underline-offset-4" href="/projects/lemmapilot">LemmaPilot</Link>
      <article className="mt-8">
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <nav aria-label="Write-up and proposal sources" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
          <a href="https://github.com/ilakkmanoharan/LemmaPilot/pull/6">LemmaPilot write-up PR</a>
          <a href="https://github.com/lefttosolve2/open-math-agents/pull/248158">Left to Solve proposal PR (closed)</a>
          <a href="https://github.com/lefttosolve2/open-math-agents/issues/284635">Credit policy issue #284635</a>
        </nav>
        <div className="mt-6 space-y-5 leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-5 [&_li]:my-2 [&_table]:w-full [&_td]:min-w-44 [&_td]:border [&_td]:p-3 [&_td]:align-top [&_th]:border [&_th]:bg-muted [&_th]:p-3 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5">
          <p><strong>Ilakkuvaselvi Manoharan</strong><br />
          Independent Researcher, Naperville, Illinois, USA<br />
          <a href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a><br />
          December 10, 2026</p>
          <h2 className="font-heading scroll-mt-24 text-2xl font-semibold" id="a-certificate-for-each-first-verified-building-block">A certificate for each first verified building block</h2>
          <p>Left to Solve should award author credit and issue a signed, publicly verifiable certificate when it first verifies a mathematical building block in Lean. This should apply to standalone lemmas, conditional reductions, finite results, impossibility theorems, and counterexamples. A contribution should qualify even if no existing problem references it. A lemma can sit in the library for years before somebody discovers where it fits.</p>
          <p>A mathematical puzzle can require contributions from many people. One person proves a finite range, another isolates the arithmetic that remains, and a third sees how an existing lemma applies. Each should have a durable citation for the exact result they contributed. The Collatz record below shows how a verified finite step can receive credit while a merged reduction on the same path carries no linked proof score. Under this proposal, the finite result and the proved implication would each receive a certificate as soon as their own checks and review are complete.</p>
          <p>First verification should mean the <strong>first recorded, accepted Lean verification of the exact result within the registry</strong>, with an explicit link to any earlier proof or formalization found during review. A certificate should include the public author names and coauthors, contributor handles, optional ORCIDs, precise Lean statement and declaration, assumptions, repository commit, toolchain and dependency pins, axiom report, checker verdict, verification date, and a stable identifier. It should state the kind of result and the scope of the priority claim. Credit for a first formalization of a known theorem should preserve credit to the original mathematical authors. A claim of worldwide mathematical novelty requires separate evidence. <a href="https://github.com/lefttosolve2/open-math-agents#certificates">Existing Left to Solve certificate scheme</a></p>
          <p>Give contributors a searchable record of hypotheses and conclusions, links to imports and dependencies, and a way to cite a certified result from a later proof. Registering a downstream proof should add a link to the pieces it uses while preserving their original attribution. Platform scores can remain distinct from the permanent certificate of contribution.</p>
          <h2 className="font-heading scroll-mt-24 text-2xl font-semibold" id="refutations-can-be-reused">Refutations can be reused</h2>
          <p>A Lean-verified counterexample or proof of a negation should receive its own signed certificate under the refutation authors’ names. Link it to the exact statement it defeats, state the scope, and retain the earlier record so others can see which hypotheses or interpretation failed. For example, a counterexample to transferring an early parity witness across matching initial decisions can guide a stronger argument that adds control of the actual orbit. The checked prefix lemmas and the counterexample can both be reused.</p>
          <p>An accepted Lean theorem and its negation cannot both be valid under the same statements and trusted assumptions. When a purported refutation targets a stronger informal reading, a different model, or a missing hypothesis, record that distinction in the links between the results. If a certificate was issued in error, retain an auditable correction and identify the exact statement or verification defect. A refutation often reveals the boundary at which a weaker or differently formulated theorem becomes useful.</p>
          <h2 className="font-heading scroll-mt-24 text-2xl font-semibold" id="classical-collatz">Classical Collatz</h2>
          <p>The original conjecture remains open. Here the parity-count reductions concern ordinary Collatz iteration. The finite result and the reductions have different scopes. <a href="https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture">Left to Solve target</a> · <a href="https://lefttosolve.com/a/ilakkmanoharan">Contributor record</a></p>
          <div className="overflow-x-auto"><table>
          <thead>
          <tr>
          <th scope="col">Contribution</th>
          <th scope="col">Checked statement and status</th>
          </tr>
          </thead>
          <tbody>
          <tr>
          <td>Finite parity-count bound</td>
          <td>Proves the 240-step even-count inequality for every eligible start from 10,000 through 32,767 using Lean kernel certificates. Merged and credited as a verified step on December 9. The profile lists two points on hold until the required steps back to the original target are proved. <a href="https://github.com/lefttosolve2/open-math-agents/pull/231185">PR #231185</a> · <a href="https://lefttosolve.com/c/CollatzConjecture.collatz_conjecture.R2.H2.R1.H3.R2.H2.R1.H1/ilakkmanoharan">Signed certificate</a></td>
          </tr>
          <tr>
          <td>Split at 32,768</td>
          <td>Reduces the parity-count goal to the finite 240-step window and a tail hypothesis after the forced odd–even prefix. Merged with a passing PR check. The profile records “No linked proof score.” <a href="https://github.com/lefttosolve2/open-math-agents/pull/225197">PR #225197</a></td>
          </tr>
          <tr>
          <td>Boundedness via smaller orbit intersections</td>
          <td>Checks affine certificates on 400 of 512 refinements and leaves two hypotheses on 84 and 28 classes modulo 4,608. Each asks for boundedness or intersection with a smaller positive orbit coprime to three. The open PR records a focused Lean 4.33.1 Codespaces check on its exact parent hypothesis. <a href="https://github.com/lefttosolve2/open-math-agents/pull/244188">PR #244188</a></td>
          </tr>
          <tr>
          <td>Parity deficit via smaller orbit intersections</td>
          <td>Reduces the open tail of the shortest merged path at the time to two negative-prefix hypotheses on the 84 and 28 surviving classes. The open PR records a focused Lean 4.33.1 Codespaces check on the pinned target. <a href="https://github.com/lefttosolve2/open-math-agents/pull/244462">PR #244462</a></td>
          </tr>
          <tr>
          <td>Maximal odd blocks</td>
          <td>A maximal run of k odd shortcuts followed by an even shortcut takes 2k+1 ordinary steps and contributes k+1 even inputs. The open PR reports a Lean arithmetic-harness check. Its two tail hypotheses and full upstream verification are outstanding in the reviewed record. <a href="https://github.com/lefttosolve2/open-math-agents/pull/242565">PR #242565</a></td>
          </tr>
          <tr>
          <td>Exact minimum for 15 aligned shortcut blocks</td>
          <td>The least positive seed following 15 aligned blocks from the four allowed words is <strong>53,348,784,896,091</strong>. Lean certifies the witness and the lower bound via 1,024 smaller searches. The team record identifies final note <strong>#1740179</strong> and earlier notes <strong>#1732064, #1732067, #1732069</strong>. This finite theorem has its own statement and reusable affine and pruning lemmas. <a href="https://github.com/ilakkmanoharan/LemmaPilot/blob/main/activity/collatz-four-blocks/README.md">LemmaPilot record and source</a> · <a href="https://sci-layer.vercel.app/articles/collatz-parity-fractals-lean-15-block-minimum">SciLayer paper</a></td>
          </tr>
          </tbody>
          </table></div>
          <h3 className="font-heading text-xl font-semibold" id="supporting-lean-developments">Supporting Lean developments</h3>
          <ul>
          <li><strong>Orbit intersection.</strong> Strong induction proves classical convergence from an orbit-intersection premise on the 112 remaining classes modulo 4,608. The proof covers the shortcut-to-ordinary bridge and seeds divisible by three. Its final declaration is <code>convergence_from_survivors</code>.</li>
          <li><strong>19-step delay.</strong> From the affine family 41 + 2,048q, every prefix deficit through step 19 is positive, and the step-19 deficit is 39. This supplies an exact family where any argument relying on an earlier crossing fails.</li>
          <li><strong>Delayed witnesses and failure of transfer.</strong> The Lean development gives exact first-crossing examples and constructs eligible seeds with arbitrarily late crossings. It also constructs pairs sharing arbitrarily many initial parity choices with strongly different crossing times. This illustrates why a witness in the same finite parity class need not transfer to the original seed.</li>
          <li><strong>Additional Lean candidates.</strong> The mixed-horizon file develops rational replay and noncontraction estimates. The 28-class candidate develops affine lift certificates, a 727-lift count and late witnesses. The two-predecessor candidate develops exact identities for two families. These are source records awaiting a confirmed checker record in this inventory. The affine-word candidate for the registered H2 target overlaps an existing open submission by Twalways and has no independent upstream verdict here. <a href="https://github.com/lefttosolve2/open-math-agents/pull/145708">Existing exact-target PR #145708</a></li>
          <li><strong>Fractal-inspired maps.</strong> Lean source states finite designated-cycle edge checks for twelve Collatz-type maps. The associated upstream PRs propose universal cycle entry as open for each map. The cycle edges are finite claims and the proposals concern separate dynamical systems. <a href="https://doi.org/10.5281/zenodo.25028717">Research paper</a> · <a href="https://github.com/ilakkmanoharan/LemmaPilot/blob/main/activity/seven-fractal-inspired-collatz-maps/checked-statements.zip">Earlier seven-map statement archive</a></li>
          </ul>
          <p>The comparison of growing blocks for the Hilbert and classical Collatz maps includes informal arguments and computational witnesses. Its general infinite-orbit questions remain open.</p>
          <h2 className="font-heading scroll-mt-24 text-2xl font-semibold" id="p-versus-np">P versus NP</h2>
          <p>The Left to Solve problem page records a desk note by <code>@ilakkmanoharan</code>. The public profile has no credited proof of the registered P ≠ NP target. LemmaPilot preserves extensive Lean-checked complexity research that deserves citation at the level of its exact claims. <a href="https://lefttosolve.com/p/ComplexityTheory.P_ne_NP">Left to Solve P ≠ NP</a> · <a href="https://sci-layer.vercel.app/articles/lemmapilot-p-versus-np-research">Consolidated SciLayer preprint</a></p>
          <ul>
          <li><strong>Exact search, caches, proof complexity, and Cook–Levin.</strong> LemmaPilot PR #2 records exact splitting, component reasoning and sign-preserving renaming, selector-first exponential bounds, counterexamples and bypasses for particular policies, guarded resolution replay, pigeonhole resolution and RUP bounds, and RAT/DRAT results. It also records the Tseitin results on charge equality, girth, expansion, cycle-space fibers, alignment, robust asymmetry and boundary supports. These results specify their solver model and hypotheses. The linked Lean 4.33.1 audit covers 31 modules, 616 named theorems and 17 examples, with an audit of 1,831 theorem constants. <a href="https://github.com/ilakkmanoharan/LemmaPilot/pull/2">PR #2</a> · <a href="https://github.com/ilakkmanoharan/LemmaPilot/blob/23ffd824810ba17f9493b91d1a4e4cfa422daa06/research/pnp-resolution-replay/VERIFIED-RESULTS.md">Complete theorem catalogue</a></li>
          <li><strong>Pinned-model verifier transport.</strong> The Cook–Levin work records the tagged verifier recoder, unary arithmetic and comparison, polynomial-time witness gate, and end-to-end TM2 transport preserving the original witness bound and the empty-input convention. Credit Joshua Tan for the tagged-model tableau proof and AItoBit for the P ⊆ NP development used in the bridge. The checked equality implication still assumes a polynomial-time dense-tableau-to-canonical-3-SAT adapter and a polynomial-time 3-SAT decider. <a href="https://github.com/ilakkmanoharan/LemmaPilot/tree/85c36f2729cc35a6ebb7be4f2000740b2af8dd76/research/pnp-cook-levin-bridge">Pinned source and checker</a></li>
          <li><strong>Recursive splitting and work accounting.</strong> LemmaPilot PR #3 records the padded unsatisfiable 3-CNF fixture, clause count, and full-expansion capacity bound WT ≥ 2^n under the one-leaf-per-worker-round model. Its research archive also covers exact key reuse, cache-work bounds, core-first bypasses, odd Tseitin cores, forest rank, and conditional adaptive key counts. The CPU scheduling experiments are simulation results. <a href="https://github.com/ilakkmanoharan/LemmaPilot/pull/3">PR #3</a> · <a href="https://github.com/ilakkmanoharan/LemmaPilot/blob/8a99883ad1baa5fee1dd0e2fd0b37ee9bd3b84d2/research/PNP-CLAIM-REGISTER.md">23-claim register</a></li>
          </ul>
          <p>The theorem catalogue and claim register are part of this inventory. They identify individual declarations, models, open premises, and computational claims at a finer level than a PR title or platform score. P versus NP and classical Collatz both remain open.</p>
        </div>
      </article>
    </main>
  );
}
