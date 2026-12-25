import type { Metadata } from "next";
import Link from "next/link";
import papers from "../papers.json";
import prGroups from "../left-to-solve-pr-index.json";
import { ResearchVenueIndex, researchVenueGroups } from "../research-venue-index";

export const metadata: Metadata = {
  title: "Research Papers | LemmaPilot",
  description: "A complete LemmaPilot paper catalog with publication venues and related pull requests.",
};

const venues = [
  { name: "Collatz Conjecture Challenge", key: "ccc", url: "https://ccchallenge.org/#Manoharan2026", match: (href: string) => href.startsWith("https://ccchallenge.org/") },
  { name: "SciLayer", key: "scilayer", url: "https://sci-layer.vercel.app/authors/0009-0008-8073-5416", match: (href: string) => href.startsWith("https://sci-layer.vercel.app/articles/") },
  { name: "Zenodo", key: "zenodo", match: (href: string) => href.startsWith("https://doi.org/10.5281/zenodo.") },
  { name: "alphaXiv", key: "alphaxiv", match: (href: string) => href.includes("alphaxiv.org/abs/") },
];

const prBase = "https://github.com/lefttosolve2/open-math-agents/pull/";
const pullRequests = prGroups.flatMap(({ entries }) => entries);
const secondaryPaperMatches: Record<string, readonly number[]> = {
  "twenty-nine-fractal-cycle-conjectures": prGroups.find(({ title }) => title === "29 fractal-inspired conjecture proposals")?.entries.map(({ number }) => number) ?? [],
  "collatz-research-survey-and-eight-cycle-conjectures": [241198, 241598, 241599, 241600, 241601, 241603, 241604, 241606],
  "ternary-seven-cycle-least-period": [241198, 251065],
  "hilbert-affine-rigidity": [242558],
  "collatz-tail-density-equivalence": [248096, 251173],
  "lemmapilot-pnp-claim-register": [251062],
  "residual-compression-p-versus-np": [251062],
  "high-girth-tseitin-cache": [251062],
};

const papersWithPullRequests = papers.map((paper) => {
  const urls = new Set(paper.links.map(({ href }) => href));
  const article = paper.links.find(({ href }) => href.startsWith("https://sci-layer.vercel.app/articles/"));
  const slug = article?.href.split("/").at(-1) ?? "";
  const related = secondaryPaperMatches[slug] ?? [];
  const prs = pullRequests.flatMap((request) => {
    const match = request.relatedPapers.find(({ href }) => urls.has(href));
    if (match || urls.has(request.reference.href) || urls.has(prBase + request.number) || related.includes(request.number)) {
      return [{ ...request, relationship: match?.relationship }];
    }
    return [];
  });

  const venuePrs = researchVenueGroups.flatMap(({ name, entries }) =>
    entries.filter(({ links }) => links.some(({ href }) => urls.has(href)))
      .map((request) => ({ ...request, venue: name })),
  );
  return { ...paper, prs, venuePrs };
});

const linkedNumbers = new Set(papersWithPullRequests.flatMap(({ prs }) => prs.map(({ number }) => number)));
const unassigned = pullRequests.filter(({ number }) => !linkedNumbers.has(number));

export default function PapersPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link className="underline underline-offset-4" href="/projects/lemmapilot">LemmaPilot</Link>
      <h1 className="mt-4 font-heading text-4xl font-semibold">Research papers</h1>
      <p className="mt-3 text-muted-foreground">
        Ilakkuvaselvi Manoharan · Independent Researcher, Naperville, Illinois, USA ·{" "}
        <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
      </p>
      <nav aria-label="Research topics" className="mt-5 flex flex-wrap gap-4 text-sm">
        <Link className="underline underline-offset-4" href="/projects/lemmapilot/collatz-conjecture#collatz-publications">Collatz</Link>
        <Link className="underline underline-offset-4" href="/projects/lemmapilot/p-versus-np#publications">P versus NP</Link>
        <Link className="underline underline-offset-4" href="/projects/lemmapilot/beal-conjecture#beal-research">Beal</Link>
      </nav>
      <p className="mt-5 text-muted-foreground">
        Browse {papersWithPullRequests.length} papers and technical notes. Each entry links to its public venue and any related pull requests recorded here.
      </p>
      <nav aria-label="Publication venues" className="mt-5 flex flex-wrap gap-4 text-sm">
        <a className="underline underline-offset-4" href="#all-papers">All papers</a>
        <a className="underline underline-offset-4" href="#research-venues">Other PR venues</a>
        <Link className="underline underline-offset-4" href="/projects/lemmalib">LemmaLib</Link>
        {unassigned.length > 0 && <a className="underline underline-offset-4" href="#standalone-prs">Standalone PRs</a>}
        {venues.map(({ name, key, url }) => url && <a key={key} className="underline underline-offset-4" href={url}>{name}</a>)}
      </nav>
      <section id="all-papers" className="mt-10 scroll-mt-24" aria-labelledby="all-papers-heading">
        <h2 id="all-papers-heading" className="font-heading text-2xl font-semibold">All papers</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {papersWithPullRequests.map((paper) => {
            const article = paper.links.find(({ href }) => href.startsWith("https://sci-layer.vercel.app/articles/"));
            return (
              <li key={paper.title} className="rounded-xl border p-5">
                <h3 className="font-semibold">
                  {article ? <a className="underline underline-offset-4" href={article.href}>{paper.title}</a> : paper.title}
                </h3>
                {paper.summary && <p className="mt-2 text-sm text-muted-foreground">{paper.summary}</p>}
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                  {paper.links.filter(({ href }) => !paper.prs.some(({ number }) => href === prBase + number)).map(({ label, href }) => (
                    <a key={href} className="break-all underline underline-offset-4" href={href}>{label}</a>
                  ))}
                </div>
                {paper.prs.length > 0 && (
                  <details className="mt-4 border-t pt-3 text-sm">
                    <summary className="cursor-pointer font-medium">Related Left to Solve PRs ({paper.prs.length})</summary>
                    <ul className="mt-2 space-y-2">
                      {paper.prs.map(({ number, title, relationship }) => (
                        <li key={number}>
                          <a className="underline underline-offset-4" href={prBase + number}>#{number} · {title}</a>
                          {relationship === "related" && <span className="text-muted-foreground"> · Related research</span>}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                {paper.venuePrs.length > 0 && (
                  <details className="mt-4 border-t pt-3 text-sm">
                    <summary className="cursor-pointer font-medium">Other venue PRs ({paper.venuePrs.length})</summary>
                    <ul className="mt-2 space-y-2">
                      {paper.venuePrs.map(({ venue, number, title, href, status }) => (
                        <li key={href}>
                          <a className="underline underline-offset-4" href={href}>{venue} #{number} · {title}</a>
                          <span className="text-muted-foreground"> · {status}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      {unassigned.length > 0 && (
        <section id="standalone-prs" className="mt-10 scroll-mt-24" aria-labelledby="standalone-prs-heading">
          <h2 id="standalone-prs-heading" className="font-heading text-2xl font-semibold">Standalone Left to Solve PRs</h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {unassigned.map(({ number, title, description }) => (
              <li key={number} className="rounded-xl border p-5">
                <a className="font-semibold underline underline-offset-4" href={prBase + number}>#{number} · {title}</a>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <ResearchVenueIndex />
    </main>
  );
}
