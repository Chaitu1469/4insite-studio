"use client";

import { useCallback, useRef, useState } from "react";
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
  const [position, setPosition] = useState(46);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const current = items[selectedIndex] ?? items[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow left mouse or any touch/pen pointer and block accidental page text selection
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.preventDefault();
    window.getSelection()?.removeAllRanges();
    document.body.style.userSelect = "none";
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging && e.pointerType === "mouse") return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId) && !dragging) return;
    e.preventDefault();
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    document.body.style.userSelect = "";
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  if (!current) return null;

  return (
    <div>
      {items.length > 1 ? (
        <div className="mb-6 flex flex-wrap items-center gap-2.5 sm:mb-7 sm:gap-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setPosition(46);
              }}
              className={cn(
                "min-h-[42px] border px-4 text-[11px] uppercase tracking-[0.12em] transition-colors sm:px-5 sm:text-xs",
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

      {/* Direct pointer/touch-capture comparison frame — zero scroll-library interference */}
      <div
        ref={frameRef}
        data-compare-slider="true"
        data-lenis-prevent="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${current.beforeLabel} and ${current.afterLabel}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        style={{ touchAction: "none" }}
        className={cn(
          "relative aspect-[4/3] w-full select-none overflow-hidden border border-hairline bg-stone focus-visible:outline-offset-4",
          dragging ? "cursor-grabbing" : "cursor-ew-resize"
        )}
      >
        {/* Base Layer: Executed Space (Right / Full) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.afterSrc}
          alt={current.afterAlt}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Clipped Layer: Spatial Draft / Before (Left side revealed by position %) */}
        <div
          aria-hidden="true"
          style={{
            clipPath: `inset(0 ${100 - position}% 0 0)`,
          }}
          className="pointer-events-none absolute inset-0 will-change-[clip-path]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.beforeSrc}
            alt={current.beforeAlt}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Crisp Vertical Divider & High-Contrast Drag Handle */}
        <div
          aria-hidden="true"
          style={{ left: `${position}%` }}
          className="pointer-events-none absolute inset-y-0 z-10 flex -translate-x-1/2 flex-col items-center justify-center"
        >
          <div className="w-[1.5px] flex-1 bg-alabaster/95 shadow-[0_0_8px_rgba(28,27,25,0.35)]" />
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-charcoal/40 bg-alabaster text-charcoal shadow-[0_6px_24px_rgba(28,27,25,0.28)] transition-transform duration-150 sm:h-12 sm:w-12",
              dragging && "scale-110"
            )}
          >
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.8} />
          </div>
          <div className="w-[1.5px] flex-1 bg-alabaster/95 shadow-[0_0_8px_rgba(28,27,25,0.35)]" />
        </div>

        {/* Minimalist corner state labels */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 border border-charcoal/15 bg-alabaster/95 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-charcoal shadow-sm backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
          {current.beforeLabel}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 z-20 border border-alabaster/20 bg-charcoal/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-alabaster shadow-sm backdrop-blur-sm sm:right-4 sm:top-4 sm:px-3 sm:py-1.5 sm:text-[10px]">
          {current.afterLabel}
        </div>
      </div>

      {/* Tactile One-Thumb Mobile Scrubber & Instant View Toggles */}
      <div
        data-compare-slider="true"
        data-lenis-prevent="true"
        className="mt-4 flex flex-col gap-3 border-b border-hairline pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      >
        <div className="flex flex-1 items-center gap-3">
          <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted sm:inline">
            Executed
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(position)}
            onChange={(e) => setPosition(Number(e.target.value))}
            aria-label={`Slide comparison between ${current.beforeLabel} and ${current.afterLabel}`}
            className="arch-range flex-1"
          />
          <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted sm:inline">
            Draft
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 sm:flex sm:shrink-0 sm:gap-2">
          {[
            { label: "Executed", value: 4 },
            { label: "50 / 50", value: 50 },
            { label: "Draft", value: 96 },
          ].map((preset) => {
            const active = Math.abs(position - preset.value) < 12;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setPosition(preset.value)}
                className={cn(
                  "min-h-[38px] border px-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  active
                    ? "border-charcoal bg-charcoal text-alabaster"
                    : "border-hairline bg-paper text-graphite hover:border-charcoal"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3.5 flex flex-col justify-between gap-2 text-[13px] text-graphite sm:flex-row sm:items-center">
        <p className="max-w-2xl leading-relaxed">{current.caption}</p>
        <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          <span className="sm:hidden">Swipe photo or use bar above</span>
          <span className="hidden sm:inline">Drag photo or use arrow keys ← →</span>
        </p>
      </div>
    </div>
  );
}
