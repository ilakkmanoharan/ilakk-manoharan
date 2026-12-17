"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type PullState = "open" | "merged" | "closed-unmerged" | "undetermined";
type SourceState = "public-source" | "pinned-record" | "source-unavailable";
type Disposition = "original" | "revision" | "current" | "superseded" | "rejected";
type CheckStatus = "verified" | "checks-passed" | "checks-failed" | "unrecorded";
type Relation = "git-parent" | "recorded-version-parent" | "replaced-head";

type Review = {
  state: string;
  count: number;
};

type Version = {
  id: string;
  number: number | null;
  sha: string;
  disposition: Disposition;
  observedAt: string | null;
  sourceState: SourceState;
  sourceUrl: string | null;
  parents: { sha: string; nodeId: string | null; relation: Relation }[];
  verification: { status: CheckStatus; url?: string; toolchain?: string };
  reviews: Review[];
  links: { url: string; label: string }[];
};

type PullRequest = {
  id: string;
  repository: string;
  number: number;
  venue: string;
  title: string;
  url: string;
  topic: string;
  state: PullState;
  observedAt: string | null;
  history: "commit-history" | "partial-history" | "pinned-head";
  versions: Version[];
  unassociatedReviews: Review[];
  merge: { sha: string; url: string } | null;
};

export type VersionCatalogue = {
  schemaVersion: number;
  asOf: string;
  summary: {
    pullRequests: number;
    revisions: number;
    withEarlierHistory: number;
    unavailableSources: number;
  };
  pullRequests: PullRequest[];
};

const WIDTH = 204;
const HEIGHT = 91;
const COL_GAP = 64;
const ROW_GAP = 20;
const INSET = 16;

const pullStates: Record<PullState, string> = {
  open: "Open",
  merged: "Merged",
  "closed-unmerged": "Closed without merge",
  undetermined: "State unrecorded",
};

const dispositions: Record<Disposition, string> = {
  original: "Original",
  revision: "Revision",
  current: "Latest recorded head",
  superseded: "Superseded",
  rejected: "Rejected alternative",
};

const sourceStates: Record<SourceState, string> = {
  "public-source": "Public source at this commit",
  "pinned-record": "Commit recorded by the PR",
  "source-unavailable": "Source unavailable from the public record",
};

const verificationStates: Record<CheckStatus, string> = {
  verified: "Lean verification recorded for this commit",
  "checks-passed": "Passing checks recorded for this commit",
  "checks-failed": "Failed checks recorded for this commit",
  unrecorded: "Commit-specific verification unrecorded",
};

const historyLabels: Record<PullRequest["history"], string> = {
  "commit-history": "Retained public commit history",
  "partial-history": "Partial public version history",
  "pinned-head": "Pinned head snapshot",
};

const relationLabels: Record<Relation, string> = {
  "git-parent": "Git parent",
  "recorded-version-parent": "Recorded parent version",
  "replaced-head": "Earlier PR head replaced by a push",
};

function dateLabel(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.valueOf())
    ? null
    : new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
}

function versionLabel(version: Version) {
  return version.number === null ? "Pinned snapshot" : "v" + version.number;
}

function matchingPullRequest(pr: PullRequest, query: string) {
  const keywords = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const text = [pr.title, pr.venue, pr.repository, pr.topic, String(pr.number), "#" + pr.number]
    .join(" ")
    .toLowerCase();
  return keywords.every((term) => text.includes(term));
}

type Position = { version: Version; x: number; y: number };

function makeLayout(versions: Version[]) {
  const byId = new Map(versions.map((version) => [version.id, version]));
  const columns = new Map<string, number>();
  const visiting = new Set<string>();
  function column(id: string): number {
    const previous = columns.get(id);
    if (previous !== undefined) return previous;
    if (visiting.has(id)) return 0;
    visiting.add(id);
    const entry = byId.get(id);
    let depth = 0;
    for (const item of entry?.parents ?? []) {
      if (item.nodeId && byId.has(item.nodeId) && !visiting.has(item.nodeId)) {
        depth = Math.max(depth, column(item.nodeId) + 1);
      }
    }
    visiting.delete(id);
    columns.set(id, depth);
    return depth;
  }
  const rows = new Map<number, number>();
  const positions = versions.map((version) => {
    const depth = column(version.id);
    const row = rows.get(depth) ?? 0;
    rows.set(depth, row + 1);
    return { version, x: INSET + depth * (WIDTH + COL_GAP), y: INSET + row * (HEIGHT + ROW_GAP) };
  });
  return {
    positions,
    width: Math.max(WIDTH + INSET * 2, ...positions.map((p) => p.x + WIDTH + INSET)),
    height: Math.max(HEIGHT + INSET * 2, ...positions.map((p) => p.y + HEIGHT + INSET)),
  };
}

function Edges({ positions, width, height }: {
  positions: Position[];
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2, 16384 / Math.max(width, height));
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const context = canvas.getContext("2d");
    if (!context) return;
    context.scale(ratio, ratio);
    const byId = new Map(positions.map((position) => [position.version.id, position]));
    for (const child of positions) {
      for (const relation of child.version.parents) {
        if (!relation.nodeId) continue;
        const parent = byId.get(relation.nodeId);
        if (!parent || parent.x >= child.x) continue;
        const startX = parent.x + WIDTH;
        const startY = parent.y + HEIGHT / 2;
        const endX = child.x;
        const endY = child.y + HEIGHT / 2;
        const curve = Math.min(44, (endX - startX) / 2);
        context.strokeStyle = relation.relation === "replaced-head" ? "#a46324" : "#718099";
        context.lineWidth = 1.5;
        context.setLineDash(relation.relation === "git-parent" ? [] : [5, 4]);
        context.beginPath();
        context.moveTo(startX, startY);
        context.bezierCurveTo(startX + curve, startY, endX - curve, endY, endX - 3, endY);
        context.stroke();
        context.setLineDash([]);
        context.beginPath();
        context.moveTo(endX - 9, endY - 4);
        context.lineTo(endX - 3, endY);
        context.lineTo(endX - 9, endY + 4);
        context.stroke();
      }
    }
  }, [positions, width, height]);
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{ width, height }}
    />
  );
}

function VersionDetail({ version, versions, select }: {
  version: Version;
  versions: Version[];
  select: (id: string) => void;
}) {
  const byId = new Map(versions.map((v) => [v.id, v]));
  const date = dateLabel(version.observedAt);

  return (
    <section aria-label="Selected version evidence" className="border-t px-4 py-5 sm:px-6" aria-live="polite">
      <div className="flex flex-wrap items-baseline gap-x-3">
        <h3 className="font-heading text-lg font-semibold">{versionLabel(version)} evidence</h3>
        <code className="break-all text-xs text-muted-foreground">{version.sha}</code>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {sourceStates[version.sourceState]}{date ? " · " + date : ""}
      </p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold">Parents and earlier heads</h4>
          {version.parents.length ? (
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {version.parents.map((parent) => {
                const related = parent.nodeId ? byId.get(parent.nodeId) : undefined;
                return (
                  <li key={parent.sha + parent.relation}>
                    {related ? (
                      <button type="button" className="text-foreground underline underline-offset-4" onClick={() => select(related.id)}>
                        {versionLabel(related)}
                      </button>
                    ) : (
                      <code>{parent.sha.slice(0, 10)}</code>
                    )}
                    <span> · {relationLabels[parent.relation]}</span>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground">Parent evidence unavailable for this snapshot.</p>
          )}
        </div>
        <div>
          <h4 className="text-sm font-semibold">Verification and reviews</h4>
          <p className="mt-2 text-sm text-muted-foreground">{verificationStates[version.verification.status]}</p>
          {version.verification.toolchain && <p className="mt-1 text-sm text-muted-foreground">{version.verification.toolchain}</p>}
          {version.reviews.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
              {version.reviews.map((review) => <li key={review.state}>{review.state} · {review.count}</li>)}
            </ul>
          )}
        </div>
      </div>
      {(version.sourceUrl || version.verification.url || version.links.length > 0) && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {version.sourceUrl && <a className="font-medium underline underline-offset-4" href={version.sourceUrl}>Open pinned Git commit</a>}
          {version.verification.url && <a className="underline underline-offset-4" href={version.verification.url}>Verification evidence</a>}
          {version.links.map((link) => <a key={link.url} className="underline underline-offset-4" href={link.url}>{link.label}</a>)}
        </div>
      )}
    </section>
  );
}

function SelectedPullRequest({ pr }: { pr: PullRequest }) {
  const layout = useMemo(() => makeLayout(pr.versions), [pr.versions]);
  const current = pr.versions.find((version) => version.disposition === "current") ?? pr.versions.at(-1);
  const [versionId, setVersion] = useState<string | undefined>(() => current?.id);
  const version = pr.versions.find((item) => item.id === versionId) ?? current;

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      <header className="px-4 py-5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          <a className="font-medium text-foreground underline underline-offset-4" href={pr.url}>{pr.repository} #{pr.number}</a>
          <span>{pullStates[pr.state]}</span>
          <span>{historyLabels[pr.history]}</span>
        </div>
        <h2 className="mt-2 font-heading text-2xl font-semibold leading-snug">{pr.title}</h2>
        {pr.merge && (
          <a className="mt-2 inline-block text-sm underline underline-offset-4" href={pr.merge.url}>
            Upstream merge · <code>{pr.merge.sha.slice(0, 10)}</code>
          </a>
        )}
      </header>
      <div className="border-y bg-muted/35">
        <div className="overflow-auto" tabIndex={0} aria-label="Scrollable version graph">
          <div className="relative" style={{ width: layout.width, minHeight: layout.height }}>
            <Edges {...layout} />
            {layout.positions.map((position) => (
              <button
                key={position.version.id}
                type="button"
                aria-pressed={position.version.id === version?.id}
                onClick={() => setVersion(position.version.id)}
                className="absolute rounded-lg border border-border bg-background p-3 text-left text-sm shadow-sm transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:border-primary aria-pressed:ring-2 aria-pressed:ring-primary/25"
                style={{ left: position.x, top: position.y, width: WIDTH, height: HEIGHT }}
              >
                <span className="flex items-center justify-between gap-2">
                  <strong className="font-medium">{versionLabel(position.version)}</strong>
                  <code className="text-xs text-muted-foreground">{position.version.sha.slice(0, 8)}</code>
                </span>
                <span className="mt-1 block leading-snug text-muted-foreground">{dispositions[position.version.disposition]}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="px-4 pb-3 text-xs text-muted-foreground sm:px-6">
          Solid edges link Git parents. Dashed edges link other recorded version history.
        </p>
      </div>
      {version && <VersionDetail version={version} versions={pr.versions} select={setVersion} />}
      {pr.unassociatedReviews.length > 0 && (
        <div className="border-t px-4 py-4 text-sm text-muted-foreground sm:px-6">
          Reviews without a recorded revision · {pr.unassociatedReviews.map((review) => review.state + " " + review.count).join(" · ")}
        </div>
      )}
    </article>
  );
}

export function ResearchVersionGraph({ catalogue }: { catalogue: VersionCatalogue }) {
  const { pullRequests, summary } = catalogue;
  const initial = pullRequests.find((pr) => pr.topic === "Collatz" && pr.versions.length > 2)
    ?? pullRequests.find((pr) => pr.versions.length > 2)
    ?? pullRequests[0];
  const [selectedId, setSelected] = useState<string | undefined>(() => initial?.id);
  const [query, setQuery] = useState("");
  const [state, setState] = useState<PullState | "all">("all");
  const matches = useMemo(
    () => pullRequests.filter((pr) => (state === "all" || pr.state === state) && matchingPullRequest(pr, query)),
    [pullRequests, query, state],
  );
  const current = matches.find((pr) => pr.id === selectedId) ?? matches[0];

  return (
    <>
      <dl className="mb-7 grid grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border border-border bg-card sm:grid-cols-4 sm:divide-y-0">
        {[
          ["Public PRs", summary.pullRequests],
          ["Pinned revisions", summary.revisions],
          ["PRs with earlier revisions", summary.withEarlierHistory],
          ["Revisions without a public source link", summary.unavailableSources],
        ].map(([label, value], index) => (
          <div key={label} className={"p-4" + (index === 2 ? " !border-l-0 sm:!border-l" : "")}>
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-1 font-heading text-2xl font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-5 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(0,2.2fr)]">
        <aside className="min-w-0 rounded-xl border border-border bg-card p-4" aria-label="Find a pull request">
          <label htmlFor="research-pr-search" className="text-sm font-semibold">Find a pull request</label>
          <input
            id="research-pr-search"
            type="search"
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Problem, PR number, or repository"
          />
          <label htmlFor="research-pr-state" className="mt-3 block text-sm font-semibold">PR state</label>
          <select
            id="research-pr-state"
            value={state}
            onChange={(event) => setState(event.target.value as PullState | "all")}
            className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-sm"
          >
            <option value="all">All states</option>
            {Object.entries(pullStates).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">{matches.length} matching pull requests</p>
          <ul className="mt-2 max-h-[22rem] space-y-1 overflow-y-auto pr-1 lg:max-h-[33rem]">
            {matches.map((pr) => (
              <li key={pr.id}>
                <button
                  type="button"
                  aria-pressed={pr.id === current?.id}
                  className="block w-full rounded-md border border-transparent px-2.5 py-2 text-left hover:bg-muted/60 aria-pressed:border-primary/35 aria-pressed:bg-primary/5"
                  onClick={() => setSelected(pr.id)}
                >
                  <span className="block text-xs text-muted-foreground">{pr.venue} #{pr.number}</span>
                  <span className="mt-0.5 block text-sm font-medium leading-snug">{pr.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </aside>
        {current ? <SelectedPullRequest key={current.id} pr={current} /> : (
          <p className="rounded-xl border border-border p-6 text-muted-foreground">No pull requests match your filters.</p>
        )}
      </div>
      <p className="mt-5 max-w-4xl text-sm leading-relaxed text-muted-foreground">
        Public evidence snapshot · {dateLabel(catalogue.asOf) ?? catalogue.asOf}. Revision numbers come
        from recorded snapshots or the observed public commit sequence. Review states shown for a
        revision have an explicit commit association. Private reviews and materials stay in the private archive.
      </p>
    </>
  );
}
