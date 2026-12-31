import { z } from "zod";

export const PROPERTY_TYPES = [
  { id: "2bhk", label: "2 BHK Apartment", baseRate: 1150, defaultSqFt: 1150 },
  { id: "3bhk", label: "3 BHK Apartment", baseRate: 1250, defaultSqFt: 1750 },
  { id: "duplex-villa", label: "Duplex / Villa", baseRate: 1450, defaultSqFt: 3200 },
  { id: "modular-kitchen", label: "Modular Kitchen Only", baseRate: 1850, defaultSqFt: 240 },
  { id: "hospitality", label: "Restaurant / Café / Resort", baseRate: 1650, defaultSqFt: 2800 },
  { id: "commercial-retail", label: "Showroom / Clinic / Office", baseRate: 1400, defaultSqFt: 2200 },
] as const;

export const FINISH_TIERS = [
  {
    id: "essential",
    label: "Essential Quiet",
    multiplier: 1.0,
    note: "Clean matte laminates, BWR plywood, soft-close channels, recessed cove lighting.",
  },
  {
    id: "signature",
    label: "Signature Veneer & Stone",
    multiplier: 1.38,
    note: "Fluted teak/walnut veneer, HDHMR lacquer shutters, honed quartz, satin brass hardware.",
  },
  {
    id: "bespoke",
    label: "Bespoke Architectural",
    multiplier: 1.82,
    note: "Natural travertine, hand-trowelled limewash plaster, carved Burma teak, custom curation.",
  },
] as const;

export const SCOPE_ADDONS = [
  { id: "false-ceiling", label: "False Ceiling & Architectural Lighting", perSqFt: 145 },
  { id: "pooja", label: "Custom Carved Pooja Mandapam", flatCost: 135000 },
  { id: "flooring", label: "Italian / Large-Format Stone Flooring", perSqFt: 260 },
  { id: "curtains-soft", label: "Sheer Linen Drapery & Soft Furnishings", flatCost: 165000 },
  { id: "3d-only", label: "Include Full 3D Walkthrough Package", flatCost: 45000 },
] as const;

export const CITIES = [
  "Vijayawada (Bhavanipuram / Islampet)",
  "Vijayawada (Benz Circle / Kanuru / Poranki)",
  "Amaravati / Tadepalli / Mangalagiri",
  "Guntur",
  "Chirala / Bapatla",
  "Eluru / Tiruvuru",
  "Hyderabad",
  "Other City in AP / Telangana",
] as const;

export const estimateSchema = z.object({
  propertyType: z.enum([
    "2bhk",
    "3bhk",
    "duplex-villa",
    "modular-kitchen",
    "hospitality",
    "commercial-retail",
  ]),
  sqft: z.number().min(120, "Minimum 120 sq ft").max(25000, "Please enter up to 25,000 sq ft"),
  city: z.string().min(2, "Select your city or service area"),
  finishTier: z.enum(["essential", "signature", "bespoke"]),
  addons: z.array(z.string()),
  timeline: z.enum(["immediate", "1-3-months", "3-6-months", "planning"]),
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s-]{8,15}$/, "Enter a valid Indian mobile or WhatsApp number"),
  preferredContact: z.enum(["whatsapp", "call"]),
  notes: z.string().max(800).optional(),
  floorPlanFileName: z.string().optional(),
});

export type EstimateFormValues = z.infer<typeof estimateSchema>;

export interface EstimateRange {
  low: number;
  high: number;
  ratePerSqFtLow: number;
  ratePerSqFtHigh: number;
  durationWeeks: string;
}

export function calculateEstimate(
  propertyType: EstimateFormValues["propertyType"],
  sqft: number,
  finishTier: EstimateFormValues["finishTier"],
  addons: string[]
): EstimateRange {
  const prop = PROPERTY_TYPES.find((p) => p.id === propertyType) ?? PROPERTY_TYPES[1];
  const tier = FINISH_TIERS.find((t) => t.id === finishTier) ?? FINISH_TIERS[1];

  const clampedSqFt = Math.max(120, Math.min(25000, Number.isFinite(sqft) ? sqft : prop.defaultSqFt));
  const baseTotal = clampedSqFt * prop.baseRate * tier.multiplier;

  let addonsTotal = 0;
  for (const id of addons) {
    const addon = SCOPE_ADDONS.find((a) => a.id === id);
    if (!addon) continue;
    if ("perSqFt" in addon) {
      addonsTotal += addon.perSqFt * clampedSqFt;
    } else {
      addonsTotal += addon.flatCost;
    }
  }

  const rawMid = baseTotal + addonsTotal;
  const low = Math.round((rawMid * 0.92) / 10000) * 10000;
  const high = Math.round((rawMid * 1.12) / 10000) * 10000;

  let durationWeeks = "10 – 14 Weeks";
  if (propertyType === "modular-kitchen") durationWeeks = "5 – 7 Weeks";
  else if (propertyType === "2bhk") durationWeeks = "8 – 11 Weeks";
  else if (propertyType === "duplex-villa" || clampedSqFt > 2800) durationWeeks = "14 – 20 Weeks";
  else if (propertyType === "hospitality" || propertyType === "commercial-retail") durationWeeks = "10 – 16 Weeks";

  return {
    low,
    high,
    ratePerSqFtLow: Math.round(low / clampedSqFt),
    ratePerSqFtHigh: Math.round(high / clampedSqFt),
    durationWeeks,
  };
}
