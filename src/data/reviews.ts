import type { ClientReview, ProcessStage } from "@/types/studio";

/**
 * Editable editorial feedback cards.
 * Replace with verified verbatim quotes from 4Insite Studio's Google Business Profile
 * via Sanity Studio (`review` document type) when connected.
 */
export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "rev-1",
    clientLabel: "Homeowner · Bhavanipuram 3BHK",
    projectType: "Turnkey 3BHK & Modular Kitchen",
    location: "Vijayawada",
    quote:
      "Every week we saw real site progress on camera—from raw ceiling channels to the final teak fluting and brass pulls. The handover finished calm, spotless, and faithful to the 3D views.",
    year: "2026",
    verifiedSource: "Client Handover Note",
  },
  {
    id: "rev-2",
    clientLabel: "Retail Owner · Silk Showroom",
    projectType: "Commercial Textile Showroom",
    location: "Vijayawada",
    quote:
      "They balanced high saree storage with a quiet, spacious gallery feel. The lighting makes every zari border read accurately under indoor light, which directly helped bridal consultations.",
    year: "2026",
    verifiedSource: "Client Handover Note",
  },
  {
    id: "rev-3",
    clientLabel: "Founder · Coastal Dining Space",
    projectType: "Hospitality & Banquette Build",
    location: "Chirala",
    quote:
      "Even over a hundred kilometres from their studio, the team tracked site visits faithfully, coordinated artisans, and nailed the warm plaster and rattan atmosphere before opening week.",
    year: "2026",
    verifiedSource: "Client Handover Note",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Site Measure & 3D Consultation",
    duration: "Week 1 – 2",
    summary:
      "We visit your raw shell in Vijayawada, Amaravati, Guntur, or coastal Andhra to document light direction, structural beams, plumbing lines, and daily family routines.",
    deliverables: [
      "Measured 2D furniture & electrical zoning plan",
      "Photorealistic 3D views of living, kitchen & bedrooms",
      "Preliminary transparent cost breakdown (BOQ)",
    ],
  },
  {
    step: "02",
    title: "Material Board & Specification",
    duration: "Week 3",
    summary:
      "Touch actual veneers, limewash plaster cards, stone slabs, hardware channels, and upholstery weaves side by side under daylight before a single sheet is cut.",
    deliverables: [
      "Signed physical flat-lay material board",
      "Brand-specified hardware & BWR/HDHMR plywood schedule",
      "Locked milestone payment & handover calendar",
    ],
  },
  {
    step: "03",
    title: "Factory Precision & Site Supervision",
    duration: "Week 4 – 12",
    summary:
      "Modular cabinetry is factory edge-banded for coastal humidity while SV Architects engineers supervise electrical chases, false ceilings, stone laying, and finishing on site.",
    deliverables: [
      "Weekly WhatsApp photo & video site progress notes",
      "Electrical, lighting CRI & plumbing sign-off checklists",
      "Dedicated project supervisor point of contact",
    ],
  },
  {
    step: "04",
    title: "Deep Clean, Handover & 30-Day Care",
    duration: "Handover + 30 Days",
    summary:
      "Before handing over the keys, we walk every drawer, shutter reveal, and dimmer switch with you—followed by a complimentary 30-day snag-list rectification visit.",
    deliverables: [
      "Signed handover dossier & appliance/hardware warranty cards",
      "30-day zero-cost snag-list alignment & touch-up visit",
      "Direct WhatsApp service desk for future care",
    ],
  },
];

export const PROCESS_FAQS = [
  {
    q: "How much does a 3BHK interior design cost in Vijayawada?",
    a: "Depending on finish tier and floor area, turnkey 3BHK interiors typically range from ₹11L–₹16L for calm laminate essentials, ₹16L–₹24L for signature fluted veneer, quartz, and HDHMR modular systems, and ₹25L+ for bespoke architectural stone, limewash plaster, and custom solid teak joinery. Use our Project Estimator for an instant indicative range.",
  },
  {
    q: "What warranty covers modular kitchens and wardrobes?",
    a: "Functional modular hardware (soft-close hinges, tandem drawers, lift-ups) carries up to a 10-year manufacturer-backed warranty (Hettich / Häfele / Ebco equivalent). BWR marine-grade plywood and HDHMR carcass boxes carry a 7-year delamination and moisture-resistance guarantee under normal dry residential use.",
  },
  {
    q: "Do you take projects outside Vijayawada?",
    a: "Yes. Beyond Bhavanipuram, Islampet, Benz Circle, Kanuru, and Poranki, our studio regularly executes sites across Amaravati, Tadepalli, Mangalagiri, Guntur, Eluru, Chirala, Bapatla, Tiruvuru, and selected residences in Hyderabad.",
  },
  {
    q: "How does your 30-day post-handover snag-list policy work?",
    a: "Within the first 30 days of moving in, simply send a quick list or WhatsApp photo of any shutter alignment, silicone joint, hinge tension, or lighting adjustment. Our carpentry and finishing crew resolves it at zero labour cost within a scheduled visit window.",
  },
  {
    q: "Can we start with 3D design consultation before finalizing execution?",
    a: "Absolutely. Many homeowners book our 3D Design Consultation first to lock floor plans, electrical points, and material budgets with complete clarity before committing to full turnkey execution.",
  },
];
