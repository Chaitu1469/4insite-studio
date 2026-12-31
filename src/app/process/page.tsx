import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { WarrantyAccordion } from "@/components/process/WarrantyAccordion";
import { PROCESS_FAQS, PROCESS_STAGES } from "@/data/reviews";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Craft, Process, Modular Warranties & Snag-List Policy",
  description:
    "How 4Insite Studio executes turnkey interiors in Vijayawada: 4-phase architectural timeline, BWR/HDHMR material transparency, 10-year modular hardware warranty, and 30-day post-handover snag-list care.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PROCESS_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="grid gap-10 border-b border-hairline pb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bronze-deep">
            SV Architects Execution Standard
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal">
            Craft documented from bare shell to handover day.
          </h1>
        </div>
        <p className="text-[15px] leading-relaxed text-graphite lg:col-span-4">
          Calm architecture demands calm project management: locked BOQs, factory
          precision, weekly site walkthrough videos, and written post-handover
          protection.
        </p>
      </header>

      {/* 4-Stage Process Timeline */}
      <section className="divide-y divide-hairline border-b border-hairline">
        {PROCESS_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="grid gap-8 py-12 lg:grid-cols-12 lg:items-start lg:py-16"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-deep">
                Phase {stage.step} · {stage.duration}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-charcoal">
                {stage.title}
              </h2>
            </div>
            <p className="text-[15.5px] leading-[1.72] text-graphite lg:col-span-4">
              {stage.summary}
            </p>
            <ul className="space-y-2.5 lg:col-span-4">
              {stage.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-[14px] text-charcoal">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    strokeWidth={1.5}
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Warranties & Snag-List Commitments */}
      <section className="grid gap-12 py-20 lg:grid-cols-12 lg:items-start lg:py-28">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
            Written Assurances
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
            Modular warranties & 30-day snag-list policy.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-graphite">
            Homeowners invest once in a kitchen and wardrobes built for daily Indian
            cooking and coastal humidity. We back every specification in writing at
            handover.
          </p>
          <div className="mt-8 overflow-hidden border border-hairline bg-stone">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/material-board-hospitality-terracotta-cane.jpg"
                alt="Curated architectural finish samples showing terracotta, terrazzo, rattan cane, and bronze hardware"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          {SITE_CONFIG.warranties.map((w) => (
            <div
              key={w.title}
              className="flex flex-col border border-hairline bg-paper p-7"
            >
              <ShieldCheck className="h-5 w-5 text-sage" strokeWidth={1.5} />
              <h3 className="mt-4 font-serif text-2xl font-normal text-charcoal">
                {w.title}
              </h3>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-bronze-deep">
                {w.coverage}
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite">{w.spec}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-hairline pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
              Frequently Asked
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              Clear answers before we begin.
            </h2>
            <Link
              href="/estimate"
              className="editorial-link mt-7 text-xs uppercase tracking-[0.14em] text-charcoal"
            >
              <span>Calculate Your Estimate</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <WarrantyAccordion items={PROCESS_FAQS} />
          </div>
        </div>
      </section>
    </main>
  );
}
