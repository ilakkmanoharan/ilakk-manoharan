"use client";

import { useEffect, useRef, useState } from "react";
import positions from "./evidence-positions.json";

export type EvidenceSelection = {
  page: number;
  year: string;
  label: string;
  kind: "us_revenue" | "non_us_revenue" | "non_us_revenue_share";
  value?: string;
  unit?: string;
  labels?: string[];
  reason?: string;
};

export function EvidenceViewer({ selection, url, note, onClose }: {
  selection: EvidenceSelection;
  url: string;
  note?: string;
  onClose: () => void;
}) {
  const { page, year, label, kind, value, unit, labels, reason } = selection;
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const highlight = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<{ width: number; height: number }>();
  const [failed, setFailed] = useState(false);
  const filename = url.split("/").pop()?.replace(/\.pdf$/, "");
  const known = filename ? positions[filename as keyof typeof positions] : undefined;
  const evidence = url.startsWith("/filingtrace/filings/") && known?.page === page
    ? (known.years as Record<string, { values: number[]; rects: number[][] }>)[year]
    : undefined;
  const original = `${url}#page=${page}`;
  const format = (amount: number) => amount.toLocaleString("en-US");
  const components = evidence?.values.slice(1, filename === "alphabet" ? -2 : -1);
  const matchesResult = evidence && components && (
    value === undefined ||
    (kind === "us_revenue" && Number(value) === evidence.values[0]) ||
    (kind === "non_us_revenue" && Number(value) === components.reduce((a, b) => a + b, 0)) ||
    (kind === "non_us_revenue_share" && Number(value) === Number((100 * components.reduce((a, b) => a + b, 0) / evidence.values.at(-1)!).toFixed(2)))
  );
  const rects = matchesResult && evidence
    ? evidence.rects.map((rect, index) => ({ rect, index })).filter(({ index }) =>
      filename === "alphabet" && value === undefined ? true :
        kind === "us_revenue" ? index === 0 :
          kind === "non_us_revenue" ? index > 0 && index <= (components?.length ?? 0) : true,
    )
    : [];

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    async function render() {
      try {
        const pdfjs = await import("pdfjs-dist");
        if (cancelled) return;
        pdfjs.GlobalWorkerOptions.workerSrc = "/filingtrace/pdf.worker-5.7.284.min.mjs";
        const task = pdfjs.getDocument({ url });
        dispose = () => { void task.destroy(); };
        const document = await task.promise;
        if (cancelled || !canvas.current) return;
        const source = await document.getPage(page);
        if (cancelled || !canvas.current) return;
        const viewport = source.getViewport({ scale: 1.6 });
        const target = canvas.current;
        target.width = viewport.width;
        target.height = viewport.height;
        await source.render({ canvas: target, viewport }).promise;
        if (!cancelled) setSize({ width: viewport.width, height: viewport.height });
      } catch {
        if (!cancelled) setFailed(true);
      }
    }
    void render();
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [page, url]);

  useEffect(() => {
    if (size) highlight.current?.scrollIntoView({ block: "center", inline: "nearest" });
  }, [size]);

  const explanation = value === undefined
    ? filename === "alphabet" && matchesResult && evidence
      ? `The geography rows exclude ${format(evidence.values.at(-2)!)} USD millions in separately reported hedging gains. The final highlighted figure is total revenue. FilingTrace leaves the share blank because the two geography amounts do not partition that total.`
      : reason
    : kind === "us_revenue"
      ? "This is the U.S. amount disclosed for the selected fiscal year."
      : kind === "non_us_revenue"
        ? matchesResult && components
          ? `The highlighted foreign rows add up to the reported result. ${components.map(format).join(" + ")} = ${format(Number(value))} USD millions.`
          : "The cited disclosure supports the foreign revenue result. Where it is an aggregate, the source rows are listed below."
        : matchesResult && evidence && components
          ? `The highlighted amounts are inputs to the share. ${format(components.reduce((a, b) => a + b, 0))} ÷ ${format(evidence.values.at(-1)!)} × 100 = ${value}% after rounding.`
          : "The share is calculated from compatible U.S. and non-U.S. revenue. The cited page supplies the inputs.";

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="evidence-title"
      className="fixed inset-0 m-auto max-h-[92dvh] w-[min(96vw,64rem)] max-w-none overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-xl backdrop:bg-black/60">
      <div className="space-y-2 border-b border-border p-4">
        <div className="flex items-start justify-between gap-4">
          <h3 id="evidence-title" className="font-heading text-lg font-semibold">{year} · {label} · PDF p. {page}</h3>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-md border border-border px-3 py-1 text-sm">Close</button>
        </div>
        {value !== undefined && <p className="text-sm font-semibold">{format(Number(value))}{unit === "percent" ? "%" : ` ${unit ?? ""}`}</p>}
        <p className="text-sm leading-6">{explanation}</p>
        {!!labels?.length && <p className="text-xs text-muted-foreground">Source rows · {labels.join(" + ")}</p>}
        {note && <p className="text-xs leading-5 text-muted-foreground">{note}</p>}
        {!rects.length && <p className="text-xs text-muted-foreground">Verified cell highlights are available for the matching Alphabet, Amazon, and Uber demo disclosures.</p>}
        <a href={original} target="_blank" rel="noreferrer" className="text-sm font-medium text-primary underline">Open original PDF at page {page}</a>
      </div>
      <div className="max-h-[55dvh] overflow-auto bg-muted p-3">
        {failed ? <iframe src={original} title={`Original PDF page ${page}`} className="h-[52dvh] w-full bg-white" /> : (
          <>
            {!size && <p role="status" className="p-3 text-sm">Loading PDF page…</p>}
            <div className={`relative mx-auto w-full max-w-[800px] bg-white ${size ? "" : "hidden"}`}>
              <canvas ref={canvas} className="block h-auto w-full" role="img" aria-label={`PDF page ${page}`} />
              {size && rects.map(({ rect: [x, y, width, height], index }, position) => (
                <span key={index} ref={position === 0 ? highlight : undefined} aria-hidden
                  className="pointer-events-none absolute rounded-sm border border-amber-600 bg-amber-300/45"
                  style={{ left: `${x * 100}%`, top: `${y * 100}%`, width: `${width * 100}%`, height: `${height * 100}%` }} />
              ))}
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
