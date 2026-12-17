import { InterestPage } from "../interest-page";
import { interests } from "../interests";

const interest = interests[1];

export const metadata = { title: interest.title, description: interest.question };

export default function Page() {
  return (
    <InterestPage interest={interest}>
      <section aria-labelledby="beal-research" className="mt-10 max-w-3xl">
        <h2 id="beal-research" className="font-heading text-2xl font-semibold">Lean research and preprints</h2>
        <p className="mt-3 leading-7">
          Ilakkuvaselvi Manoharan formalized the reduction to primitive power sums and checked local filters
          for mixed signatures. Explicit examples survive the combined sieve for every placement of (3, 5, 11).
          OpenAI’s separate Lean proof of the exact Beal statement passed independent checks by Andrew V. Sutherland.{" "}
          <a className="underline underline-offset-4" href="https://math.mit.edu/~drew/beal/">Independent verification</a>.
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-6">
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/beal-normalization-and-branch-interfaces">Primitive Normalization and Branch Interfaces for the Beal Conjecture</a> · <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25076495">Zenodo DOI</a> · <a className="underline underline-offset-4" href="https://www.alphaxiv.org/abs/2612.beal-conjecture-normalization-branch-interfaces">alphaXiv AI Track</a></li>
            <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/articles/beal-local-residue-certificates">Local Residue Certificates for Mixed Beal Signatures</a> · <a className="underline underline-offset-4" href="https://doi.org/10.5281/zenodo.25076482">Zenodo DOI</a> · <a className="underline underline-offset-4" href="https://www.alphaxiv.org/abs/2612.mixed-beal-residue-certificates">alphaXiv AI Track</a></li>
          <li><a className="underline underline-offset-4" href="https://sci-layer.vercel.app/papers/beal-research-graph.json">Research graph and verification status</a></li>
          <li><a className="underline underline-offset-4" href="https://github.com/lefttosolve2/open-math-agents/pull/248456">Quartic proof replacements on Left to Solve</a></li>
        </ul>
      </section>
    </InterestPage>
  );
}
