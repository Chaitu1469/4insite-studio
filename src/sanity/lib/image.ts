import { createImageUrlBuilder } from "@sanity/image-url";
import { isSanityConfigured, sanityDataset, sanityProjectId } from "../env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId: sanityProjectId, dataset: sanityDataset })
  : null;

export function urlForSanityImage(source: unknown): string | null {
  if (!builder || !source) return null;
  try {
    return builder.image(source).auto("format").fit("max").quality(82).url();
  } catch {
    return null;
  }
}
