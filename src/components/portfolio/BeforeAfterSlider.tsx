"use client";

import { useState } from "react";
import {
  ReactCompareSlider,
  ReactCompareSliderHandle,
  ReactCompareSliderImage,
} from "react-compare-slider";
import { MoveHorizontal } from "lucide-react";
import type { ComparePair } from "@/types/studio";
import { cn } from "@/lib/utils";

interface BeforeAfterItem extends ComparePair {
  id: string;
  tabLabel: string;
  locationLabel: string;
}

interface BeforeAfterSliderProps {
  items: BeforeAfterItem[];
}

export function BeforeAfterSlider({ items }: BeforeAfterSliderProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = items[selectedIndex] ?? items[0];

  if (!current) return null;

  return (
    <div>
      {items.length > 1 ? (
        <div className="mb-7 flex flex-wrap items-center gap-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "min-h-[42px] border px-5 text-xs uppercase tracking-[0.12em] transition-colors",
                idx === selectedIndex
                  ? "border-charcoal bg-charcoal text-alabaster"
                  : "border-hairline bg-paper text-graphite hover:border-charcoal"
              )}
            >
              {item.tabLabel}
            </button>
          ))}
          <span className="ml-auto hidden font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted sm:inline">
            {current.locationLabel}
          </span>
        </div>
      ) : null}

      <div className="relative overflow-hidden border border-hairline bg-stone">
        <div className="relative aspect-[4/3] w-full">
          <ReactCompareSlider
            key={current.id}
            defaultPosition={46}
            changePositionOnHover={false}
            itemOne={
              <ReactCompareSliderImage
                src={current.beforeSrc}
                alt={current.beforeAlt}
                style={{ objectFit: "cover" }}
              />
            }
            itemTwo={
              <ReactCompareSliderImage
                src={current.afterSrc}
                alt={current.afterAlt}
                style={{ objectFit: "cover" }}
              />
            }
            handle={
              <ReactCompareSliderHandle
                buttonStyle={{
                  backdropFilter: "blur(6px)",
                  background: "rgba(246, 244, 239, 0.94)",
                  border: "1px solid rgba(28, 27, 25, 0.35)",
                  color: "#1C1B19",
                  width: 48,
                  height: 48,
                  boxShadow: "0 6px 24px rgba(28,27,25,0.18)",
                }}
                linesStyle={{
                  width: 1.5,
                  background: "rgba(246, 244, 239, 0.92)",
                  boxShadow: "0 0 8px rgba(28,27,25,0.22)",
                }}
              >
                <MoveHorizontal className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </ReactCompareSliderHandle>
            }
            style={{ width: "100%", height: "100%" }}
            aria-label={`Drag to compare ${current.beforeLabel} and ${current.afterLabel}`}
          />
        </div>

        {/* Minimalist corner state labels */}
        <div className="pointer-events-none absolute left-4 top-4 bg-alabaster/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-charcoal backdrop-blur-sm">
          {current.beforeLabel}
        </div>
        <div className="pointer-events-none absolute right-4 top-4 bg-charcoal/88 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-alabaster backdrop-blur-sm">
          {current.afterLabel}
        </div>
      </div>

      <div className="mt-4 flex flex-col justify-between gap-2 text-[13px] text-graphite sm:flex-row sm:items-center">
        <p className="max-w-2xl leading-relaxed">{current.caption}</p>
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          Drag or use arrow keys ← →
        </p>
      </div>
    </div>
  );
}
