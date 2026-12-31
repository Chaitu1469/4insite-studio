"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, Compass } from "lucide-react";
import type { FloorPlanRoom, GalleryImage } from "@/types/studio";
import { cn } from "@/lib/utils";

interface InteractiveFloorPlanProps {
  title: string;
  subtitle: string;
  viewBox: string;
  rooms: FloorPlanRoom[];
  gallery: GalleryImage[];
}

export function InteractiveFloorPlan({
  title,
  subtitle,
  viewBox,
  rooms,
  gallery,
}: InteractiveFloorPlanProps) {
  const [activeRoomId, setActiveRoomId] = useState(rooms[0]?.id ?? "");
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];
  const linkedImage =
    gallery.find((g) => g.id === activeRoom?.linkedImageId) ?? gallery[0];

  const handleJumpToGallery = (imgId: string) => {
    const el = document.getElementById(`room-photo-${imgId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  if (!activeRoom) return null;

  return (
    <div className="border-y border-hairline py-16 lg:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Interactive Spatial Plan
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-[-0.02em] text-charcoal sm:text-4xl">
            {title}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-graphite">{subtitle}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Monochrome architectural 2D floor plan with clickable hotspot pins */}
        <div className="relative overflow-hidden border border-hairline bg-paper p-4 sm:p-8 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span>Plan · Not to Scale</span>
            <span className="inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />N ↑
            </span>
          </div>

          <div className="relative w-full">
            <svg
              viewBox={viewBox}
              role="img"
              aria-label={`Interactive architectural floor plan: ${title}`}
              className="h-auto w-full select-none"
            >
              {/* Subtle drafting grid pattern */}
              <defs>
                <pattern
                  id="archGrid"
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="rgba(28,27,25,0.05)"
                    strokeWidth="0.7"
                  />
                </pattern>
              </defs>
              <rect x="0" y="0" width="100%" height="100%" fill="url(#archGrid)" />

              {/* Rooms with double architectural stroke aesthetic */}
              {rooms.map((room) => {
                const isActive = room.id === activeRoom.id;
                return (
                  <g
                    key={room.id}
                    className="cursor-pointer"
                    onClick={() => setActiveRoomId(room.id)}
                  >
                    <rect
                      x={room.rect.x}
                      y={room.rect.y}
                      width={room.rect.w}
                      height={room.rect.h}
                      fill={isActive ? "rgba(139, 111, 78, 0.14)" : "rgba(237, 233, 225, 0.45)"}
                      stroke={isActive ? "#6D5437" : "#1C1B19"}
                      strokeWidth={isActive ? 2.4 : 1.4}
                      className="transition-colors duration-300"
                    />
                    {/* Inner hairline setback */}
                    <rect
                      x={room.rect.x + 6}
                      y={room.rect.y + 6}
                      width={Math.max(0, room.rect.w - 12)}
                      height={Math.max(0, room.rect.h - 12)}
                      fill="none"
                      stroke="rgba(28,27,25,0.16)"
                      strokeWidth="0.8"
                      strokeDasharray={isActive ? "none" : "4 4"}
                    />
                    {/* Minimal room label inside plan */}
                    <text
                      x={room.rect.x + room.rect.w / 2}
                      y={room.rect.y + room.rect.h - 22}
                      textAnchor="middle"
                      fill="#45413B"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "10px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                      }}
                    >
                      {room.name}
                    </text>
                    <text
                      x={room.rect.x + room.rect.w / 2}
                      y={room.rect.y + room.rect.h - 9}
                      textAnchor="middle"
                      fill="#686259"
                      style={{
                        fontFamily: "var(--font-mono), monospace",
                        fontSize: "9px",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {room.areaLabel}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Accessible interactive button hotspots layered smoothly */}
            {rooms.map((room) => {
              const isActive = room.id === activeRoom.id;
              return (
                <button
                  key={`pin-${room.id}`}
                  type="button"
                  onClick={() => setActiveRoomId(room.id)}
                  aria-label={`Inspect ${room.name} (${room.areaLabel})`}
                  aria-pressed={isActive}
                  style={{
                    left: `${room.xPercent}%`,
                    top: `${room.yPercent}%`,
                  }}
                  className={cn(
                    "absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[11px] font-medium transition-all duration-300",
                    isActive
                      ? "z-20 scale-110 border-charcoal bg-charcoal text-alabaster shadow-lg"
                      : "z-10 border-charcoal/50 bg-alabaster text-charcoal hover:scale-105 hover:border-bronze hover:bg-bronze hover:text-alabaster"
                  )}
                >
                  {room.pinNumber}
                </button>
              );
            })}
          </div>

          {/* Mobile/Keyboard room selector pills */}
          <div className="mt-6 flex flex-wrap gap-2 border-t border-hairline pt-4">
            {rooms.map((room) => (
              <button
                key={`chip-${room.id}`}
                type="button"
                onClick={() => setActiveRoomId(room.id)}
                className={cn(
                  "min-h-[38px] border px-3 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  room.id === activeRoom.id
                    ? "border-charcoal bg-charcoal text-alabaster"
                    : "border-hairline text-graphite hover:border-charcoal"
                )}
              >
                {room.pinNumber} · {room.name}
              </button>
            ))}
          </div>
        </div>

        {/* Linked room photo preview */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoom.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              {linkedImage ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                  <Image
                    src={linkedImage.src}
                    alt={linkedImage.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              ) : null}

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-deep">
                  Pin {activeRoom.pinNumber} · {activeRoom.areaLabel}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-light text-charcoal">
                  {activeRoom.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                  {activeRoom.summary}
                </p>
                {linkedImage ? (
                  <button
                    type="button"
                    onClick={() => handleJumpToGallery(linkedImage.id)}
                    className="editorial-link mt-5 text-xs uppercase tracking-[0.12em] text-charcoal"
                  >
                    <span>Jump to room plate</span>
                    <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
