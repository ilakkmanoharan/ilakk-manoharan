import type { Metadata } from "next";
import Link from "next/link";
import { linkClass, ResearchHeader, researchPath } from "./research-ui";

export const metadata: Metadata = {
  title: "Collatz research and conjectures | LemmaPilot",
  description: "Classical Collatz reductions and 59 fractal-inspired conjectures, with hypotheses, Lean proofs, papers, and Mathlib submissions.",
  authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
};

const tracks = [
  {
    href: `${researchPath}/classical`,
    title: "Classical Collatz conjecture",
    description: "Follow each reduction to its precise hypotheses, checked Lean declarations, related papers, and upstream Mathlib submissions.",
  },
  {
    href: `${researchPath}/fractal`,
    title: "Fractal-inspired conjectures",
    description: "Open any of the 59 individual rules to see its target cycle, exact conjecture, supporting reductions, finite Lean evidence, and papers.",
  },
];

export default function CollatzResearchPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
      <ResearchHeader
        title="Collatz research and conjectures"
        description="Two research tracks connecting each mathematical claim to the evidence that supports it."
      />
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {tracks.map(({ href, title, description }) => (
          <section key={href} className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-muted/20 p-5 sm:p-7">
            <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
            <p className="max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
            <Link className={`${linkClass} mt-auto pt-2 text-sm`} href={href}>Open {title.toLowerCase()} record →</Link>
          </section>
        ))}
      </div>
    </main>
  );
}
