import Image from "next/image";
import type { MaterialSwatch } from "@/types/studio";

interface MaterialBoardSectionProps {
  boardImage: string;
  boardAlt: string;
  swatches: MaterialSwatch[];
}

export function MaterialBoardSection({
  boardImage,
  boardAlt,
  swatches,
}: MaterialBoardSectionProps) {
  return (
    <section className="py-16 lg:py-24">
      <div className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          Tactile Specification
        </p>
        <h2 className="mt-2 font-serif text-3xl font-light tracking-[-0.02em] text-charcoal sm:text-4xl">
          Material Palette & Finish Board
        </h2>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="overflow-hidden border border-hairline bg-stone lg:col-span-6">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={boardImage}
              alt={boardAlt}
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
          <p className="border-t border-hairline px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Flat-lay material study curated in natural daylight prior to fabrication
          </p>
        </div>

        <div className="divide-y divide-hairline border-y border-hairline lg:col-span-6">
          {swatches.map((swatch, idx) => (
            <div key={swatch.name} className="flex items-start gap-5 py-5">
              <div
                aria-hidden="true"
                className="h-12 w-12 shrink-0 border border-charcoal/15"
                style={{ backgroundColor: swatch.colorHex }}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-xl font-normal text-charcoal">
                    {swatch.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {String(idx + 1).padStart(2, "0")} · {swatch.finish}
                  </span>
                </div>
                <p className="mt-1 text-[13px] font-medium text-bronze-deep">
                  {swatch.material}
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-graphite">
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
