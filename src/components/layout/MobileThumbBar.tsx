"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export function MobileThumbBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    /* Floating luxury mobile pill dock — ergonomic one-thumb actions with generous safe-area clearance */
    <nav
      aria-label="Quick contact actions"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(0.9rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="pointer-events-auto grid w-full max-w-[390px] grid-cols-3 items-center gap-1 rounded-full border border-alabaster/16 bg-charcoal/94 p-1.5 text-alabaster shadow-[0_14px_40px_rgba(28,27,25,0.34)] backdrop-blur-xl">
        <a
          href={`tel:${SITE_CONFIG.phonePrimary}`}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full text-[11px] font-medium tracking-[0.06em] text-alabaster/90 transition-colors active:bg-alabaster/12"
        >
          <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl(
            "Hello 4Insite Studio, I would like to discuss my interior design project."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-sage text-[11px] font-medium tracking-[0.06em] text-alabaster transition-opacity active:opacity-90"
        >
          <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact#consult"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full text-[11px] font-medium tracking-[0.06em] text-alabaster/90 transition-colors active:bg-alabaster/12"
        >
          <CalendarCheck2 className="h-3.5 w-3.5" strokeWidth={1.6} />
          <span>Consult</span>
        </Link>
      </div>
    </nav>
  );
}
