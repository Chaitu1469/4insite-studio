import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function StudioStoriesRail() {
  return (
    <section
      aria-label="Signature project highlights from 4Insite Studio"
      className="border-b border-hairline bg-alabaster py-6 sm:py-8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-muted sm:text-[10px]">
            Highlights · {SITE_CONFIG.instagramHandle}
          </p>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-bronze-deep hover:text-charcoal"
          >
            Instagram ↗
          </a>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-1 snap-x snap-mandatory sm:gap-6">
          {SITE_CONFIG.highlights.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex shrink-0 snap-start flex-col items-center gap-2 text-center focus-visible:outline-offset-4"
            >
              <span className="relative h-[68px] w-[68px] overflow-hidden rounded-full border border-bronze/40 p-[3px] transition-colors duration-300 group-hover:border-charcoal sm:h-[78px] sm:w-[78px]">
                <span className="relative block h-full w-full overflow-hidden rounded-full bg-stone">
                  <Image
                    src={item.image}
                    alt={`${item.label} interior design by 4Insite Studio`}
                    fill
                    loading="lazy"
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
              </span>
              <span className="max-w-[76px] truncate font-mono text-[9.5px] uppercase tracking-[0.1em] text-graphite transition-colors group-hover:text-charcoal">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
