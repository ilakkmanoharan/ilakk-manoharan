import type { Metadata } from "next";
import fs from "node:fs";
import Link from "next/link";
import Image from "next/image";
import path from "node:path";
import { OpenSourceContributions } from "@/components/open-source-contributions";
import { ProjectGrid } from "@/components/project-grid";
import { ProjectProposalWriteups } from "@/components/project-proposal-writeups";
import { ViewTracker } from "@/components/view-tracker";
import { loadOpenSourceContributions } from "@/lib/open-source-contributions";
import { loadProjectsForPage } from "@/lib/projects-content";
import { parseGrantProposals } from "@/lib/parse-grant-proposals";
import { DEFAULT_APP_STORE_BY_PROJECT_SLUG } from "@/lib/project-default-links";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Professional and technical projects across AI systems, backends, and full-stack product work.",
};

function loadGrantProposalsFromDisk() {
  const file = path.join(
    process.cwd(),
    "content",
    "projects",
    "grant-proposals",
    "proposals.md",
  );
  if (!fs.existsSync(file)) return [];
  const raw = fs.readFileSync(file, "utf8");
  return parseGrantProposals(raw);
}

export default async function ProjectsPage() {
  const [rows, grantProposals, openSource] = await Promise.all([
    Promise.resolve(loadProjectsForPage()),
    Promise.resolve(loadGrantProposalsFromDisk()),
    Promise.resolve(loadOpenSourceContributions()),
  ]);

  const projects = rows.map((p) => ({
    ...p,
    appStoreUrl:
      p.appStoreUrl ?? DEFAULT_APP_STORE_BY_PROJECT_SLUG[p.slug] ?? null,
  }));

  return (
    <>
      <ViewTracker path="/projects" resourceType="page" resourceSlug="projects" />
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">
          Projects
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          A filterable view of shipped work, prototypes, and technical deep
          dives—each card links out where the work is public.
        </p>
        <section className="mt-10" aria-labelledby="top-projects">
          <h2 id="top-projects" className="font-heading text-2xl font-semibold tracking-tight">Top Projects</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <Link href="/projects/carecat" className="group block overflow-hidden rounded-xl border bg-card transition-colors hover:border-primary/50">
              <div className="relative aspect-[3/2] overflow-hidden bg-[#ead9cb]">
                <Image src="/carecat/carecat-walk-concept.jpg" alt="CareCat four-legged companion robot design concept" fill sizes="(min-width: 768px) 33vw, 90vw" className="object-cover transition-transform group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-muted-foreground">Physical AI · Prototype development</p>
                <h3 className="mt-2 font-heading text-2xl font-semibold">CareCat</h3>
                <p className="mt-2 text-sm text-muted-foreground">A walking AI companion designed to bring everyday conversation, comfort, and connection closer to older adults and their families.</p>
                <p className="mt-4 text-sm font-medium text-primary">Discover CareCat →</p>
              </div>
            </Link>
            <Link href="/projects/lemmapilot" className="flex flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary/50 md:p-6">
              <p className="text-sm font-medium text-muted-foreground">Scientific AI · Active research</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold">LemmaPilot</h3>
              <p className="mt-3 text-sm text-muted-foreground">AI-assisted mathematical research, proof search, and reusable lemmas verified with Lean. Explore the research, evidence, and papers.</p>
              <p className="mt-auto pt-6 text-sm font-medium text-primary">Explore LemmaPilot →</p>
            </Link>
            <Link href="/projects/tomo-phase1" className="flex flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary/50 md:p-6">
              <p className="text-sm font-medium text-muted-foreground">TOMO · In progress</p>
              <h3 className="mt-2 font-heading text-2xl font-semibold">Phase 1 — Spatial Intelligence Validation</h3>
              <p className="mt-3 text-sm text-muted-foreground">Shared site memory for representative construction and agriculture environments, simulated robot inspection, measured benchmarks and a sprint roadmap.</p>
              <p className="mt-auto pt-6 text-sm font-medium text-primary">Explore the demo and results →</p>
            </Link>
          </div>
        </section>
        <div className="mt-10">
          <ProjectGrid projects={projects} />
        </div>
        <OpenSourceContributions orgs={openSource} />
        <ProjectProposalWriteups proposals={grantProposals} />
      </div>
    </>
  );
}

