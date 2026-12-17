"use client";

import { useState } from "react";
import type { ResearchMap, ResearchNode } from "./research-types";

const kindLabels: Record<string, string> = {
  target: "Exact target",
  conjecture: "Exact target",
  open: "Open obligation",
  hypothesis: "Hypothesis",
  proof: "Checked result",
  "checked-proof": "Checked result",
  "finite-result": "Finite result",
  reduction: "Reduction",
  equivalence: "Equivalence",
  method: "Research route",
};

function kindLabel(kind: string) {
  return kindLabels[kind] ?? kind.replaceAll("-", " ").replaceAll("_", " ");
}

export function CollatzMap({ map }: { map: ResearchMap }) {
  const initial = map.nodes.find((node) => node.kind === "target" || node.kind === "conjecture") ?? map.nodes[0];
  const [selectedId, setSelectedId] = useState(initial?.id);
  const nodes = new Map(map.nodes.map((node) => [node.id, node]));
  const selected = (selectedId ? nodes.get(selectedId) : undefined) ?? initial;
  if (!selected) return null;

  const incoming = map.edges.filter((edge) => edge.to === selected.id);
  const outgoing = map.edges.filter((edge) => edge.from === selected.id);

  function connectedNode(node: ResearchNode, label: string) {
    return (
      <button
        type="button"
        onClick={() => setSelectedId(node.id)}
        className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-left text-sm text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-200"
      >
        <span className="block text-xs text-emerald-200/90">{label}</span>
        <span className="mt-1 block font-semibold leading-snug">{node.title}</span>
      </button>
    );
  }

  return (
    <section id="collatz-map" aria-labelledby="collatz-map-heading" className="scroll-mt-24 rounded-3xl border border-emerald-950 bg-[#102c26] px-5 py-7 text-[#ecfaf1] sm:p-9">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="max-w-2xl">
          <h2 id="collatz-map-heading" className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Collatz dependency map</h2>
          <p className="mt-2 text-sm leading-6 text-emerald-100/85">
            Choose a result to see the evidence or assumptions it uses and the arguments it supports.
          </p>
        </div>
        <a href={map.fullGraph.url} className="text-sm font-semibold text-emerald-200 underline underline-offset-4">
          {map.fullGraph.label}
        </a>
      </div>

      <div aria-label="Collatz results" className="mt-6 flex flex-wrap gap-2">
        {map.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            aria-pressed={selected.id === node.id}
            onClick={() => setSelectedId(node.id)}
            className={selected.id === node.id
              ? "rounded-full border border-emerald-200 bg-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              : "rounded-full border border-white/30 px-3 py-2 text-sm font-medium text-white hover:border-emerald-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"}
          >
            {node.title}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-[1fr_1.45fr_1fr]">
        <section aria-label="Evidence and prerequisites" className="min-w-0">
          <h3 className="mb-2 text-sm font-semibold text-emerald-100">Evidence and prerequisites <span aria-hidden="true">→</span></h3>
          {incoming.length ? (
            <ul className="space-y-2">
              {incoming.map((edge) => {
                const node = nodes.get(edge.from);
                return node ? <li key={[edge.from, edge.to, edge.kind].join(":")}>{connectedNode(node, edge.label)}</li> : null;
              })}
            </ul>
          ) : <p className="text-sm text-emerald-100/75">This node starts a path in the map.</p>}
        </section>

        <article aria-live="polite" className="min-w-0 rounded-2xl bg-[#ecfaf1] p-5 text-[#102c26]">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-emerald-800">{kindLabel(selected.kind)}</p>
          <h3 className="mt-2 font-heading text-xl font-semibold">{selected.title}</h3>
          <p className="mt-2 text-sm leading-6">{selected.detail}</p>
          {selected.links.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold">
              {selected.links.map((link) => (
                <li key={link.url}><a href={link.url} className="underline underline-offset-4">{link.label}</a></li>
              ))}
            </ul>
          )}
        </article>

        <section aria-label="Arguments that use this result" className="min-w-0">
          <h3 className="mb-2 text-sm font-semibold text-emerald-100"><span aria-hidden="true">→ </span>Arguments that use it</h3>
          {outgoing.length ? (
            <ul className="space-y-2">
              {outgoing.map((edge) => {
                const node = nodes.get(edge.to);
                return node ? <li key={[edge.from, edge.to, edge.kind].join(":")}>{connectedNode(node, edge.label)}</li> : null;
              })}
            </ul>
          ) : <p className="text-sm text-emerald-100/75">This node is an endpoint of the displayed path.</p>}
        </section>
      </div>
    </section>
  );
}
