# 4Insite Studio — Architectural Interior Design Portfolio

Official editorial website for **4Insite Studio (by SV Architects)** — Bhavanipuram, Vijayawada, Andhra Pradesh.

## Features
- **Quiet Architectural Gallery Aesthetic**: Warm alabaster (`#F6F4EF`), stone (`#EDE9E1`), charcoal (`#1C1B19`), and antique bronze (`#8B6F4E`) paired with `Cormorant Garamond`, `DM Sans`, and `JetBrains Mono`.
- **Full-Bleed Hero with Ambient Light Drift**: LCP-optimized (`fetchPriority="high"`), GSAP scroll-depth parallax, and WCAG 2.2.2 Pause/Play motion toggle.
- **Curated Asymmetric Portfolio Grids**: Filterable by Residential, Modular Kitchens, Commercial & Retail, and Hospitality with staggered editorial plates.
- **Interactive Before & After Sliders**: Powered by `react-compare-slider` comparing spatial drafting linework against executed interiors (supports real Sanity bare-shell site uploads).
- **Interactive 2D Floor Plans**: Clickable numbered hotspot pins linking straight to each room's executed photograph and spatial rationale.
- **Flat-Lay Material Boards**: Daylight material sample boards paired with finish & application swatches inside every case study.
- **Frictionless 4-Step Project Estimator**: Powered by `react-hook-form` + `zod` with live ₹ Lakhs calculation, optional floor plan upload, server-side `/api/estimate` route, and pre-filled WhatsApp handoff dossier.
- **Mobile-First One-Thumb Contact Bar**: Sticky bottom `Call` | `WhatsApp` | `Estimate` bar for Instagram traffic, plus Radix UI accessible navigation drawer and lightbox gallery.
- **Local SEO & Structured Data**: `LocalBusiness` / `HomeAndConstructionBusiness`, `CreativeWork`, `BreadcrumbList`, and `FAQPage` JSON-LD schemas, dynamic `sitemap.xml`, `robots.txt`, and `opengraph-image`.
- **Sanity CMS Integration**: Full embedded Studio at `/studio` with `project`, `review`, and `siteSettings` schemas. Runs seamlessly on the built-in editorial dataset until Sanity env vars are configured.

## Tech Stack
Next.js (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide React · Radix UI · Motion · GSAP (`@gsap/react`) · Lenis · React Compare Slider · React Hook Form · Zod · Sanity (`next-sanity`, `@sanity/image-url`) · Vercel Analytics

## Security, Ownership & Backups
- **Full Ownership**: Host the GitHub repo, Vercel project, custom domain DNS, and Sanity project directly under 4Insite Studio's business accounts.
- **SSL & Security Headers**: Automatic HTTPS via Vercel plus HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` in `next.config.ts`.
- **Automated Backups**: GitHub provides full source version history; Sanity Cloud offers scheduled dataset exports (`npx sanity dataset export production backup.tar.gz`).
- **CMS Updates**: Keep dependencies updated monthly via GitHub Dependabot PRs and preview deploys.

## Environment Variables
Copy `.env.example` to `.env.local` (or add in Vercel Project Settings):
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GOOGLE_BUSINESS_URL=https://g.page/r/...
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2025-10-01
ESTIMATE_WEBHOOK_URL=
```

## Local Development
```bash
npm install
npm run dev
```

## Notes for Studio Handover
- Replace representative client handover notes with verified Google Business Profile quotes in `/studio` (`review` documents).
- Upload real raw bare-shell handover photos to each project's `Before & After Comparison` field in `/studio`.
- Update `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` with the verified Google Maps share link.
