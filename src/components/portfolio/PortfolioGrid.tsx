"use client";

import * as Tabs from "@radix-ui/react-tabs";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES } from "@/data/projects";
import type { ProjectCaseStudy, ProjectCategory } from "@/types/studio";
import { cn, formatSqFt } from "@/lib/utils";

interface PortfolioGridProps {
  projects: ProjectCaseStudy[];
  showAllHeading?: boolean;
  limit?: number;
}

const ASYMMETRIC_CLASSES = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-20",
  "lg:col-span-5",
  "lg:col-span-7 lg:-mt-8",
  "lg:col-span-6",
  "lg:col-span-6 lg:mt-16",
  "lg:col-span-8",
  "lg:col-span-4 lg:mt-14",
];

const ASPECT_CLASSES: Record<ProjectCaseStudy["gridSpan"], string> = {
  wide: "aspect-[16/10]",
  portrait: "aspect-[3/4]",
  tall: "aspect-[4/5]",
  standard: "aspect-[4/3]",
};

export function PortfolioGrid({ projects, limit }: PortfolioGridProps) {
  const [activeTab, setActiveTab] = useState<ProjectCategory | "all">("all");

  const filtered =
    activeTab === "all"
      ? limit
        ? projects.slice(0, limit)
        : projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <Tabs.Root
      value={activeTab}
      onValueChange={(v) => setActiveTab(v as ProjectCategory | "all")}
    >
      {/* Editorial minimalist category filter */}
      <div className="mb-12 overflow-x-auto border-b border-hairline pb-px lg:mb-16">
        <Tabs.List
          aria-label="Filter projects by category"
          className="flex min-w-max items-center gap-7 sm:gap-10"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat.id === "all"
                ? projects.length
                : projects.filter((p) => p.category === cat.id).length;
            const active = activeTab === cat.id;
            return (
              <Tabs.Trigger
                key={cat.id}
                value={cat.id}
                className={cn(
                  "relative pb-4 text-[13px] tracking-[0.04em] transition-colors focus-visible:outline-offset-0",
                  active ? "text-charcoal font-medium" : "text-muted hover:text-charcoal"
                )}
              >
                <span>{cat.label}</span>
                <sup className="ml-1 font-mono text-[9.5px] opacity-70">{count}</sup>
                {active ? (
                  <motion.span
                    layoutId="portfolio-tab-rule"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-charcoal"
                  />
                ) : null}
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>
      </div>

      {/* Staggered asymmetric editorial gallery */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-20">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => {
            const colClass =
              activeTab === "all"
                ? ASYMMETRIC_CLASSES[index % ASYMMETRIC_CLASSES.length]
                : index % 2 === 0
                  ? "lg:col-span-7"
                  : "lg:col-span-5 lg:mt-14";

            return (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn("group flex flex-col", colClass)}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block overflow-hidden bg-stone focus-visible:outline-offset-4"
                >
                  <div className={cn("relative w-full overflow-hidden", ASPECT_CLASSES[project.gridSpan])}>
                    <Image
                      src={project.heroImage}
                      alt={project.heroAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                    />
                  </div>
                </Link>

                <div className="mt-5 flex items-start justify-between gap-4 border-t border-hairline pt-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {String(index + 1).padStart(2, "0")} · {project.categoryLabel} · {project.location}
                    </p>
                    <h3 className="mt-2 font-serif text-[1.65rem] font-normal leading-[1.15] tracking-[-0.015em] text-charcoal sm:text-[1.85rem]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-bronze-deep"
                      >
                        {project.shortTitle}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-graphite">
                      {formatSqFt(project.floorAreaSqFt)} · {project.neighborhood} ·{" "}
                      {project.durationWeeks} weeks
                    </p>
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View case study: ${project.title}`}
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center border border-hairline text-charcoal transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-alabaster"
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.4} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </Tabs.Root>
  );
}
