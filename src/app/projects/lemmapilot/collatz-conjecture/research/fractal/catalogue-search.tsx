"use client";

import Link from "next/link";
import { useState } from "react";

type Listing = {
  id: string;
  number: number;
  title: string;
  modulus: number;
  period: number;
  hasSpecificReduction: boolean;
};

const searchable = (value: string) => value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function CatalogueSearch({ entries, path }: { entries: readonly Listing[]; path: string }) {
  const [query, setQuery] = useState("");
  const [specificOnly, setSpecificOnly] = useState(false);
  const terms = searchable(query.trim()).split(/\s+/).filter(Boolean);
  const matches = entries.filter((entry) => {
    if (specificOnly && !entry.hasSpecificReduction) return false;
    const text = searchable(`${entry.number} ${entry.title} ${entry.id}`);
    return terms.every((term) => text.includes(term));
  });
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <label className="w-full max-w-md space-y-2 text-sm font-medium">
          <span className="block">Find a conjecture</span>
          <input
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-emerald-600"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or atlas number"
          />
        </label>
        <label className="flex items-center gap-2 py-2.5 text-sm">
          <input className="size-4 accent-emerald-700" type="checkbox" checked={specificOnly} onChange={(event) => setSpecificOnly(event.target.checked)} />
          With a map-specific reduction
        </label>
      </div>
      <p role="status" className="text-sm tabular-nums text-muted-foreground">{matches.length} of {entries.length} conjectures</p>
      {matches.length ? (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map(({ id, number, title, modulus, period }) => (
            <li key={id}>
              <Link href={`${path}/${id}`} prefetch={false} className="group block h-full rounded-xl border border-border px-4 py-3.5 hover:border-emerald-600/60 hover:bg-muted/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                <span className="block font-medium group-hover:underline group-hover:underline-offset-4">{number}. {title}</span>
                <span className="mt-1 block text-sm tabular-nums text-muted-foreground">Modulus {modulus} · cycle length {period}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-muted-foreground">No conjectures match this search.</p>}
    </div>
  );
}
