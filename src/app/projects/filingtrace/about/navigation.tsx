import Link from "next/link";

const tabs = [
  { label: "Overview", href: "/projects/filingtrace/about" },
  { label: "Project Details", href: "/projects/filingtrace/about/details" },
  { label: "Fields", href: "/projects/filingtrace/about/fields" },
  { label: "Live Demo", href: "/projects/filingtrace/about/live-demo" },
  { label: "Technical Slides", href: "/projects/filingtrace/about/slides" },
] as const;

export function AboutNavigation({ current }: { current: (typeof tabs)[number]["label"] }) {
  return (
    <nav aria-label="FilingTrace About sections" className="flex flex-wrap gap-2 border-b border-border pb-3">
      {tabs.map(({ label, href }) => (
        <Link key={href} href={href} aria-current={label === current ? "page" : undefined}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
          {label}
        </Link>
      ))}
    </nav>
  );
}
