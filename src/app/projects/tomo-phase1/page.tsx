import type { Metadata } from "next";
import Link from "next/link";
import PhaseOneDemo from "./phase-one-demo";

export const metadata: Metadata = {
  title: "TOMO — Phase 1 spatial intelligence validation",
  description: "Software-first shared spatial memory validation using representative construction and agriculture environments.",
};

const tasks = [
  {
    "id": "P1-01",
    "title": "Representative construction layout",
    "status": "Review",
    "acceptance": "Original deterministic 16×12 staging-area grid, equipment and inspection target; test alternate seed."
  },
  {
    "id": "P1-02",
    "title": "Representative agriculture layout",
    "status": "Review",
    "acceptance": "Original 16×12 greenhouse/crop rows with irrigation checkpoint."
  },
  {
    "id": "P1-03",
    "title": "Site-node integration and persistence",
    "status": "Review",
    "acceptance": "Real SiteNode ingest, graph, history, restart, duplicate handling; review typed relationship semantics."
  },
  {
    "id": "P1-04",
    "title": "Simulated robot inspection and replanning",
    "status": "Review",
    "acceptance": "Discrete robot reaches inspection target after simulated interruption; test blocked cell and pause."
  },
  {
    "id": "P1-05",
    "title": "Matched shared-node vs local-memory benchmark",
    "status": "Review",
    "acceptance": "Run 50 samples per mode/environment; independently validate paths; report host latency, process CPU proxy, serialized bytes."
  },
  {
    "id": "P1-06",
    "title": "Evidence report and reproducible runs",
    "status": "Review",
    "acceptance": "Save raw JSON, environment metadata, caveats and rerun commands; no battery or network claims."
  },
  {
    "id": "P1-07",
    "title": "Exact-commit CI and PostGIS parity",
    "status": "Done",
    "acceptance": "Run SQLite and PostGIS fixture contract in CI, review artifacts and parity."
  },
  {
    "id": "P1-08",
    "title": "Public dataset and physics-simulation feasibility",
    "status": "To do",
    "acceptance": "Review source/license, schema, import cost; select candidate only if relevant; no client data ingestion."
  },
  {
    "id": "P1-09",
    "title": "Phase 2 deployment and handoff roadmap",
    "status": "Review",
    "acceptance": "Describe prototype scope, site onboarding, physical sensors, robustness and optional physical robot; define exit gates."
  },
  {
    "id": "P1-10",
    "title": "Portfolio project page and status board",
    "status": "In progress",
    "acceptance": "Add a Top Projects card, task board, synthetic demo replay and measured result disclosure; verify build/deployment."
  }
];

const columns = ["To do", "In progress", "Review", "Done"];

export default function TomoPhaseOnePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
      <Link href="/projects" className="text-sm text-muted-foreground hover:underline">← All projects</Link>
      <div className="mt-6 max-w-4xl">
        <p className="text-sm font-semibold text-muted-foreground">TOMO · Software-first physical AI</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight md:text-5xl">Phase 1 — Spatial intelligence validation</h1>
        <p className="mt-4 text-lg text-muted-foreground">Validate persistent shared spatial memory on representative physical environments covering both construction and agriculture, before introducing client-specific data or a physical robot.</p>
        <p className="mt-4 text-sm font-medium">In progress · Progress snapshot: December 22, 2026</p>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[["2", "synthetic environments"], ["400", "verified CI benchmark routes"], ["83", "test cases passed on PostGIS"]].map(([n,label])=>(
          <div key={label} className="rounded-xl border bg-card p-5"><p className="font-heading text-3xl font-semibold">{n}</p><p className="mt-1 text-sm text-muted-foreground">{label}</p></div>
        ))}
      </div>
      <div className="mt-8"><PhaseOneDemo /></div>
      <section className="mt-12" aria-labelledby="roadmap">
        <h2 id="roadmap" className="font-heading text-3xl font-semibold">Sprint roadmap</h2>
        <p className="mt-2 text-sm text-muted-foreground">JIRA-style snapshot. Review indicates implemented and CI verified, pending pull request review. Done indicates acceptance checked. This is not a live feed from the private repository.</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-4">
          {columns.map(status=>(
            <div key={status} className="rounded-xl border bg-muted/35 p-3">
              <h3 className="flex justify-between px-1 py-2 font-semibold">{status}<span className="text-muted-foreground">{tasks.filter(t=>t.status===status).length}</span></h3>
              <div className="mt-2 space-y-3">
                {tasks.filter(t=>t.status===status).map(t=>(
                  <article key={t.id} className="rounded-lg border bg-card p-4"><p className="font-mono text-xs text-muted-foreground">{t.id}</p><h4 className="mt-1 font-medium">{t.title}</h4><p className="mt-2 text-sm text-muted-foreground">{t.acceptance}</p></article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12 rounded-xl border p-6">
        <h2 className="font-heading text-2xl font-semibold">Phase 1 exit criteria</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Persist and recover original fixtures in both environments, with correct historical state and duplicate handling.</li>
          <li>Verify a simulated inspection mission and route replanning against an independent oracle.</li>
          <li>SQLite and PostGIS CI passed with matching traces (200 verified routes per backend); local replay remains faster on these small cold-task fixtures.</li>
          <li>Prepare a separately scoped Phase 2 plan: dataset review, sensor integration, real-network measurement, physics simulation, optional robot and site-specific deployment.</li>
        </ul>
      </section>
    </div>
  );
}
