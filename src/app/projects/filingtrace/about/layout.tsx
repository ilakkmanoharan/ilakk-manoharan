import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 md:px-6 md:py-14">
      <header>
        <Link href="/projects/filingtrace" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> Project Page
        </Link>
        <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight">FilingTrace</h1>
      </header>
      {children}
    </main>
  );
}
