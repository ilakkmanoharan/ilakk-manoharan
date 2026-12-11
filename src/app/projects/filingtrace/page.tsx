import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FilingTraceDemo, ShareLab, CoverageLab } from "./demo";
import { FilingTraceAbout } from "./about-content";
import { FilingTraceUpload } from "./upload";

export const metadata: Metadata = {
  title: "FilingTrace",
  description: "Explore page-cited geographic revenue extraction from SEC 10-Ks, the latency and coverage benchmark, and the project presentation.",
};

const section = "scroll-mt-[23rem] space-y-5 sm:scroll-mt-40 lg:scroll-mt-24";
const heading = "font-heading text-2xl font-semibold tracking-tight sm:text-3xl";
const copy = "max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base";

export default function FilingTracePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 md:px-6 md:py-14">
      <header>
        <Link href="/projects" className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> Projects</Link>
        <div className="overflow-hidden rounded-2xl border border-[#25476b] bg-[#10243b] px-6 py-9 text-white sm:px-10 sm:py-12">
          <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-6xl">FilingTrace</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">Follow a geographic revenue figure from a 10-K PDF to a cited result. Explore the extraction decisions, change the page limit, and see when the system abstains.</p>
          <nav className="mt-6 flex flex-wrap gap-3 text-sm font-medium" aria-label="FilingTrace sections">
            <a className="rounded-lg bg-white px-4 py-2 text-[#10243b]" href="#upload">Run a 10-K</a>
            <a className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="#demo">Sample demo</a>
            <Link className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="/projects/filingtrace/about">About</Link>
            <a className="rounded-lg border border-slate-400 px-4 py-2 text-white" href="#presentation">Presentation</a>
          </nav>
        </div>
      </header>

      <section id="upload" className={section}>
        <h2 className={heading}>Run FilingTrace on a 10-K PDF</h2>
        <p className={copy}>Upload a PDF or select a tested 10-K to extract U.S. revenue, non-U.S. revenue, and share by fiscal period. Each supported result links to its source page.</p>
        <FilingTraceUpload />
      </section>

      <section id="demo" className={section}>
        <h2 className={heading}>Explore a filing</h2>
        <p className={copy}>Choose a filing and a page limit to compare recorded extractor runs. Open a cited page to check the result yourself.</p>
        <FilingTraceDemo />
        <div className="grid gap-4 md:grid-cols-2"><ShareLab /><CoverageLab /></div>
      </section>

      <FilingTraceAbout />
    </main>
  );
}
