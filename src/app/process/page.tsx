import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { ProcessAccordion } from "@/components/process/ProcessAccordion";
import { PROCESS_FAQS, PROCESS_STAGES } from "@/data/reviews";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Studio & Process — Architectural Interiors in Vijayawada",
  description:
    "How 4Insite Studio (by SV Architects) designs and executes bespoke 3BHK apartments, modular kitchens, showrooms, clinics, and hospitality spaces across Vijayawada and Andhra Pradesh.",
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
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-32 lg:px-14 lg:pb-32 lg:pt-40">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="grid gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
        <div className="lg:col-span-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep sm:text-[10.5px]">
            SV Architects Execution Standard
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.3rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal sm:mt-4">
            Craft documented from bare shell to handover day.
          </h1>
        </div>
        <p className="text-[14.5px] leading-relaxed text-graphite sm:text-[15px] lg:col-span-4">
          Calm architecture demands calm project management: measured 2D plans, 3D
          previews, honest material boards, and weekly WhatsApp site chronicles.
        </p>
      </header>

      {/* 4-Stage Process Timeline */}
      <section className="divide-y divide-hairline border-b border-hairline">
        {PROCESS_STAGES.map((stage) => (
          <div
            key={stage.step}
            className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start lg:gap-8 lg:py-16"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-bronze-deep">
                Phase {stage.step} · {stage.duration}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-light text-charcoal sm:text-3xl">
                {stage.title}
              </h2>
            </div>
            <p className="text-[14.5px] leading-[1.72] text-graphite sm:text-[15.5px] lg:col-span-4">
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

      {/* Craft Pillars & Materiality */}
      <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-28">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
            Why 4Insite Studio
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
            Materials & supervision built for coastal Andhra.
          </h2>
          <p className="mt-4 text-[14.5px] leading-relaxed text-graphite sm:text-[15px]">
            From Bhavanipuram apartments to Chirala coastal hospitality, every surface
            is specified around longevity, easy upkeep, and natural daylight.
          </p>
          <div className="mt-7 overflow-hidden border border-hairline bg-stone sm:mt-8">
            <div className="relative aspect-[4/3] w-full">
              <Image
                src="/images/material-board-hospitality-terracotta-cane.webp"
                alt="Curated architectural finish samples showing terracotta, terrazzo, rattan cane, and bronze hardware"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:col-span-7">
          {SITE_CONFIG.craftPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="flex flex-col border border-hairline bg-paper p-6 sm:p-7"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-bronze-deep">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-normal text-charcoal">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="border-t border-hairline pt-14 sm:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
              Frequently Asked
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light text-charcoal sm:text-4xl">
              Clear answers before we begin.
            </h2>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={buildWhatsAppUrl(
                  "Hello 4Insite Studio, I would like to discuss my interior project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 bg-charcoal px-5 text-xs uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-bronze-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Studio</span>
              </a>
              <Link
                href="/contact#consult"
                className="editorial-link text-xs uppercase tracking-[0.14em] text-charcoal"
              >
                <span>Share Floor Plan</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ProcessAccordion items={PROCESS_FAQS} />
          </div>
        </div>
      </section>
    </main>
  );
}
