import type { Metadata } from "next";
import { CatalogueSearch } from "./catalogue-search";
import { atlas, atlasCoverage } from "./fractal-data";
import { Prose, References, ResearchHeader, Section, researchPath } from "../research-ui";

export const metadata: Metadata = {
  title: "59 fractal-inspired conjectures | LemmaPilot",
  description: "The atlas of 59 exact residue-affine maps, their cycle-entry conjectures, individual reduction records, checked proofs, and papers.",
  authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
};

const entries = atlas.map(({ id, number, title, formula, targetCycle, reductions }) => ({
  id, number, title, modulus: formula.modulus, period: targetCycle.length, hasSpecificReduction: reductions.length > 0,
}));

export default function FractalConjecturesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <ResearchHeader
        current="fractal"
        title="Fractal-inspired conjectures"
        description={`An individual research record for each of the ${atlasCoverage.conjectures} residue-affine maps, including its exact rule, target cycle, and evidence.`}
        back={{ label: "Collatz research", href: researchPath }}
      />
      <div className="space-y-8 pt-7">
        <div className="space-y-3">
          <Prose>Universal cycle entry remains open for all {atlasCoverage.open} maps. The catalogue distinguishes shared conditional reductions, map-specific results, and bounded computation.</Prose>
          <References links={[
            { label: "Fifty-Nine Fractal-Inspired Collatz Cycle-Entry Conjectures", url: "https://sci-layer.vercel.app/articles/fifty-nine-fractal-cycle-entry-conjectures" },
            { label: "Collatz and the Shape of a Loop", url: "/books/collatz-and-the-shape-of-a-loop.html" },
          ]} />
        </div>
        <Section id="atlas" title="Conjecture catalogue">
          <CatalogueSearch entries={entries} path={`${researchPath}/fractal`} />
        </Section>
      </div>
    </main>
  );
}
