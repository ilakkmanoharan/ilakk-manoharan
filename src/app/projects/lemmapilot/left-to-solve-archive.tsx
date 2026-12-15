import leftToSolvePrIndex from "./left-to-solve-pr-index.json";

export const leftToSolvePrCount = leftToSolvePrIndex.reduce((count, { entries }) => count + entries.length, 0);

export function LeftToSolveArchive() {
  return (
    <>
      {leftToSolvePrIndex.map(({ title, entries }, index) => (
        <details key={title} className="mt-3 rounded-xl border p-4" open={index === 0 ? true : undefined}>
          <summary className="cursor-pointer font-semibold">{title}</summary>
          <p className="mt-2 text-sm text-muted-foreground">
            {entries.map(({ number }, entryIndex) => (
              <span key={number}>
                {entryIndex > 0 && ", "}
                <a className="underline underline-offset-4" href={`#left-to-solve-pr-${number}`}>#{number}</a>
              </span>
            ))}
          </p>
          <ul className="mt-3 divide-y divide-border">
            {entries.map(({ number, title, status, description, reference, relatedPapers }) => (
              <li key={number} id={`left-to-solve-pr-${number}`} className="scroll-mt-24 py-3">
                <a className="font-medium underline underline-offset-4" href={`https://github.com/lefttosolve2/open-math-agents/pull/${number}`}>
                  #{number} · {title}
                </a>
                {status && <p className="mt-1 text-sm font-medium">{status}</p>}
                <p className="mt-1 text-sm text-muted-foreground">{description}</p>
                {reference.href && !relatedPapers.some(({ href }) => href === reference.href) && (
                  <a className="mt-1 inline-block text-sm underline underline-offset-4" href={reference.href}>{reference.label}</a>
                )}
                {relatedPapers.length > 0 && (
                  <ul className="mt-1 space-y-1 text-sm">
                    {relatedPapers.map(({ href, title, relationship }) => (
                      <li key={href}>
                        <a className="underline underline-offset-4" href={href}>{title}</a>
                        {relationship === "related" && <span className="text-muted-foreground"> · Related research</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  );
}
