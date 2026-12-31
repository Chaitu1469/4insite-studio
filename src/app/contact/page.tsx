import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandMark";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Studio & Service Areas — Bhavanipuram, Vijayawada",
  description:
    "Reach 4Insite Studio (by SV Architects) in Bhavanipuram, Vijayawada for residential, modular kitchen, retail, and hospitality interior consultations across Amaravati, Guntur, Chirala, Eluru, Tiruvuru, and Hyderabad.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
      <header className="grid gap-10 border-b border-hairline pb-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bronze-deep">
            Bhavanipuram · Vijayawada · Andhra Pradesh
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal">
            Begin with a quiet conversation.
          </h1>
        </div>
        <p className="text-[15px] leading-relaxed text-graphite lg:col-span-4">
          Share your floor plan on WhatsApp, book a direct architectural consultation
          call, or visit our studio in Bhavanipuram by appointment.
        </p>
      </header>

      {/* Direct Action Cards */}
      <section className="grid gap-6 py-16 md:grid-cols-3">
        <a
          href={buildWhatsAppUrl(
            "Hello 4Insite Studio, I would like to book an interior consultation."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[210px] flex-col justify-between border border-sage/30 bg-sage p-7 text-alabaster transition-colors hover:bg-charcoal"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={1.4} />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/75">
              Fastest Response
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light">Chat on WhatsApp</h2>
            <p className="mt-2 font-mono text-xs text-alabaster/85">
              {SITE_CONFIG.phonePrimaryDisplay} ↗
            </p>
          </div>
        </a>

        <a
          href={`tel:${SITE_CONFIG.phonePrimary}`}
          className="group flex min-h-[210px] flex-col justify-between border border-hairline bg-paper p-7 text-charcoal transition-colors hover:border-charcoal"
        >
          <Phone className="h-6 w-6 text-bronze-deep" strokeWidth={1.4} />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Direct Studio Line
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light">Call Architects</h2>
            <p className="mt-2 font-mono text-xs text-graphite">
              {SITE_CONFIG.phonePrimaryDisplay} · Alt: {SITE_CONFIG.phoneSecondaryDisplay}
            </p>
          </div>
        </a>

        <Link
          href="/estimate"
          className="group flex min-h-[210px] flex-col justify-between border border-charcoal bg-charcoal p-7 text-alabaster transition-colors hover:bg-bronze-deep hover:border-bronze-deep"
        >
          <ArrowRight className="h-6 w-6" strokeWidth={1.4} />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/70">
              Instant Range
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-light">Project Estimator</h2>
            <p className="mt-2 font-mono text-xs text-alabaster/80">
              Upload floor plan & budget tier →
            </p>
          </div>
        </Link>
      </section>

      {/* Studio Address & Local Service Areas */}
      <section className="grid gap-14 border-t border-hairline pt-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
            Studio Address
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
            {SITE_CONFIG.fullName}
          </h2>
          <address className="mt-5 not-italic text-[16px] leading-relaxed text-graphite">
            {SITE_CONFIG.address.line1}
            <br />
            {SITE_CONFIG.address.locality} ({SITE_CONFIG.address.regionNote})
            <br />
            {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{" "}
            {SITE_CONFIG.address.postalCode}
          </address>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {SITE_CONFIG.hoursDisplay}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={SITE_CONFIG.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-between border border-hairline bg-paper px-5 text-xs uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-charcoal"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-bronze-deep" strokeWidth={1.5} />
                Open Google Business Profile
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-between border border-hairline bg-paper px-5 text-xs uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-charcoal"
            >
              <span className="inline-flex items-center gap-2">
                <InstagramIcon className="h-4 w-4 text-bronze-deep" />
                Follow {SITE_CONFIG.instagramHandle}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
            Regions We Execute
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
            Service areas across AP & Telangana
          </h2>
          <div className="mt-8 divide-y divide-hairline border-y border-hairline">
            {SITE_CONFIG.serviceAreas.map((area) => (
              <div
                key={area.name}
                className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
              >
                <h3 className="font-serif text-2xl text-charcoal">{area.name}</h3>
                <p className="max-w-md text-sm text-graphite sm:text-right">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
