import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { InteractiveFloorPlan } from "@/components/portfolio/InteractiveFloorPlan";
import { MaterialBoardSection } from "@/components/portfolio/MaterialBoardSection";
import { ProjectGalleryLightbox } from "@/components/portfolio/ProjectGalleryLightbox";
import { getAllProjects, getProjectBySlugData } from "@/lib/data-service";
import { getBreadcrumbJsonLd, getProjectJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl, formatSqFt } from "@/lib/utils";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlugData(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.seoTitle,
    description: project.seoDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.seoTitle,
      description: project.seoDescription,
      images: [{ url: project.heroImage, alt: project.heroAlt }],
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [allProjects, project] = await Promise.all([
    getAllProjects(),
    getProjectBySlugData(slug),
  ]);

  if (!project) notFound();

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  const jsonLd = getProjectJsonLd(project);
  const breadcrumbLd = getBreadcrumbJsonLd([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Projects", url: `${SITE_CONFIG.url}/projects` },
    { name: project.title, url: `${SITE_CONFIG.url}/projects/${project.slug}` },
  ]);

  return (
    <main className="pb-20 pt-24 lg:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      {/* Breadcrumb & Header */}
      <article className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-charcoal"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Selected Works
          </Link>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-bronze-deep">
            {project.categoryLabel} · {project.neighborhood}, {project.location}
          </p>
        </div>

        <header className="grid gap-10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-[clamp(2.4rem,5vw,4.5rem)] font-light leading-[1.03] tracking-[-0.025em] text-charcoal">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-graphite">
              {project.brief}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-muted">
                  {m.label}
                </dt>
                <dd className="mt-1 font-serif text-2xl text-charcoal">{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Hero Photograph — eager LCP candidate */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone sm:aspect-[16/9]">
          <Image
            src={project.heroImage}
            alt={project.heroAlt}
            fill
            priority
            fetchPriority="high"
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="object-cover"
          />
        </div>

        {/* Architectural Brief: Constraints & Outcome */}
        <section className="grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
              Site & Spatial Constraints
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-charcoal">
              What we solved on site
            </h2>
            <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
              {project.constraints.map((c, idx) => (
                <li key={c} className="flex gap-4 py-4 text-[14.5px] leading-relaxed text-graphite">
                  <span className="font-mono text-[10px] text-muted pt-1">
                    0{idx + 1}
                  </span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
              Executed Outcome
            </p>
            <h2 className="mt-2 font-serif text-3xl font-light text-charcoal">
              Quiet resolution across {formatSqFt(project.floorAreaSqFt)}
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-graphite">
              {project.outcome}
            </p>

            <div className="mt-9 flex flex-wrap gap-4 border-t border-hairline pt-7">
              <a
                href={buildWhatsAppUrl(
                  `Hello 4Insite Studio, I loved your "${project.title}" case study and want to discuss a similar project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2 bg-charcoal px-6 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:bg-bronze-deep"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                Discuss a Similar Space
              </a>
              <a
                href={`tel:${SITE_CONFIG.phonePrimary}`}
                className="inline-flex min-h-[48px] items-center gap-2 border border-charcoal/30 px-6 text-xs uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-charcoal"
              >
                Call Architects
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Before & After Slider (when transformation pair exists) */}
        {project.comparePair ? (
          <section className="border-t border-hairline py-16 lg:py-24">
            <div className="mb-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-deep">
                Interactive Comparison
              </p>
              <h2 className="mt-2 font-serif text-3xl font-light text-charcoal sm:text-4xl">
                Before & After Spatial Study
              </h2>
            </div>
            <BeforeAfterSlider
              items={[
                {
                  id: project.slug,
                  tabLabel: project.shortTitle,
                  locationLabel: `${project.neighborhood}, ${project.location}`,
                  ...project.comparePair,
                },
              ]}
            />
          </section>
        ) : null}

        {/* Interactive 2D Floor Plan with Clickable Pins */}
        <InteractiveFloorPlan
          title={project.floorPlanTitle}
          subtitle={project.floorPlanSubtitle}
          viewBox={project.floorPlanViewBox}
          rooms={project.floorPlanRooms}
          gallery={project.gallery}
        />

        {/* Flat-Lay Material Board & Swatches */}
        <MaterialBoardSection
          boardImage={project.materialBoardImage}
          boardAlt={project.materialBoardAlt}
          swatches={project.materialSwatches}
        />

        {/* Room-by-Room Gallery Lightbox */}
        <ProjectGalleryLightbox images={project.gallery} />

        {/* Next Project Navigation */}
        {nextProject && nextProject.slug !== project.slug ? (
          <nav
            aria-label="Next case study"
            className="mt-10 border-t border-hairline pt-12"
          >
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                  Next Case Study
                </p>
                <h2 className="mt-2 font-serif text-3xl font-light text-charcoal transition-colors group-hover:text-bronze-deep sm:text-5xl">
                  {nextProject.title}
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-charcoal">
                Read Dossier
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </nav>
        ) : null}
      </article>
    </main>
  );
}
