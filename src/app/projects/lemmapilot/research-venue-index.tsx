import researchVenues from "./research-venues.json";

export type ResearchPullRequest = {
  number: number;
  title: string;
  href: string;
  status: string;
  links: { label: string; href: string }[];
};

export type ResearchVenue = {
  id: string;
  name: string;
  href: string;
  note?: string;
  links?: { label: string; href: string }[];
  entries: ResearchPullRequest[];
};

export const researchVenueGroups: ResearchVenue[] = researchVenues;

export function ResearchVenueIndex() {
  return (
    <section id="research-venues" className="mt-12 scroll-mt-24" aria-labelledby="research-venues-heading">
      <h2 id="research-venues-heading" className="font-heading text-2xl font-semibold">Research submissions by venue</h2>
      <nav aria-label="Research venues" className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {researchVenueGroups.map(({ id, name }) => (
          <a key={id} className="underline underline-offset-4" href={`#${id}`}>{name}</a>
        ))}
      </nav>
      {researchVenueGroups.map(({ id, name, href, note, links, entries }) => (
        <section key={id} id={id} className="mt-4 scroll-mt-24 rounded-xl border p-4" aria-labelledby={`${id}-heading`}>
          <h3 id={`${id}-heading`} className="font-heading text-xl font-semibold">
            <a className="underline underline-offset-4" href={href}>{name}</a>
            {entries.length > 0 && <span className="ml-2 text-sm font-normal text-muted-foreground">{entries.length} {entries.length === 1 ? "PR" : "PRs"}</span>}
          </h3>
          {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
          {links && (
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {links.map(({ label, href }) => (
                <li key={href}><a className="underline underline-offset-4" href={href}>{label}</a></li>
              ))}
            </ul>
          )}
          {entries.length > 0 && (
            <ul className="mt-3 divide-y divide-border">
              {entries.map(({ number, title, href, status, links }) => (
                <li key={number} id={`${id}-pr-${number}`} className="scroll-mt-24 py-3">
                  <a className="font-medium underline underline-offset-4" href={href}>#{number} · {title}</a>
                  <p className="mt-1 text-sm text-muted-foreground">{status}</p>
                  {links.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {links.map(({ label, href }) => (
                        <li key={href}><a className="underline underline-offset-4" href={href}>{label}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </section>
  );
}
