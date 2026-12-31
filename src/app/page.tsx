import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/ui/BrandMark";
import { HeroSection } from "@/components/home/HeroSection";
import { GalleryReveal } from "@/components/motion/GalleryReveal";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { getAllProjects, getReviewsData } from "@/lib/data-service";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, reviews] = await Promise.all([
    getAllProjects(),
    getReviewsData(),
  ]);

  const compareItems = projects
    .filter((p) => p.comparePair)
    .map((p) => ({
      id: p.slug,
      tabLabel: p.category === "modular-kitchens" ? "Modular Kitchen" : "Living & Dining",
      locationLabel: `${p.neighborhood}, ${p.location}`,
      ...p.comparePair!,
    }));

  return (
    <main>
      {/* 1. Full-Bleed Architectural Hero */}
      <HeroSection />

      {/* 2. Quiet Credibility & Metrics Strip */}
      <section aria-label="Studio credentials" className="border-b border-hairline bg-paper">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-hairline sm:grid-cols-4 sm:divide-y-0">
          {SITE_CONFIG.stats.map((stat) => (
            <div key={stat.label} className="px-5 py-8 sm:px-8 sm:py-10 lg:px-14">
              <p className="font-serif text-3xl font-light tracking-[-0.02em] text-charcoal sm:text-[2.6rem]">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Studio Ethos & Service Clarity */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <GalleryReveal className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
              01 · Architectural Restraint
            </p>
            <h2 className="mt-4 max-w-[20ch] font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.06] tracking-[-0.02em] text-charcoal">
              Calm spaces engineered for coastal Andhra living.
            </h2>
          </GalleryReveal>
          <GalleryReveal delay={0.1} className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.72] text-graphite">
              Founded in Bhavanipuram as the interior practice of{" "}
              <strong className="font-medium text-charcoal">SV Architects</strong>,
              4Insite Studio takes spaces from bare RCC shells to quiet, lived-in rooms.
              Every 3BHK home, modular kitchen, silk showroom, hospital lounge, and
              restaurant is detailed around daylight, honest timber, humidity-resilient
              joinery, and transparent weekly site updates.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href="/process"
                className="editorial-link text-xs uppercase tracking-[0.14em] text-charcoal"
              >
                <span>Our Process & Warranties</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-charcoal"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                {SITE_CONFIG.instagramHandle}
              </a>
            </div>
          </GalleryReveal>
        </div>
      </section>

      {/* 4. Curated Asymmetric Portfolio Grid */}
      <section className="mx-auto max-w-[1440px] border-t border-hairline px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
              02 · Selected Works
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
              Case studies across residences & hospitality.
            </h2>
          </div>
          <Link
            href="/projects"
            className="editorial-link w-fit text-xs uppercase tracking-[0.14em] text-charcoal"
          >
            <span>View Full Archive ({projects.length})</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <PortfolioGrid projects={projects} limit={6} />
      </section>

      {/* 5. Interactive Before & After Transformation Slider */}
      {compareItems.length > 0 ? (
        <section className="below-fold-section border-y border-hairline bg-stone py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
                  03 · Execution Proof
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
                  From drafted proportion to sunlit finish.
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-graphite lg:col-span-5">
                Slide across to compare our measured spatial elevation directly against
                the finished execution. Every millimetre of fluting, quartz, and cove
                light resolves cleanly on site.
              </p>
            </div>

            <BeforeAfterSlider items={compareItems} />
          </div>
        </section>
      ) : null}

      {/* 6. Material Craft & Interactive Case Study Preview */}
      <section className="below-fold-section mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-14 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-hairline bg-stone">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/material-board-residential-travertine-teak.jpg"
                  alt="Curated architectural material palette flat-lay showing travertine stone, smoked teak veneer, alabaster limewash, brushed brass, bouclé, sage linen, and fluted glass"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
              04 · Material Honesty
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
              Every project begins as a tactile board in daylight.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.72] text-graphite">
              We never ask homeowners to choose finishes from glossy phone thumbnails.
              Each case study pairs an interactive 2D floor plan with a signed physical
              material board—honed travertine, Burma teak veneer, BWR/HDHMR matte shutters,
              unlacquered satin brass, and breathable mineral limewash built for Vijayawada
              summers.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-hairline pt-7">
              {SITE_CONFIG.warranties.slice(0, 2).map((item) => (
                <div key={item.title}>
                  <p className="font-serif text-xl text-charcoal">{item.title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-graphite">
                    {item.coverage}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href="/projects/3bhk-minimalist-apartment-interior-bhavanipuram"
              className="editorial-link mt-9 text-xs uppercase tracking-[0.14em] text-charcoal"
            >
              <span>Inspect Interactive Floor Plan & Board</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Client Trust, Reviews & Warranty Assurances */}
      <section className="below-fold-section border-t border-hairline bg-paper py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
                05 · Proof & Post-Handover Care
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
                Trust built beyond handover day.
              </h2>
            </div>
            <a
              href={SITE_CONFIG.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link w-fit font-mono text-[11px] uppercase tracking-[0.14em] text-charcoal"
            >
              <span>Google Business Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Client Feedback Cards */}
          <div className="grid gap-8 md:grid-cols-3">
            {reviews.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between border border-hairline bg-alabaster p-7"
              >
                <p className="font-serif text-[1.35rem] font-light leading-[1.42] text-charcoal">
                  “{review.quote}”
                </p>
                <footer className="mt-7 border-t border-hairline pt-4">
                  <p className="text-sm font-medium text-charcoal">{review.clientLabel}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {review.projectType} · {review.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Warranty & Snag-List Commitment Strip */}
          <div className="mt-12 grid gap-6 border-t border-hairline pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.warranties.map((w) => (
              <div key={w.title} className="space-y-2">
                <ShieldCheck className="h-4 w-4 text-sage" strokeWidth={1.5} />
                <h3 className="text-sm font-medium text-charcoal">{w.title}</h3>
                <p className="text-[13px] leading-relaxed text-graphite">{w.spec}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            Client notes are editable in Sanity Studio — link verified Google Business Profile quotes directly from /studio.
          </p>
        </div>
      </section>

      {/* 8. Local SEO Service Areas + Final Lead Capture CTA */}
      <section className="bg-charcoal py-20 text-alabaster lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:px-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/60">
              Start Your Project · Free Initial Scope Review
            </p>
            <h2 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.3rem,4.8vw,4.2rem)] font-light leading-[1.03] tracking-[-0.02em]">
              Planning a 3BHK, villa, or commercial space?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-alabaster/76">
              Get an instant indicative investment range in our 4-step Project Estimator,
              or speak directly with our Bhavanipuram architectural team via call or
              WhatsApp. Serving Vijayawada, Amaravati, Guntur, Chirala, Eluru, Tiruvuru,
              and Hyderabad.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch xl:flex-row">
            <Link
              href="/estimate"
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 bg-alabaster px-6 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-stone"
            >
              <span>Open Estimator</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hello 4Insite Studio, I would like a consultation for my upcoming interior project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 border border-alabaster/35 px-6 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>WhatsApp</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phonePrimary}`}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 border border-alabaster/25 px-5 text-xs uppercase tracking-[0.14em] text-alabaster/90 transition-colors hover:border-alabaster"
              aria-label={`Call ${SITE_CONFIG.phonePrimaryDisplay}`}
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              <span className="lg:hidden xl:inline">Call</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
