"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { GalleryImage } from "@/types/studio";
import { cn } from "@/lib/utils";

interface ProjectGalleryLightboxProps {
  images: GalleryImage[];
}

export function ProjectGalleryLightbox({ images }: ProjectGalleryLightboxProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const current = openIndex !== null ? images[openIndex] : null;
  const goPrev = () =>
    setOpenIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  const goNext = () =>
    setOpenIndex((prev) => (prev === null ? null : (prev + 1) % images.length));

  return (
    <section className="py-16 lg:py-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Executed Photographs
          </p>
          <h2 className="mt-2 font-serif text-3xl font-light tracking-[-0.02em] text-charcoal sm:text-4xl">
            Room-by-Room Archive
          </h2>
        </div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted">
          Tap any plate to inspect full screen
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-12">
        {images.map((img, idx) => {
          const isPortrait = img.aspect === "portrait";
          const isWide = img.aspect === "wide";
          const spanClass = isWide
            ? "md:col-span-12"
            : isPortrait
              ? "md:col-span-5"
              : "md:col-span-7";
          const ratioClass = isWide
            ? "aspect-[16/9]"
            : isPortrait
              ? "aspect-[3/4]"
              : "aspect-[4/3]";

          return (
            <figure
              key={img.id}
              id={`room-photo-${img.id}`}
              className={cn("scroll-mt-28", spanClass)}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(idx)}
                className="group relative block w-full overflow-hidden bg-stone text-left focus-visible:outline-offset-4"
                aria-label={`Open full-screen photo: ${img.roomLabel}`}
              >
                <div className={cn("relative w-full overflow-hidden", ratioClass)}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    loading="lazy"
                    sizes={isWide ? "100vw" : "(max-width: 768px) 100vw, 60vw"}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center bg-alabaster/90 text-charcoal opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </button>
              <figcaption className="mt-4 flex flex-col justify-between gap-1 border-t border-hairline pt-3 sm:flex-row sm:items-baseline">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-deep">
                  {img.roomLabel}
                </span>
                <span className="max-w-lg text-[13.5px] leading-relaxed text-graphite">
                  {img.caption}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Radix UI Lightbox */}
      <Dialog.Root
        open={openIndex !== null}
        onOpenChange={(open) => {
          if (!open) setOpenIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/92 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed inset-0 z-50 flex flex-col justify-between p-5 text-alabaster focus:outline-none sm:p-8"
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") goPrev();
              if (e.key === "ArrowRight") goNext();
            }}
          >
            <div className="flex items-center justify-between">
              <Dialog.Title className="font-mono text-[11px] uppercase tracking-[0.2em] text-alabaster/80">
                {current ? current.roomLabel : "Gallery"}
              </Dialog.Title>
              <div className="flex items-center gap-4">
                {openIndex !== null ? (
                  <span className="font-mono text-[11px] text-alabaster/65">
                    {openIndex + 1} / {images.length}
                  </span>
                ) : null}
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    className="inline-flex h-11 w-11 items-center justify-center border border-alabaster/25 hover:bg-alabaster hover:text-charcoal transition-colors"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </Dialog.Close>
              </div>
            </div>

            {current ? (
              <div className="relative my-4 flex-1">
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            ) : null}

            <div className="flex flex-col items-center justify-between gap-4 border-t border-alabaster/15 pt-4 sm:flex-row">
              <p className="max-w-2xl text-center text-sm text-alabaster/82 sm:text-left">
                {current?.caption}
              </p>
              {images.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photograph"
                    className="inline-flex h-11 w-11 items-center justify-center border border-alabaster/25 hover:bg-alabaster hover:text-charcoal transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photograph"
                    className="inline-flex h-11 w-11 items-center justify-center border border-alabaster/25 hover:bg-alabaster hover:text-charcoal transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
