import Link from "next/link";
import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark, InstagramIcon } from "@/components/ui/BrandMark";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="border-t border-hairline bg-stone text-charcoal pb-28 md:pb-0">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Studio Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div>
                <p className="font-serif text-2xl leading-none tracking-[-0.02em]">
                  {SITE_CONFIG.name}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {SITE_CONFIG.subtitle}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-graphite">
              Architectural interiors, modular kitchens, retail galleries, and hospitality spaces
              shaped with quiet restraint across Vijayawada, Amaravati, Guntur, Chirala, and
              Hyderabad.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:${SITE_CONFIG.phonePrimary}`}
                className="inline-flex min-h-[44px] items-center gap-2 border border-charcoal/25 px-4 text-xs uppercase tracking-[0.12em] transition-colors hover:border-charcoal hover:bg-charcoal hover:text-alabaster"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                {SITE_CONFIG.phonePrimaryDisplay}
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello 4Insite Studio, I would like to schedule a consultation."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 bg-charcoal px-4 text-xs uppercase tracking-[0.12em] text-alabaster transition-colors hover:bg-bronze-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                WhatsApp Studio
              </a>
            </div>
          </div>

          {/* Index */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Directory
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-graphite">
                <li>
                  <Link href="/" className="hover:text-charcoal transition-colors">
                    Homepage
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-charcoal transition-colors">
                    Selected Works
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-charcoal transition-colors">
                    Studio & Process
                  </Link>
                </li>
                <li>
                  <Link href="/contact#consult" className="hover:text-charcoal transition-colors">
                    Book Consultation
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-charcoal transition-colors">
                    Contact Studio
                  </Link>
                </li>
                <li>
                  <Link href="/studio" className="hover:text-charcoal transition-colors">
                    Sanity CMS
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Service Areas
              </h2>
              <ul className="mt-5 space-y-2.5 text-sm text-graphite">
                {SITE_CONFIG.serviceAreas.map((area) => (
                  <li key={area.name}>{area.name}</li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Studio Address
              </h2>
              <address className="mt-5 not-italic text-sm leading-relaxed text-graphite">
                {SITE_CONFIG.address.line1}
                <br />
                {SITE_CONFIG.address.locality}, {SITE_CONFIG.address.city}
                <br />
                {SITE_CONFIG.address.state} {SITE_CONFIG.address.postalCode}
              </address>
              <p className="mt-3 font-mono text-[11px] text-muted">
                Alt: {SITE_CONFIG.phoneSecondaryDisplay}
              </p>
              <div className="mt-5 flex flex-col gap-2.5 text-xs tracking-[0.06em]">
                <a
                  href={SITE_CONFIG.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-charcoal hover:text-bronze-deep transition-colors"
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Google Business Profile
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-charcoal hover:text-bronze-deep transition-colors"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                  {SITE_CONFIG.instagramHandle}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-hairline pt-7 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Interior Architecture · Vijayawada · Andhra Pradesh
          </p>
        </div>
      </div>
    </footer>
  );
}
