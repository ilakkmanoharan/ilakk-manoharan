import type { Metadata } from "next";
import { AboutNavigation } from "../navigation";
import { SlideViewer } from "./viewer";

export const metadata: Metadata = {
  title: "FilingTrace Technical Interview Slides",
  description: "A 30-slide walkthrough of FilingTrace, the benchmarks, the demo filings, and the proposed enterprise architecture.",
};

export default function FilingTraceSlidesPage() {
  return (
    <>
      <AboutNavigation current="Technical Slides" />
      <section className="space-y-5" aria-labelledby="technical-slides">
        <h2 id="technical-slides" className="font-heading text-3xl font-semibold tracking-tight">Technical interview slides</h2>
        <SlideViewer />
      </section>
    </>
  );
}
