import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[80svh] max-w-2xl flex-col items-start justify-center px-6 py-32">
      <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bronze-deep">
        404 · Room Not Found
      </p>
      <h1 className="mt-4 font-serif text-5xl font-light text-charcoal sm:text-6xl">
        This page could not be located.
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-graphite">
        Return to the gallery homepage or browse our executed case studies across
        Vijayawada and Andhra Pradesh.
      </p>
      <div className="mt-8 flex flex-wrap gap-6">
        <Link
          href="/"
          className="editorial-link text-xs uppercase tracking-[0.14em] text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Gallery
        </Link>
        <Link
          href="/projects"
          className="editorial-link text-xs uppercase tracking-[0.14em] text-charcoal"
        >
          Browse Projects
        </Link>
      </div>
    </main>
  );
}
