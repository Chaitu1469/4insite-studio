import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/jetbrains-mono";
import { Analytics } from "@vercel/analytics/next";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileThumbBar } from "@/components/layout/MobileThumbBar";
import { getLocalBusinessJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F4EF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "4Insite Studio — Interior Design in Vijayawada | by SV Architects",
    template: "%s | 4Insite Studio",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "interior design Vijayawada",
    "3 BHK minimalist apartment interior Vijayawada",
    "modular kitchen Vijayawada",
    "4Insite Studio",
    "SV Architects Vijayawada",
    "Bhavanipuram interior designer",
    "Amaravati interior design",
    "Guntur home interiors",
    "Chirala restaurant interior design",
    "turnkey interiors Andhra Pradesh",
  ],
  authors: [{ name: SITE_CONFIG.fullName, url: SITE_CONFIG.url }],
  creator: SITE_CONFIG.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.fullName,
    title: "4Insite Studio — Quiet Architectural Interiors in Vijayawada",
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "4Insite Studio — Interior Design in Vijayawada",
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = getLocalBusinessJsonLd();

  return (
    <html lang="en">
      <body className="min-h-screen bg-alabaster text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <SmoothScrollProvider>
          <a
            href="#main-content"
            className="visually-hidden fixed left-4 top-4 z-[100] bg-charcoal px-4 py-2 text-xs text-alabaster"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="main-content">{children}</div>
          <SiteFooter />
          <MobileThumbBar />
        </SmoothScrollProvider>
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
