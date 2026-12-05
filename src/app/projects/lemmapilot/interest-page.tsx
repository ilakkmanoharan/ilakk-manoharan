import type { ReactNode } from "react";
import Link from "next/link";
import { InterestAnimation } from "./interest-animation";
import type { Interest } from "./interests";

export function InterestPage({ interest, children }: { interest: Interest; children?: ReactNode }) {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
      <Link href="/projects/lemmapilot#top-interests" className="text-sm underline underline-offset-4">
        LemmaPilot · Top interests
      </Link>
      <header className="my-8 max-w-3xl">
        <p className="text-sm font-medium text-muted-foreground">Open problem · $1 million prize</p>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight md:text-6xl">{interest.title}</h1>
        <p className="mt-4 text-xl leading-relaxed">{interest.question}</p>
        <p className="mt-2 text-sm text-muted-foreground">{interest.prize}</p>
      </header>
      <InterestAnimation interest={interest} />
      <section className="mt-8 max-w-3xl">
        <h2 className="font-heading text-2xl font-semibold">The precise question</h2>
        <p className="mt-3 leading-7">{interest.details}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {interest.sources.map(({ label, url }) => (
            <li key={url}><a className="underline underline-offset-4" href={url}>{label}</a></li>
          ))}
        </ul>
      </section>
      {children}
    </main>
  );
}
