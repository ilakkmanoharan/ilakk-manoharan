import catalog from "@/lib/project-publications.json";

type Project = keyof typeof catalog.projects;
type Publication = {
  title: string;
  publishedAt: string;
  pdf: string | null;
  source?: string;
};

const papers: Readonly<Record<string, Publication>> = catalog.papers;
const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export function PublicationList({ project }: { project: Project }) {
  return (
    <ul className="mt-4 divide-y rounded-xl border px-4 sm:px-5">
      {catalog.projects[project].map((slug) => {
        const { title, publishedAt, pdf, source } = papers[slug];
        const links = [
          { label: "PDF", href: pdf },
          { label: "GitHub source", href: source },
        ];
        return (
          <li key={slug} className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 py-3">
            <a
              className="font-medium underline underline-offset-4"
              href={`https://sci-layer.vercel.app/articles/${slug}`}
            >
              {title}
            </a>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
              <time className="text-muted-foreground" dateTime={publishedAt}>
                {dateFormat.format(new Date(publishedAt))}
              </time>
              {links.map(({ label, href }) => href && (
                <a
                  key={label}
                  aria-label={`${label} for ${title}`}
                  className="underline underline-offset-4"
                  href={href}
                >
                  {label}
                </a>
              ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectPublications({ project }: { project: Project }) {
  return (
    <section id="publications" className="mt-10 scroll-mt-24" aria-labelledby="publications-heading">
      <h2 id="publications-heading" className="font-heading text-2xl font-semibold">
        Publications
      </h2>
      <PublicationList project={project} />
    </section>
  );
}
