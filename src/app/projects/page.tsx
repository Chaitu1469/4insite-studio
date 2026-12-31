import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { getAllProjects } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies — Interior Design Vijayawada",
  description:
    "Explore 4Insite Studio case studies across 3BHK minimalist apartments, modular kitchens, duplex villas, Kanchipuram silk showrooms, hospitals, and coastal hospitality spaces in Andhra Pradesh.",
  alternates: { canonical: "/projects" },
};

export const revalidate = 3600;

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <main className="mx-auto max-w-[1440px] px-5 pb-24 pt-32 sm:px-8 lg:px-14 lg:pb-32 lg:pt-40">
      <header className="mb-14 grid gap-8 border-b border-hairline pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-bronze-deep">
            Portfolio Archive · {projects.length} Case Studies
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.6rem)] font-light leading-[1.02] tracking-[-0.025em] text-charcoal">
            Spaces shaped with restraint & execution clarity.
          </h1>
        </div>
        <p className="text-[15px] leading-relaxed text-graphite lg:col-span-4">
          Each case study documents the original client brief, carpet area, structural
          constraints, tactile material palette, interactive floor plan, and final
          executed outcome across Vijayawada and Andhra Pradesh.
        </p>
      </header>

      <PortfolioGrid projects={projects} />
    </main>
  );
}
