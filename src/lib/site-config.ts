export const SITE_CONFIG = {
  name: "4Insite Studio",
  subtitle: "by SV Architects",
  fullName: "4Insite Studio — by SV Architects",
  tagline: "Quiet architectural interiors crafted across Vijayawada & Andhra Pradesh.",
  description:
    "4Insite Studio (by SV Architects) designs and executes bespoke 3BHK homes, modular kitchens, luxury retail showrooms, clinics, and hospitality spaces across Vijayawada, Amaravati, Guntur, Chirala, and Hyderabad.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://4insite-studio.vercel.app",
  phonePrimary: "+917288091209",
  phonePrimaryDisplay: "+91 72880 91209",
  phoneSecondary: "+917287091209",
  phoneSecondaryDisplay: "+91 72870 91209",
  whatsappNumber: "917288091209",
  email: process.env.NEXT_PUBLIC_STUDIO_EMAIL || "",
  instagramUrl: "https://www.instagram.com/4insite_studio/",
  instagramHandle: "@4insite_studio",
  youtubeUrl: "https://www.youtube.com/results?search_query=4insitestudio+vijayawada",
  googleBusinessUrl:
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL ||
    "https://maps.google.com/?q=4Insite+Studio+Kapilavari+Street+Bhavanipuram+Vijayawada",
  address: {
    line1: "1st Floor, Rythubazar Road, Kapilavari Street",
    locality: "Bhavanipuram",
    regionNote: "Serving Islampet & Greater Vijayawada",
    city: "Vijayawada",
    state: "Andhra Pradesh",
    postalCode: "520012",
    country: "IN",
  },
  geo: {
    latitude: 16.5268,
    longitude: 80.5944,
  },
  hoursDisplay: "Mon – Sun · By Appointment (Site & Studio Consultations)",
  stats: [
    { value: "50+", label: "Homes Transformed" },
    { value: "3BHK", label: "Specialist Studio" },
    { value: "5.0", label: "Local Directory Rating" },
    { value: "10 Yr", label: "Modular Hardware Warranty" },
  ],
  serviceAreas: [
    { name: "Vijayawada", detail: "Bhavanipuram, Islampet, Benz Circle, Kanuru, Poranki, Gunadala" },
    { name: "Amaravati & Tadepalli", detail: "Riverfront apartments, duplex villas & gated communities" },
    { name: "Guntur & Mangalagiri", detail: "3BHK residences, modular kitchens & commercial offices" },
    { name: "Chirala & Bapatla", detail: "Boutique restaurants, coastal resorts & family homes" },
    { name: "Eluru & Tiruvuru", detail: "Healthcare clinics, diagnostic lounges & turnkey residences" },
    { name: "Hyderabad", detail: "Selected 3BHK consultations & turnkey architectural fit-outs" },
  ],
  warranties: [
    {
      title: "10-Year Modular Fitting Warranty",
      coverage: "Hinges, tandem boxes, soft-close channels & lift-up mechanisms",
      spec: "Covered per manufacturer certification (Hettich / Häfele / Ebco equivalent) when maintained under normal dry interior use.",
    },
    {
      title: "7-Year Core Carcass Guarantee",
      coverage: "BWR / marine-grade plywood & HDHMR moisture-resistant shutters",
      spec: "Factory edge-banded panels engineered for coastal Andhra humidity and daily kitchen use, guarding against warping or delamination.",
    },
    {
      title: "30-Day Post-Handover Snag-List Care",
      coverage: "Dedicated walkthrough, alignment tuning, silicone touch-ups & lighting checks",
      spec: "Every client receives a signed handover dossier and priority zero-cost rectification window during the first 30 days of living in the space.",
    },
    {
      title: "1-Year Craftsmanship & Finish Support",
      coverage: "Laminate bonding, veneer polish settling, electrical fixture fitting & minor settling adjustments",
      spec: "Scheduled seasonal check-in call for Vijayawada, Guntur & Amaravati handovers so timber and limewash age gracefully.",
    },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Craft & Warranty" },
  { href: "/estimate", label: "Estimator" },
  { href: "/contact", label: "Contact" },
] as const;
