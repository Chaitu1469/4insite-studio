import Image from "next/image";
import type { MaterialSwatch } from "@/types/studio";

interface MaterialBoardSectionProps {
  boardImage?: string;
  boardAlt?: string;
  swatches: MaterialSwatch[];
}

export function MaterialBoardSection({
  boardImage,
  boardAlt,
  swatches,
}: MaterialBoardSectionProps) {
  return (
    <section className="py-14 sm:py-16 lg:py-24">
      <div className="mb-8 sm:mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          Tactile Specification
        </p>
        <h2 className="mt-2 font-serif text-3xl font-light tracking-[-0.02em] text-charcoal sm:text-4xl">
          Material Palette & Finish Board
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="overflow-hidden border border-hairline bg-stone lg:col-span-6">
          {boardImage ? (
            <>
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={boardImage}
                  alt={boardAlt || "Flat-lay interior material sample board"}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
              <p className="border-t border-hairline px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Flat-lay material study curated in natural daylight prior to fabrication
              </p>
            </>
          ) : (
            /* Custom architectural physical sample tray unique to this project */
            <div className="bg-paper p-5 sm:p-7">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {swatches.slice(0, 6).map((swatch, idx) => (
                  <div
                    key={swatch.name}
                    className={
                      idx === 0 && swatches.length % 2 === 1
                        ? "col-span-2 flex flex-col justify-between border border-charcoal/12 p-4 sm:p-5"
                        : "flex min-h-[126px] flex-col justify-between border border-charcoal/12 p-4 sm:min-h-[146px] sm:p-5"
                    }
                    style={{
                      backgroundColor: swatch.colorHex,
                      backgroundImage:
                        "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0.06) 100%)",
                    }}
                  >
                    <span className="inline-flex w-fit bg-alabaster/88 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-charcoal">
                      0{idx + 1} · {swatch.finish}
                    </span>
                    <span className="inline-flex w-fit bg-alabaster/92 px-2.5 py-1 font-serif text-[15px] leading-tight text-charcoal sm:text-base">
                      {swatch.name}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-5 border-t border-hairline pt-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Project-specific sample palette · Physical swatches presented on site
              </p>
            </div>
          )}
        </div>

        <div className="divide-y divide-hairline border-y border-hairline lg:col-span-6">
          {swatches.map((swatch, idx) => (
            <div key={swatch.name} className="flex items-start gap-4 py-4 sm:gap-5 sm:py-5">
              <div
                aria-hidden="true"
                className="h-11 w-11 shrink-0 border border-charcoal/15 sm:h-12 sm:w-12"
                style={{ backgroundColor: swatch.colorHex }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-normal text-charcoal sm:text-xl">
                    {swatch.name}
                  </h3>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted sm:text-[10px]">
                    {String(idx + 1).padStart(2, "0")} · {swatch.finish}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] font-medium text-bronze-deep sm:text-[13px]">
                  {swatch.material}
                </p>
                <p className="mt-1 text-[13px] leading-relaxed text-graphite sm:text-[13.5px]">
                  {swatch.application}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
