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
    { value: "91+", label: "Site Chronicles" },
    { value: "5.0", label: "Local Directory Rating" },
  ],
  highlights: [
    {
      label: "3BHK Living",
      href: "/projects/3bhk-minimalist-apartment-interior-bhavanipuram",
      image: "/images/thumbs/thumb-3bhk.webp",
    },
    {
      label: "Kitchen",
      href: "/projects/bespoke-modular-kitchen-fluted-walnut-vijayawada",
      image: "/images/thumbs/thumb-kitchen.webp",
    },
    {
      label: "Restaurant",
      href: "/projects/chirala-aromas-botanical-restaurant-interior",
      image: "/images/thumbs/thumb-restaurant.webp",
    },
    {
      label: "Silk Retail",
      href: "/projects/mahalakshmi-kanchipuram-silks-showroom",
      image: "/images/thumbs/thumb-showroom.webp",
    },
    {
      label: "Duplex",
      href: "/projects/duplex-villa-double-height-staircase-kanuru",
      image: "/images/thumbs/thumb-duplex.webp",
    },
    {
      label: "Hospital",
      href: "/projects/tiruvuru-hospital-reception-biophilic-lounge",
      image: "/images/thumbs/thumb-hospital.webp",
    },
    {
      label: "Master Suite",
      href: "/projects/3bhk-master-suite-wardrobe-tadepalli",
      image: "/images/thumbs/thumb-master.webp",
    },
    {
      label: "Pooja Room",
      href: "/projects/carved-teak-pooja-mandapam-vijayawada",
      image: "/images/thumbs/thumb-pooja.webp",
    },
    {
      label: "Study Unit",
      href: "/projects/minimalist-study-fluted-wardrobe-bhavanipuram",
      image: "/images/thumbs/thumb-study.webp",
    },
    {
      label: "Resort Pool",
      href: "/projects/coastal-resort-pool-pavilion-chirala",
      image: "/images/thumbs/thumb-resort.webp",
    },
  ],
  serviceAreas: [
    { name: "Vijayawada", detail: "Bhavanipuram, Islampet, Benz Circle, Kanuru, Poranki, Gunadala" },
    { name: "Amaravati & Tadepalli", detail: "Riverfront apartments, duplex villas & gated communities" },
    { name: "Guntur & Mangalagiri", detail: "3BHK residences, modular kitchens & commercial offices" },
    { name: "Chirala & Bapatla", detail: "Boutique restaurants, coastal resorts & family homes" },
    { name: "Eluru & Tiruvuru", detail: "Healthcare clinics, diagnostic lounges & turnkey residences" },
    { name: "Hyderabad", detail: "Selected 3BHK consultations & turnkey architectural fit-outs" },
  ],
  craftPillars: [
    {
      title: "3D Before Fabrication",
      detail: "Walk through every room, lighting mood, and cabinetry elevation in 3D before a single sheet is cut on site.",
    },
    {
      title: "Coastal-Grade Materials",
      detail: "Moisture-resilient BWR/HDHMR carcasses, kiln-seasoned timber veneers, and honed stone chosen for Andhra humidity.",
    },
    {
      title: "Weekly Site Chronicles",
      detail: "Transparent photo and video updates direct from our SV Architects supervisors on WhatsApp every single week.",
    },
    {
      title: "Calm Turnkey Handover",
      detail: "Single point of accountability across civil tweaks, electrical, lighting, carpentry, deep cleaning, and styling.",
    },
  ],
} as const;

export const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/process", label: "Studio & Process" },
  { href: "/contact", label: "Contact" },
] as const;
