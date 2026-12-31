"use client";

import Link from "next/link";
import { NextStudio } from "next-sanity/studio";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import config from "../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export function SanityStudioClient() {
  if (!isSanityConfigured) {
    return (
      <main className="mx-auto flex min-h-[100svh] max-w-3xl flex-col justify-center px-6 py-24 text-charcoal">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-bronze-deep">
          CMS Ownership · Sanity Studio
        </p>
        <h1 className="mt-3 font-serif text-4xl font-light sm:text-5xl">
          Connect your Sanity project to edit portfolio live.
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-graphite">
          4Insite Studio retains 100% ownership of all photography, copy, case studies,
          client reviews, and domain credentials. Until your Sanity Project ID is linked
          in Vercel environment variables, the public website serves our curated
          editorial dataset with zero downtime.
        </p>

        <div className="mt-9 border border-hairline bg-paper p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal">
            <ShieldCheck className="h-4 w-4 text-sage" strokeWidth={1.6} />
            <span>Environment Variables Required</span>
          </div>
          <pre className="mt-4 overflow-x-auto bg-stone p-4 font-mono text-xs leading-relaxed text-charcoal">
{`NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-10-01`}
          </pre>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Schemas ready to deploy: <strong className="text-charcoal">project</strong>{" "}
            (case studies, before/after pairs, material boards, SEO fields),{" "}
            <strong className="text-charcoal">review</strong>, and{" "}
            <strong className="text-charcoal">siteSettings</strong>.
          </p>
        </div>

        <Link
          href="/"
          className="editorial-link mt-9 w-fit text-xs uppercase tracking-[0.14em] text-charcoal"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to 4Insite Studio
        </Link>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
