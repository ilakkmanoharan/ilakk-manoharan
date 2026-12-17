import type { Metadata } from "next";
import Link from "next/link";
import { ResearchVersionGraph, type VersionCatalogue } from "./version-graph";
import catalogue from "./version-graph.json";

export const metadata: Metadata = {
  title: "Research PR version graph | LemmaPilot",
  description:
    "Browse Ilakkuvaselvi Manoharan’s public research pull requests, pinned revisions, parent commits, and verification evidence.",
  authors: [{ name: "Ilakkuvaselvi Manoharan", url: "https://orcid.org/0009-0008-8073-5416" }],
};

export default function ResearchVersionsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <Link className="text-sm underline underline-offset-4" href="/projects/lemmapilot">
        LemmaPilot
      </Link>
      <header className="mb-8 mt-7 max-w-4xl">
        <h1 className="font-heading text-4xl font-semibold tracking-tight md:text-5xl">
          Research PR version graph
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Follow a research submission from its first recoverable revision through reviews,
          alternatives, and its latest recorded PR head.
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <strong className="font-medium text-foreground">Ilakkuvaselvi Manoharan</strong>
          <span>· Independent Researcher, Naperville, Illinois, USA</span>
          <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
        </p>
        <a className="mt-3 inline-block text-sm underline underline-offset-4" href="/lemmapilot/pr-versions.html">
          Original LemmaLib version index
        </a>
      </header>
      <ResearchVersionGraph catalogue={catalogue as VersionCatalogue} />
    </main>
  );
}
