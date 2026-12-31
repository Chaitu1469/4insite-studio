"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { buildWhatsAppUrl } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced || !mediaRef.current || !sectionRef.current) return;

      gsap.to(mediaRef.current, {
        yPercent: 9,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92svh] w-full flex-col justify-end overflow-hidden bg-charcoal text-alabaster sm:min-h-[100svh] lg:min-h-[min(100svh,880px)] lg:max-h-[960px]"
    >
      {/* Full-bleed architectural hero image — eager LCP, gentle finite ambient settle (no button needed) */}
      <div
        ref={mediaRef}
        className="absolute inset-0 -bottom-14 will-change-transform"
      >
        <div className="hero-light-settle relative h-full w-full">
          <Image
            src="/images/hero-3bhk-living-vijayawada.webp"
            alt="Sunlit 3 BHK minimalist luxury apartment living room in Vijayawada designed by 4Insite Studio with fluted smoked teak wall and travertine coffee table"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[74%_42%] sm:object-[68%_center] lg:object-center"
          />
        </div>
      </div>

      {/* Balanced gradient scrim: reveals sunlit sofa/balcony clearly on mobile upper half */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/35 to-charcoal/36 sm:from-charcoal/85 sm:via-charcoal/28 sm:to-charcoal/38"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-charcoal/70 via-charcoal/22 to-transparent sm:block"
      />

      {/* Editorial Typography anchored cleanly above mobile floating dock & fitting short laptops cleanly */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-28 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-14 lg:pb-16">
        <motion.p
          initial={{ opacity: 0.92, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/88 sm:text-[10.5px] sm:tracking-[0.26em]"
        >
          Vijayawada · Amaravati · Guntur · Chirala · Hyderabad
        </motion.p>

        <motion.h1
          initial={{ opacity: 0.94, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-[14ch] font-serif text-[clamp(2.85rem,11.5vw,5.4rem)] font-light leading-[0.95] tracking-[-0.025em] text-alabaster sm:mt-5 sm:max-w-[16ch] lg:text-[clamp(3.6rem,5.4vw,5.3rem)] lg:leading-[0.98]"
        >
          Quiet interiors shaped for living.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.94, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-lg text-[14.5px] leading-[1.6] text-alabaster/90 sm:mt-6 sm:max-w-xl sm:text-base sm:leading-relaxed"
        >
          Bespoke 3BHK homes, modular kitchens, retail galleries, and hospitality spaces
          by <strong className="font-medium text-alabaster">SV Architects</strong>.
        </motion.p>

        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-7"
        >
          <a
            href={buildWhatsAppUrl(
              "Hello 4Insite Studio, I would like to book a design consultation for my space."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-alabaster px-7 text-[11.5px] font-medium uppercase tracking-[0.14em] text-charcoal transition-colors duration-300 hover:bg-stone sm:text-[12px]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
            <span>Book a Consultation</span>
          </a>
          <Link
            href="/projects"
            className="editorial-link w-fit self-center py-2 text-[13px] font-medium tracking-[0.06em] text-alabaster hover:text-alabaster/85 sm:self-auto"
          >
            <span>Explore Selected Works</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </motion.div>
      </div>

      {/* Subtle architectural datum strip at bottom edge (desktop) */}
      <div className="relative z-10 hidden border-t border-alabaster/16 sm:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-alabaster/70 lg:px-14">
          <span>4Insite Studio — by SV Architects</span>
          <span>50+ Homes Transformed · 3BHK Specialists</span>
          <span>Scroll to Gallery ↓</span>
        </div>
      </div>
    </section>
  );
}
