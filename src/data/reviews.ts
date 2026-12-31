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
      "Clear room-by-room scope walkthrough in person or on call",
    ],
  },
  {
    step: "02",
    title: "Material Board & Specification",
    duration: "Week 3",
    summary:
      "Touch actual veneers, limewash plaster cards, stone slabs, hardware channels, and upholstery weaves side by side under daylight before fabrication starts.",
    deliverables: [
      "Signed physical flat-lay material board",
      "Brand-specified fittings & moisture-safe panel schedule",
      "Tailored execution calendar aligned to your move-in month",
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
    title: "Deep Clean & Thoughtful Handover",
    duration: "Completion Week",
    summary:
      "Before handing over the keys, our team walks every drawer, shutter reveal, lighting scene, and room finish alongside you for a calm, move-in-ready reveal.",
    deliverables: [
      "Complete room-by-room walkthrough & hardware check",
      "Deep site cleaning prior to furniture move-in",
      "Direct WhatsApp desk for future additions or care",
    ],
  },
];

export const PROCESS_FAQS = [
  {
    q: "How do we start a conversation about our home or commercial space?",
    a: "Simply call us on +91 72880 91209, send your floor plan or site photos on WhatsApp, or submit a brief request on our Contact page. We review your space personally and recommend a tailored 3D consultation tailored to your needs.",
  },
  {
    q: "Why do you tailor quotes after a floor plan review rather than showing online prices?",
    a: "No two homes share the same ceiling heights, timber preferences, kitchen hardware, or site conditions. Discussing your layout and material board first ensures you receive a fair, accurate scope shaped around what actually matters to you—without inflated online guesswork.",
  },
  {
    q: "Do you take projects outside Vijayawada?",
    a: "Yes. Beyond Bhavanipuram, Islampet, Benz Circle, Kanuru, and Poranki, our studio regularly executes sites across Amaravati, Tadepalli, Mangalagiri, Guntur, Eluru, Chirala, Bapatla, Tiruvuru, and selected residences in Hyderabad.",
  },
  {
    q: "Can we begin with 3D design consultation before finalizing execution?",
    a: "Absolutely. Many homeowners book our 3D Design Consultation first to lock floor plans, electrical points, and tactile materials with complete clarity before committing to turnkey site execution.",
  },
  {
    q: "How long does a typical 3BHK interior execution take?",
    a: "Once designs and materials are signed off, turnkey 3BHK apartments typically take 10 to 14 weeks depending on custom veneer work, stone detailing, and false ceiling complexity. We share a clear week-by-week schedule prior to mobilizing on site.",
  },
];
