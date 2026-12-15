import Link from "next/link";
import type { ReactNode } from "react";

export const projectPath = "/projects/lemmapilot/collatz-conjecture";
export const researchPath = `${projectPath}/research`;
export const linkClass = "font-medium underline decoration-emerald-600/55 underline-offset-4 hover:decoration-emerald-500";

export type Reference = { label?: string; title?: string; url: string; relationship?: string };

export function References({ links }: { links?: readonly Reference[] }) {
  const unique = [...new Map((links ?? []).filter(({ url }) => url).map((ref) => [ref.url, ref])).values()];
  if (!unique.length) return null;
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
      {unique.map(({ label, title, url, relationship }) => (
        <li key={url}>
          <a className={linkClass} href={url}>{label ?? title ?? url}</a>
          {relationship && <span className="ml-2 text-xs text-muted-foreground">{relationship}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Byline() {
  return (
    <p className="text-sm leading-6">
      <strong>Ilakkuvaselvi Manoharan</strong> · Independent Researcher, Naperville, Illinois, USA ·{" "}
      <a className={linkClass} href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
    </p>
  );
}

export function ResearchHeader({
  title, description, current, back,
}: {
  title: string;
  description: string;
  current?: "classical" | "fractal";
  back?: { label: string; href: string };
}) {
  return (
    <header className="space-y-5 border-b border-border pb-8 sm:pb-10">
      <Link className={`${linkClass} text-sm`} href={back?.href ?? projectPath}>← {back?.label ?? "Collatz project"}</Link>
      <h1 className="max-w-4xl font-heading text-4xl font-semibold tracking-tight sm:text-6xl">{title}</h1>
      <p className="max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      <Byline />
      {current && (
        <nav aria-label="Research tracks" className="flex flex-wrap items-center gap-2 text-sm">
          {([{ id: "classical", label: "Classical Collatz" }, { id: "fractal", label: "Fractal-inspired conjectures" }] as const).map(({ id, label }) => (
            <Link
              key={id}
              href={`${researchPath}/${id}`}
              aria-current={current === id ? "true" : undefined}
              className={`rounded-full border px-4 py-2 font-medium ${current === id
                ? "border-emerald-800 bg-emerald-800 text-white dark:border-emerald-300 dark:bg-emerald-300 dark:text-emerald-950"
                : "border-border hover:bg-muted"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 space-y-4">
      <h2 id={`${id}-title`} className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

export function Module({ id, title, status, children }: { id?: string; title: string; status?: string; children: ReactNode }) {
  return (
    <details id={id} className="group scroll-mt-24 rounded-xl border border-border bg-background">
      <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr] gap-x-3 rounded-xl px-4 py-3.5 hover:bg-muted/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 sm:px-5 [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="text-xl leading-6 text-emerald-800 transition-transform group-open:rotate-90 dark:text-emerald-300">›</span>
        <span className="min-w-0">
          <span className="block break-words font-medium">{title}</span>
          {status && <span className="mt-0.5 block text-sm text-muted-foreground">{status}</span>}
        </span>
      </summary>
      <div className="space-y-4 border-t border-border px-4 py-4 sm:px-5">{children}</div>
    </details>
  );
}

export function LeanCode({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <pre aria-label="Lean statement" tabIndex={0} className="max-w-full overflow-x-auto rounded-lg border border-border bg-muted/45 px-4 py-3 font-mono text-xs leading-6 sm:text-sm">
      <code>{text}</code>
    </pre>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <p className="whitespace-pre-line break-words text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{children}</p>;
}
