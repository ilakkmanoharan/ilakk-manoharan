"use client";

import { useState } from "react";

type Entry = {
  id: string;
  number: number;
  title: string;
  url: string;
  venue: string;
  group: string;
  state?: string;
  scope?: string;
  evidence?: string;
  companion?: string;
};

export function PullRequestIndex({ entries }: { entries: Entry[] }) {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("");
  const groupNames = [...new Set(entries.map((entry) => entry.group))];
  const term = search.trim().toLowerCase().replace(/^#/, "");
  const filtered = entries.filter((entry) => {
    const content = [entry.number, entry.title, entry.group, entry.venue, entry.state, entry.scope].join(" ").toLowerCase();
    return (!group || entry.group === group) && (!term || content.includes(term));
  });
  const link = "font-medium underline decoration-emerald-600/55 underline-offset-4 hover:decoration-emerald-500";

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,14rem)]">
        <label className="space-y-1 text-sm font-medium">
          <span className="block">Find a pull request</span>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Title, number, or topic" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
        </label>
        <label className="space-y-1 text-sm font-medium">
          <span className="block">Research area</span>
          <select value={group} onChange={(event) => setGroup(event.target.value)} className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm">
            <option value="">All areas</option>
            {groupNames.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="text-xs text-muted-foreground">{filtered.length} of {entries.length} pull requests shown</p>
      {filtered.length ? (
        <ul className="divide-y divide-border rounded-2xl border border-border">
          {filtered.map((entry) => (
            <li key={entry.id} id={entry.id} className="scroll-mt-28 space-y-2 px-4 py-3">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <a className={link} href={entry.url}>{entry.title}</a>
                <span className="text-xs font-medium text-muted-foreground">{entry.venue} #{entry.number}{entry.state ? ` · ${entry.state}` : ""}</span>
              </div>
              {entry.scope && <p className="text-sm leading-6 text-muted-foreground">{entry.scope}</p>}
              {(entry.evidence || entry.companion) && (
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
                  {entry.evidence && <a className={link} href={entry.evidence}>Pinned evidence</a>}
                  {entry.companion && <a className={link} href={entry.companion}>Companion PR</a>}
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : <p className="py-2 text-sm">No pull requests match this search.</p>}
    </div>
  );
}
