export type ProjectCategory =
  | "residential"
  | "modular-kitchens"
  | "commercial-retail"
  | "hospitality";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  roomLabel: string;
  aspect: "landscape" | "portrait" | "square" | "wide";
}

export interface MaterialSwatch {
  name: string;
  material: string;
  finish: string;
  application: string;
  colorHex: string;
  originNote?: string;
}

export interface FloorPlanRoom {
  id: string;
  pinNumber: string;
  name: string;
  areaLabel: string;
  xPercent: number;
  yPercent: number;
  rect: { x: number; y: number; w: number; h: number };
  summary: string;
  linkedImageId: string;
}

export interface ComparePair {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  seoDescription: string;
  category: ProjectCategory;
  categoryLabel: string;
  location: string;
  neighborhood: string;
  year: string;
  floorAreaSqFt: number;
  durationWeeks: number;
  clientType: string;
  featured: boolean;
  gridSpan: "tall" | "wide" | "standard" | "portrait";
  heroImage: string;
  heroAlt: string;
  brief: string;
  constraints: string[];
  outcome: string;
  metrics: { label: string; value: string }[];
  gallery: GalleryImage[];
  comparePair?: ComparePair;
  materialBoardImage?: string;
  materialBoardAlt?: string;
  materialSwatches: MaterialSwatch[];
  floorPlanTitle: string;
  floorPlanSubtitle: string;
  floorPlanViewBox: string;
  floorPlanRooms: FloorPlanRoom[];
}

export interface ClientReview {
  id: string;
  clientLabel: string;
  projectType: string;
  location: string;
  quote: string;
  year: string;
  verifiedSource?: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}
