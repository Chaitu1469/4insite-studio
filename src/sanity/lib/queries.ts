export const ALL_PROJECTS_QUERY = `*[_type == "project"] | order(featured desc, year desc) {
  "slug": slug.current,
  title,
  shortTitle,
  seoTitle,
  seoDescription,
  category,
  categoryLabel,
  location,
  neighborhood,
  year,
  floorAreaSqFt,
  durationWeeks,
  clientType,
  featured,
  gridSpan,
  heroImage,
  "heroAlt": heroImage.alt,
  brief,
  constraints,
  outcome,
  comparePair,
  materialBoardImage,
  materialSwatches,
  gallery
}`;

export const REVIEWS_QUERY = `*[_type == "review"] | order(_createdAt desc) {
  "id": _id,
  clientLabel,
  projectType,
  location,
  quote,
  year,
  verifiedSource
}`;
