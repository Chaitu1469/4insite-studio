import { SITE_CONFIG } from "./site-config";
import type { ProjectCaseStudy } from "@/types/studio";

export function getLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.fullName,
    alternateName: ["4Insite Studio", "4insite_studio", "SV Architects Vijayawada"],
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phonePrimary,
    image: `${SITE_CONFIG.url}/images/hero-3bhk-living-vijayawada.webp`,
    priceRange: "₹₹ – ₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.line1,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: SITE_CONFIG.serviceAreas.map((area) => ({
      "@type": "City",
      name: area.name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    sameAs: [
      SITE_CONFIG.instagramUrl,
      SITE_CONFIG.youtubeUrl,
      SITE_CONFIG.googleBusinessUrl,
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Architectural Interior Design Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "3BHK Apartment Turnkey Interiors" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bespoke Modular Kitchens" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D Design Consultation & Floor Planning" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial, Retail & Silk Showroom Interiors" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Restaurant, Café & Resort Interiors" } },
      ],
    },
  };
}

export function getProjectJsonLd(project: ProjectCaseStudy) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.seoDescription,
    url: `${SITE_CONFIG.url}/projects/${project.slug}`,
    image: `${SITE_CONFIG.url}${project.heroImage}`,
    datePublished: `${project.year}-01-01`,
    creator: {
      "@type": "Organization",
      name: SITE_CONFIG.fullName,
      url: SITE_CONFIG.url,
    },
    locationCreated: {
      "@type": "Place",
      name: `${project.neighborhood}, ${project.location}, Andhra Pradesh`,
    },
    keywords: [
      project.title,
      `${project.categoryLabel} interior design ${project.location}`,
      "4Insite Studio",
      "SV Architects Vijayawada",
    ].join(", "),
  };
}

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
