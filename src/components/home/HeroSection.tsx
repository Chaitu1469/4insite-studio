"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { motion } from "motion/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const [motionPaused, setMotionPaused] = useState(false);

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
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-charcoal text-alabaster"
    >
      {/* Full-bleed architectural hero image — eager, LCP fetchPriority="high" */}
      <div
        ref={mediaRef}
        className="absolute inset-0 -bottom-16 will-change-transform"
      >
        <div
          className="hero-light-drift relative h-full w-full"
          data-paused={motionPaused ? "true" : "false"}
        >
          <Image
            src="/images/hero-3bhk-living-vijayawada.jpg"
            alt="Sunlit 3 BHK minimalist luxury apartment living room in Vijayawada designed by 4Insite Studio with fluted smoked teak wall and travertine coffee table"
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={88}
            className="object-cover object-[68%_center]"
          />
        </div>
      </div>

      {/* Restrained architectural gradient scrim for high legibility without muddying photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/88 via-charcoal/32 to-charcoal/42"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-charcoal/74 via-charcoal/28 to-transparent"
      />

      {/* Ambient motion Pause/Play control (WCAG 2.2.2) */}
      <button
        type="button"
        onClick={() => setMotionPaused((prev) => !prev)}
        aria-label={motionPaused ? "Play subtle hero motion" : "Pause subtle hero motion"}
        className="absolute right-5 top-24 z-20 inline-flex h-10 w-10 items-center justify-center border border-alabaster/30 bg-charcoal/30 text-alabaster/90 backdrop-blur-sm transition-colors hover:bg-alabaster hover:text-charcoal sm:right-8 lg:right-14"
      >
        {motionPaused ? (
          <Play className="h-3.5 w-3.5" strokeWidth={1.6} />
        ) : (
          <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
        )}
      </button>

      {/* Hero Editorial Typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-28 pt-36 sm:px-8 sm:pb-20 lg:px-14 lg:pb-24">
        <motion.p
          initial={{ opacity: 0.9, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-alabaster/90"
        >
          Vijayawada · Amaravati · Guntur · Chirala · Hyderabad
        </motion.p>

        <motion.h1
          initial={{ opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 max-w-[16ch] font-serif text-[clamp(2.85rem,6.6vw,5.8rem)] font-light leading-[0.98] tracking-[-0.025em] text-alabaster"
        >
          Quiet interiors shaped for living.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.92, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-[15px] leading-relaxed text-alabaster/92 sm:text-base"
        >
          We design and execute bespoke 3BHK homes, modular kitchens, retail showrooms,
          clinics, and hospitality spaces — pairing SV Architects structural discipline
          with warm natural materials.
        </motion.p>

        <motion.div
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7"
        >
          <Link
            href="/estimate"
            className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-alabaster px-7 text-[12px] font-medium uppercase tracking-[0.14em] text-charcoal transition-colors duration-300 hover:bg-stone"
          >
            <span>Estimate Your Project</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link
            href="/projects"
            className="editorial-link w-fit py-2 text-[13px] font-medium tracking-[0.06em] text-alabaster hover:text-alabaster/85"
          >
            <span>Explore Selected Works</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </motion.div>
      </div>

      {/* Subtle architectural datum strip at bottom edge */}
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
