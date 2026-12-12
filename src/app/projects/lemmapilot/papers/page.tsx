import type { Metadata } from "next";
import Link from "next/link";
import papers from "../papers.json";

export const metadata: Metadata = {
  title: "Research Papers | LemmaPilot",
  description: "Ilakkuvaselvi Manoharan’s research papers, public records, and supporting Lean files.",
};

const venues = [
  { name: "Collatz Conjecture Challenge", key: "ccc", url: "https://ccchallenge.org/#Manoharan2026", match: (href: string) => href.startsWith("https://ccchallenge.org/") },
  { name: "SciLayer", key: "scilayer", url: "https://sci-layer.vercel.app/authors/0009-0008-8073-5416", match: (href: string) => href.startsWith("https://sci-layer.vercel.app/articles/") },
  { name: "Zenodo", key: "zenodo", match: (href: string) => href.startsWith("https://doi.org/10.5281/zenodo.") },
  { name: "alphaXiv", key: "alphaxiv", match: (href: string) => href.includes("alphaxiv.org/abs/") },
];

export default function PapersPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link className="underline underline-offset-4" href="/projects/lemmapilot">LemmaPilot</Link>
      <h1 className="mt-4 font-heading text-4xl font-semibold">Research papers</h1>
      <p className="mt-3 text-muted-foreground">
        Ilakkuvaselvi Manoharan · Independent Researcher, Naperville, Illinois, USA ·{" "}
        <a className="underline underline-offset-4" href="https://orcid.org/0009-0008-8073-5416">ORCID 0009-0008-8073-5416</a>
      </p>
      <nav aria-label="Publication venues" className="mt-5 flex flex-wrap gap-4 text-sm">
        {venues.map(({ name, key }) => <a key={key} className="underline underline-offset-4" href={`#${key}`}>{name}</a>)}
      </nav>
      {venues.map(({ name, key, url, match }) => {
        const entries = papers.filter((paper) => paper.links.some(({ href }) => match(href)));

        return (
          <section key={key} id={key} className="mt-10 scroll-mt-24" aria-labelledby={`${key}-heading`}>
            <h2 id={`${key}-heading`} className="font-heading text-2xl font-semibold">{name}</h2>
            {url && <a className="mt-2 inline-block text-sm underline underline-offset-4" href={url}>{key === "ccc" ? "CCC bibliography · ilakkmanoharan" : "Author profile"}</a>}
            <ul className="mt-4 grid gap-4 md:grid-cols-2">
              {entries.map((paper) => (
                <li key={paper.title} className="rounded-xl border p-5">
                  <h3 className="font-semibold">{paper.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{paper.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {paper.links.map(({ label, href }) => (
                      <a key={href} className="break-all underline underline-offset-4" href={href}>{label}</a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
