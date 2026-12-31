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
    /* Mobile-first one-thumb fixed action bar (desktop keeps Call & WhatsApp in the sticky header with zero content overlap) */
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
  );
}
