import type { Metadata } from "next";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { InstagramIcon } from "@/components/ui/BrandMark";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Studio & Book Consultation — Bhavanipuram, Vijayawada",
  description:
    "Reach 4Insite Studio (by SV Architects) in Bhavanipuram, Vijayawada for residential, modular kitchen, retail, and hospitality interior consultations across Amaravati, Guntur, Chirala, Eluru, Tiruvuru, and Hyderabad.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pt-32 lg:px-14 lg:pb-32 lg:pt-40">
      <header className="grid gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-14">
        <div className="lg:col-span-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep sm:text-[10.5px]">
            Bhavanipuram · Vijayawada · Andhra Pradesh
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.35rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal sm:mt-4">
            Begin with a quiet conversation.
          </h1>
        </div>
        <p className="text-[14.5px] leading-relaxed text-graphite sm:text-[15px] lg:col-span-4">
          Share your floor plan on WhatsApp, call our architects directly, or book a
          tailored 3D consultation with our Bhavanipuram team.
        </p>
      </header>

      {/* Instant Connect Cards */}
      <section className="grid gap-4 py-12 sm:grid-cols-2 sm:gap-6 sm:py-16">
        <a
          href={buildWhatsAppUrl(
            "Hello 4Insite Studio, I would like to book an interior consultation."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex min-h-[168px] flex-col justify-between border border-sage/30 bg-sage p-6 text-alabaster transition-colors hover:bg-charcoal sm:min-h-[196px] sm:p-7"
        >
          <MessageCircle className="h-6 w-6" strokeWidth={1.4} />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/78">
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
          className="group flex min-h-[168px] flex-col justify-between border border-hairline bg-paper p-6 text-charcoal transition-colors hover:border-charcoal sm:min-h-[196px] sm:p-7"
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
      </section>

      {/* Consultation Form + Studio Address */}
      <section
        id="consult"
        className="grid scroll-mt-28 gap-12 border-t border-hairline pt-14 lg:grid-cols-12 lg:pt-16"
      >
        <div className="lg:col-span-7">
          <ConsultationForm />
        </div>

        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
            Studio Address
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
            {SITE_CONFIG.fullName}
          </h2>
          <address className="mt-5 not-italic text-[15.5px] leading-relaxed text-graphite">
            {SITE_CONFIG.address.line1}
            <br />
            {SITE_CONFIG.address.locality} ({SITE_CONFIG.address.regionNote})
            <br />
            {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{" "}
            {SITE_CONFIG.address.postalCode}
          </address>
          <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
            {SITE_CONFIG.hoursDisplay}
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <a
              href={SITE_CONFIG.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-between border border-hairline bg-paper px-5 text-xs uppercase tracking-[0.12em] text-charcoal transition-colors hover:border-charcoal"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-bronze-deep" strokeWidth={1.5} />
                Google Business Profile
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

          <div className="mt-10 border-t border-hairline pt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
              Service Areas
            </p>
            <div className="mt-5 divide-y divide-hairline border-y border-hairline">
              {SITE_CONFIG.serviceAreas.map((area) => (
                <div key={area.name} className="py-3.5">
                  <h3 className="font-serif text-xl text-charcoal">{area.name}</h3>
                  <p className="mt-0.5 text-[13px] text-graphite">{area.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
