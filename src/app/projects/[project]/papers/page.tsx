import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectPublications } from "@/components/project-publications";
import { loadProjectsForPage } from "@/lib/projects-content";

const standalonePublicationPages = ["asdb", "orbit-wars"] as const;

function findProject(slug: string) {
  const project = standalonePublicationPages.find((name) => name === slug);
  const details = loadProjectsForPage().find((entry) => entry.slug === slug);

  if (!project || !details) notFound();
  return { project, details };
}

type Props = { params: Promise<{ project: string }> };

export function generateStaticParams() {
  return standalonePublicationPages.map((project) => ({ project }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { details } = findProject((await params).project);
  return { title: `${details.title} | Publications` };
}

export default async function ProjectPapersPage({ params }: Props) {
  const { project, details } = findProject((await params).project);

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 md:px-6">
      <Link className="text-sm underline underline-offset-4" href="/projects">All projects</Link>
      <h1 className="mt-4 font-heading text-4xl font-semibold">{details.title}</h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">{details.description}</p>
      {details.githubUrl && (
        <a className="mt-4 inline-block text-sm underline underline-offset-4" href={details.githubUrl}>GitHub repository</a>
      )}
      <ProjectPublications project={project} />
    </main>
  );
}
