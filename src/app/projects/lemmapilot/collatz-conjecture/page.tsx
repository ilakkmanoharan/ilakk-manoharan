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
