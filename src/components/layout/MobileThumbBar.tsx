"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export function MobileThumbBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <>
      {/* Mobile-first one-thumb fixed action bar */}
      <nav
        aria-label="Quick contact actions"
        className="safe-pb fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-alabaster/95 px-3 pt-2.5 backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${SITE_CONFIG.phonePrimary}`}
            className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 border border-charcoal/20 bg-paper text-charcoal active:bg-stone"
          >
            <Phone className="h-4 w-4" strokeWidth={1.6} />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em]">Call</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              "Hello 4Insite Studio, I would like to discuss my home or commercial interior project."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 bg-sage text-alabaster active:opacity-90"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em]">WhatsApp</span>
          </a>
          <Link
            href="/estimate"
            className="flex min-h-[46px] flex-col items-center justify-center gap-0.5 bg-charcoal text-alabaster active:bg-bronze-deep"
          >
            <Calculator className="h-4 w-4" strokeWidth={1.6} />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em]">Estimate</span>
          </Link>
        </div>
      </nav>

      {/* Subtle desktop floating quick-connect */}
      <div className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 md:flex">
        <a
          href={`tel:${SITE_CONFIG.phonePrimary}`}
          aria-label={`Call ${SITE_CONFIG.phonePrimaryDisplay}`}
          className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-paper/95 text-charcoal shadow-sm backdrop-blur-md transition-colors hover:border-charcoal hover:bg-charcoal hover:text-alabaster"
        >
          <Phone className="h-4 w-4" strokeWidth={1.5} />
        </a>
        <a
          href={buildWhatsAppUrl(
            "Hello 4Insite Studio, I would like to book a design consultation."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 border border-sage/30 bg-sage px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-alabaster shadow-sm transition-colors hover:bg-charcoal hover:border-charcoal"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
