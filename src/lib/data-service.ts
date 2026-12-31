import { cache } from "react";
import { PROJECTS } from "@/data/projects";
import { CLIENT_REVIEWS } from "@/data/reviews";
import { sanityClient } from "@/sanity/lib/client";
import { urlForSanityImage } from "@/sanity/lib/image";
import { ALL_PROJECTS_QUERY, REVIEWS_QUERY } from "@/sanity/lib/queries";
import type { ClientReview, ProjectCaseStudy } from "@/types/studio";

export const getAllProjects = cache(async (): Promise<ProjectCaseStudy[]> => {
  if (!sanityClient) return PROJECTS;

  try {
    const docs = await sanityClient.fetch<Array<Record<string, unknown>>>(
      ALL_PROJECTS_QUERY,
      {},
      { next: { revalidate: 3600 } }
    );
    if (!docs || docs.length === 0) return PROJECTS;

    return docs.map((doc) => {
      const slug = String(doc.slug || "");
      const fallback = PROJECTS.find((p) => p.slug === slug) ?? PROJECTS[0];
      const heroUrl = urlForSanityImage(doc.heroImage) ?? fallback.heroImage;
      const boardUrl =
        urlForSanityImage(doc.materialBoardImage) ?? fallback.materialBoardImage;

      const cp = doc.comparePair as Record<string, unknown> | undefined;
      const beforeUrl = cp ? urlForSanityImage(cp.beforeImage) : null;
      const afterUrl = cp ? urlForSanityImage(cp.afterImage) : null;

      return {
        ...fallback,
        slug: slug || fallback.slug,
        title: String(doc.title || fallback.title),
        shortTitle: String(doc.shortTitle || doc.title || fallback.shortTitle),
        seoTitle: String(doc.seoTitle || doc.title || fallback.seoTitle),
        seoDescription: String(doc.seoDescription || fallback.seoDescription),
        category: (doc.category as ProjectCaseStudy["category"]) || fallback.category,
        categoryLabel: String(doc.categoryLabel || fallback.categoryLabel),
        location: String(doc.location || fallback.location),
        neighborhood: String(doc.neighborhood || fallback.neighborhood),
        year: String(doc.year || fallback.year),
        floorAreaSqFt: Number(doc.floorAreaSqFt || fallback.floorAreaSqFt),
        durationWeeks: Number(doc.durationWeeks || fallback.durationWeeks),
        clientType: String(doc.clientType || fallback.clientType),
        featured: Boolean(doc.featured ?? fallback.featured),
        gridSpan: (doc.gridSpan as ProjectCaseStudy["gridSpan"]) || fallback.gridSpan,
        heroImage: heroUrl,
        heroAlt: String(doc.heroAlt || fallback.heroAlt),
        brief: String(doc.brief || fallback.brief),
        constraints: Array.isArray(doc.constraints)
          ? (doc.constraints as string[])
          : fallback.constraints,
        outcome: String(doc.outcome || fallback.outcome),
        materialBoardImage: boardUrl,
        materialSwatches:
          Array.isArray(doc.materialSwatches) && doc.materialSwatches.length > 0
            ? (doc.materialSwatches as ProjectCaseStudy["materialSwatches"])
            : fallback.materialSwatches,
        comparePair:
          beforeUrl && afterUrl
            ? {
                beforeSrc: beforeUrl,
                beforeAlt: String(cp?.beforeLabel || "Before renovation"),
                beforeLabel: String(cp?.beforeLabel || "Bare Concrete Shell"),
                afterSrc: afterUrl,
                afterAlt: String(cp?.afterLabel || "After renovation"),
                afterLabel: String(cp?.afterLabel || "Executed Space"),
                caption: String(cp?.caption || ""),
              }
            : fallback.comparePair,
      };
    });
  } catch {
    return PROJECTS;
  }
});

export const getProjectBySlugData = cache(
  async (slug: string): Promise<ProjectCaseStudy | undefined> => {
    const all = await getAllProjects();
    return all.find((p) => p.slug === slug);
  }
);

export const getReviewsData = cache(async (): Promise<ClientReview[]> => {
  if (!sanityClient) return CLIENT_REVIEWS;

  try {
    const docs = await sanityClient.fetch<ClientReview[]>(
      REVIEWS_QUERY,
      {},
      { next: { revalidate: 3600 } }
    );
    return docs && docs.length > 0 ? docs : CLIENT_REVIEWS;
  } catch {
    return CLIENT_REVIEWS;
  }
});
