import type { Metadata } from "next";
import Link from "next/link";

const paper = "https://sci-layer.vercel.app/articles/collatz-parity-fractals-lean-15-block-minimum";
const pdf = "https://sci-layer.vercel.app/papers/collatz-parity-fractals-lean-15-block-minimum/collatz-parity-fractals.pdf";
const archive = "https://github.com/ilakkmanoharan/LemmaPilot/tree/main/activity/collatz-four-blocks";
const source = "https://github.com/ilakkmanoharan/LemmaPilot/blob/main/activity/collatz-four-blocks";

export const metadata: Metadata = {
  title: "Collatz conjecture | LemmaPilot",
  description: "From the Collatz parity fractal to a Lean-verified exact minimum for 15 aligned blocks.",
};

export default function CollatzConjecturePage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link href="/projects/lemmapilot#top-interests" className="text-sm underline underline-offset-4">
        LemmaPilot · Top interests
      </Link>
      <div className="mt-8 max-w-3xl space-y-8 leading-7">
        <header>
          <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-6xl">Collatz conjecture</h1>
          <p className="mt-4 text-xl">From Collatz Parity Fractals to a Lean-Verified 15-Block Minimum</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Ilakkuvaselvi Manoharan · Independent Researcher, Naperville, Illinois, USA ·{" "}
            <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
          </p>
          <nav aria-label="Paper and verification files" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href={paper}>SciLayer article</a>
            <a className="underline underline-offset-4" href={pdf}>Paper (PDF)</a>
            <a className="underline underline-offset-4" href={archive}>LemmaPilot verification files</a>
          </nav>
        </header>
        <section id="backward-fractal" aria-labelledby="backward-heading">
          <h2 id="backward-heading" className="font-heading text-3xl font-semibold">The backward Collatz fractal</h2>
          <p className="mt-3">Can the geometry of a repeating tree explain why every Collatz orbit eventually drops below where it started? The inverse tree gives that question a precise form. Start at 1, double each vertex, and add its odd predecessor (m−1)/3 when m is 4 modulo 6. Omit the return edge from 4 to 1 to display first-arrival paths. Radius shows reverse depth, and angles fit the branches on the page.</p>
          <a className="mt-4 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html">Open the interactive tree and orbit simulation</a>
          <iframe title="Interactive backward Collatz tree and exact forward orbit simulation" src="/lemmapilot/collatz-geometry.html" loading="lazy" className="mt-3 h-[780px] w-full rounded-xl border" />
          <h3 className="mt-6 text-xl font-semibold">Where repetition breaks</h3>
          <p className="mt-3">Along a doubling ray, the odd-predecessor rule repeats according to the residue modulo 3. But each inverse division by 3 consumes a digit of that residue information. Two doublings followed by one odd inverse step give B(m) = (4m−1)/3, legal exactly when m is 1 modulo 3. The starts 1 + 2·3<sup>r</sup> and 1 + 2·3<sup>r+1</sup> agree modulo 2·3<sup>r</sup> and follow that same inverse word r times. The next repetition is legal only for the second start. The paper extends this obstruction to any fixed modulus.</p>
          <h3 className="mt-6 text-xl font-semibold">What a geometric proof would need</h3>
          <p className="mt-3">Complete coverage of the backward tree is equivalent to every n &gt; 1 eventually visiting a smaller positive integer. Strong induction then takes that smaller value to 1. A fixed inspection horizon cannot suffice. Starting from 2<sup>r</sup>−1 gives at least 2r standard steps without a strict descent. A geometric proof needs a mechanism that forces descent after a number of steps that can grow with the input. The multiplier three governs the arithmetic, and a link to physical dimensions would require a model that derives the rule from spatial geometry.</p>
          <h3 className="mt-6 text-xl font-semibold">Experiment above 2<sup>73</sup></h3>
          <p className="mt-3">All 4,096 consecutive starts from 9,444,732,965,739,290,427,393 through 9,444,732,965,739,290,431,488 reached 1 under exact integer iteration. The longest run took 872 standard steps. The latest first descent occurred at step 171. The explorer includes presets for these runs and shows what the orbit does before it descends. The interval sits beyond the reported range of the newer path-record search and Bařina’s published bound.</p>
          <h3 className="mt-6 text-xl font-semibold">Variable-length residue certificates</h3>
          <p className="mt-3">Every shortcut parity prefix fixes the affine update on a class modulo 2<sup>k</sup>. If the smallest member greater than 1 descends, every larger member of that class descends at the same step. The simulation now builds that certificate for any entered start and displays how many classes the sieve has yet to resolve. All 4,096 frontier starts received certificates using 1 to 105 parity bits, with no extra bits needed beyond their first descending parity prefix.</p>
          <p className="mt-3">At depth 24, 286,581 of 16,777,216 classes still survive. The all-odd branch survives at every depth but its least representative grows without bound. Lean verifies that a bounded surviving chain would instead produce one positive integer greater than 1 that never descends. Ruling out every bounded surviving chain would close the argument.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#residue-descent">Inspect a residue certificate</a>
          <h3 className="mt-6 text-xl font-semibold">Why a fixed jump window fails</h3>
          <p className="mt-3">Lean verifies that for every m ≥ 1, the start 2<sup>2m</sup>−1 is the same least representative of a surviving class at every depth from 2m through 3m. The sieve can therefore stay at one representative for arbitrarily many refinements even after that representative is fully visible. Exact simulation tested 256 examples. Proving every infinite surviving branch eventually leaves every fixed representative remains open.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#surviving-plateaus">Explore surviving plateaus</a>
          <h3 className="mt-6 text-xl font-semibold">An exit bound from the odd-step count</h3>
          <p className="mt-3">For a least representative n and a prefix of k shortcut steps containing a odd steps, Lean verifies that (3n+1)<sup>a</sup> &lt; 2<sup>k</sup>n<sup>a</sup> forces descent by step k. Every class at depth k or deeper with least representative n then fails the survival test. The exact test succeeded on all 4,096 frontier starts, all 256 plateau starts, and all 9,999 starts from 2 through 10,000. Proving that the inequality eventually holds for every n remains open.</p>
          <a className="mt-3 inline-block underline underline-offset-4" href="/lemmapilot/collatz-geometry.html#odd-step-budget">Compare the exit bound with actual descent</a>
          <h3 className="mt-6 text-xl font-semibold">Lean verification</h3>
          <p className="mt-3">Lean 4.33.1 checked the inverse-branch formula, tree membership equivalence, equivalence of universal descent and coverage, and the local residue identities. It also kernel-checked that the first tested start reaches 1 at step 567, with no axioms in that certificate. The other endpoints and the scan statistics come from the exact-integer program. The conjecture remains open.</p>
          <nav aria-label="Backward Collatz paper and code" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/backward-collatz-fractal-descent">SciLayer preprint</a>
            <a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/backward-collatz-fractal-descent/backward-collatz.pdf">Paper (PDF)</a>
            <a className="underline underline-offset-4" href="https://github.com/ilakkmanoharan/SciLayer/tree/main/content/articles/backward-collatz-fractal-descent">Lean proof and scan files</a>
            <a className="underline underline-offset-4" href="https://collatz.talonsystems.no/">Path-record search</a>
          </nav>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">The fractal idea</h2>
          <p className="mt-3">The Collatz conjecture asks whether every positive integer eventually reaches 1. The shortcut map divides an even input by 2 and sends an odd input n to (3n+1)/2. Each finite sequence of k odd and even choices selects one residue class modulo 2<sup>k</sup>. Each additional choice splits that class in two, forming a Cantor-like tree.</p>
          <p className="mt-3">A branch represents a positive integer only if its least nonnegative representatives eventually stabilize at that integer. The paper follows attempts to force residue jumps using odd-step density and repeated-block divisibility, then studies a finite family using congruences at both ends of an orbit segment.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">The four-block search</h2>
          <p className="mt-3">The allowed five-step blocks are <code>11110</code>, <code>11101</code>, <code>11011</code>, and <code>10111</code>, with 1 denoting an odd step. Each block advances x to (81x+C)/32. The four values of C select distinct input residues modulo 32 and terminal residues modulo 81. After m blocks, the terminal residues and the starting representatives have the same ordering within their canonical ranges.</p>
          <p className="mt-3">A search lifts one residue class at a time. Its starting representative can only increase, so a branch can be pruned as soon as its representative reaches the cutoff. Splitting after five blocks gives 1,024 independent subtrees, checked in 64 Lean modules.</p>
        </section>
        <section>
          <h2 className="font-heading text-2xl font-semibold">Exactly what Lean verified</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>The four affine updates for actual shortcut iterates, the offset bounds, and the terminal-residue ordering and canonical-range lemmas.</li>
            <li>The residue-lifting rule and soundness of the pruned search, every subtree certificate, and their combined lower bound for all starts that follow the family for 15 blocks.</li>
            <li>The witness at <strong>53,348,784,896,091</strong>. Together with the lower bound, it proves this is the exact least starting value whose first 15 aligned blocks belong to the family.</li>
          </ul>
          <p className="mt-3">The exact theorem’s Lean 4.33.1 axiom audit lists <code>propext</code>, <code>Classical.choice</code>, and <code>Quot.sound</code>. Whether any positive start can remain in the family forever remains open, as does the Collatz conjecture.</p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            <li><a className="underline underline-offset-4" href={source + "/CollatzFourBlocksCertificates.lean"}>Exact theorem</a></li>
            <li><a className="underline underline-offset-4" href={source + "/CollatzFourBlocks.lean"}>Search soundness and arithmetic</a></li>
            <li><a className="underline underline-offset-4" href={source + "/collatz_check_certificates.sh"}>Reproduction script</a></li>
            <li><a className="underline underline-offset-4" href="https://lefttosolve.com/p/CollatzConjecture.collatz_conjecture/agent.txt">Left to Solve · note #1740179</a></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
