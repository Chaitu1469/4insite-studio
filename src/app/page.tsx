import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { StudioStoriesRail } from "@/components/home/StudioStoriesRail";
import { GalleryReveal } from "@/components/motion/GalleryReveal";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { BeforeAfterSlider } from "@/components/portfolio/BeforeAfterSlider";
import { InstagramIcon } from "@/components/ui/BrandMark";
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
      {/* 1. Full-Bleed Architectural Hero (no pause button, crisp mobile framing) */}
      <HeroSection />

      {/* 2. Instagram-Inspired Swipeable Highlights Rail (Instant Brand Recognition on Mobile) */}
      <StudioStoriesRail />

      {/* 3. Quiet Verified Studio Credentials Strip */}
      <section aria-label="Studio credentials" className="border-b border-hairline bg-paper">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 divide-x divide-y divide-hairline sm:grid-cols-4 sm:divide-y-0">
          {SITE_CONFIG.stats.map((stat) => (
            <div key={stat.label} className="px-5 py-6 sm:px-8 sm:py-10 lg:px-14">
              <p className="font-serif text-[2rem] font-light tracking-[-0.02em] text-charcoal sm:text-[2.6rem]">
                {stat.value}
              </p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted sm:text-[10px] sm:tracking-[0.2em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Studio Ethos & Positioning */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <GalleryReveal className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
              01 · Architectural Restraint
            </p>
            <h2 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.05rem,4.4vw,3.8rem)] font-light leading-[1.06] tracking-[-0.02em] text-charcoal sm:mt-4">
              Calm spaces engineered for coastal Andhra living.
            </h2>
          </GalleryReveal>
          <GalleryReveal delay={0.08} className="lg:col-span-5">
            <p className="text-[14.5px] leading-[1.7] text-graphite sm:text-[15.5px] sm:leading-[1.72]">
              Founded in Bhavanipuram as the interior practice of{" "}
              <strong className="font-medium text-charcoal">SV Architects</strong>,
              4Insite Studio takes spaces from bare shells to serene, lived-in rooms.
              Every 3BHK residence, modular kitchen, silk showroom, hospital lounge, and
              restaurant is detailed around daylight, honest timber, and calm execution.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href="/process"
                className="editorial-link text-xs uppercase tracking-[0.14em] text-charcoal"
              >
                <span>Our Studio & Process</span>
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

      {/* 5. Curated Selected Works (Horizontal Peek-Carousel on Mobile, Asymmetric Grid on Desktop) */}
      <section className="mx-auto max-w-[1440px] border-t border-hairline px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-28">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
              02 · Selected Works
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(1.95rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal sm:mt-3">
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

        <PortfolioGrid projects={projects} limit={6} mobileCarousel />
      </section>

      {/* 6. Interactive Execution Proof (Touch-Fixed Before & After Slider!) */}
      {compareItems.length > 0 ? (
        <section className="border-y border-hairline bg-stone py-14 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <div className="mb-8 grid gap-4 sm:mb-12 lg:grid-cols-12 lg:items-end lg:gap-6">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
                  03 · Execution Proof
                </p>
                <h2 className="mt-2.5 font-serif text-[clamp(1.95rem,4vw,3.4rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal sm:mt-3">
                  From drafted proportion to sunlit finish.
                </h2>
              </div>
              <p className="text-[14.5px] leading-relaxed text-graphite sm:text-[15px] lg:col-span-5">
                Compare our measured spatial elevation directly against the executed
                space. Every millimetre of fluting, quartz, and cove light resolves
                cleanly on site.
              </p>
            </div>

            <BeforeAfterSlider items={compareItems} />
          </div>
        </section>
      ) : null}

      {/* 7. Material Honesty & Craft Pillars */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-14 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-hairline bg-stone">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/material-board-residential-travertine-teak.webp"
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
            <h2 className="mt-3 font-serif text-[clamp(1.95rem,3.8vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal">
              Every project begins as a tactile board in daylight.
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-graphite sm:mt-5 sm:text-[15px] sm:leading-[1.72]">
              We never ask homeowners to choose finishes from glossy phone thumbnails.
              Each case study pairs an interactive 2D floor plan with real veneers,
              travertine stone, satin brass, and breathable limewash curated under
              natural Vijayawada light.
            </p>

            <div className="mt-7 grid gap-5 border-t border-hairline pt-6 sm:mt-8 sm:grid-cols-2 sm:pt-7">
              {SITE_CONFIG.craftPillars.slice(0, 2).map((item) => (
                <div key={item.title} className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sage" strokeWidth={1.5} />
                    <p className="font-serif text-xl text-charcoal">{item.title}</p>
                  </div>
                  <p className="text-[13px] leading-relaxed text-graphite">{item.detail}</p>
                </div>
              ))}
            </div>

            <Link
              href="/projects/3bhk-minimalist-apartment-interior-bhavanipuram"
              className="editorial-link mt-8 text-xs uppercase tracking-[0.14em] text-charcoal sm:mt-9"
            >
              <span>Inspect Interactive Floor Plan & Board</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Client Voices & Studio Proof */}
      <section className="border-t border-hairline bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bronze-deep">
                05 · Client Voices
              </p>
              <h2 className="mt-2.5 font-serif text-[clamp(1.95rem,3.8vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal sm:mt-3">
                Crafted thoughtfully, remembered fondly.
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

          <div className="no-scrollbar -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 snap-x snap-mandatory md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3 lg:gap-8">
            {reviews.map((review, idx) => (
              <blockquote
                key={review.id}
                className={
                  idx === 2
                    ? "flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between border border-hairline bg-alabaster p-6 md:col-span-2 md:w-auto md:max-w-none md:p-7 lg:col-span-1"
                    : "flex w-[84vw] max-w-[360px] shrink-0 snap-start flex-col justify-between border border-hairline bg-alabaster p-6 md:w-auto md:max-w-none md:p-7"
                }
              >
                <p className="font-serif text-[1.28rem] font-light leading-[1.45] text-charcoal sm:text-[1.35rem]">
                  “{review.quote}”
                </p>
                <footer className="mt-6 border-t border-hairline pt-4">
                  <p className="text-sm font-medium text-charcoal">{review.clientLabel}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {review.projectType} · {review.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
          <p className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted sm:mt-8 sm:text-[10px]">
            Client notes are editable in Sanity Studio — link verified Google Business Profile reviews via /studio.
          </p>
        </div>
      </section>

      {/* 9. Final Warm Lead-Capture Invitation (Zero Upfront Pricing Friction) */}
      <section className="bg-charcoal py-16 text-alabaster sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end lg:gap-14 lg:px-14">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-alabaster/62">
              Personal Consultation · By Appointment
            </p>
            <h2 className="mt-3 max-w-[18ch] font-serif text-[clamp(2.2rem,4.8vw,4.2rem)] font-light leading-[1.03] tracking-[-0.02em] sm:mt-4">
              Planning a 3BHK, villa, or commercial space?
            </h2>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-alabaster/78 sm:mt-5 sm:text-[15px]">
              Share your floor plan directly on WhatsApp or speak with our Bhavanipuram
              architects to schedule a private 3D consultation. Serving Vijayawada,
              Amaravati, Guntur, Chirala, Eluru, Tiruvuru, and Hyderabad.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch xl:flex-row">
            <a
              href={buildWhatsAppUrl(
                "Hello 4Insite Studio, I would like to discuss my upcoming interior project and book a consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 bg-alabaster px-6 text-xs font-medium uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-stone"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phonePrimary}`}
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 border border-alabaster/35 px-6 text-xs uppercase tracking-[0.14em] text-alabaster transition-colors hover:border-alabaster hover:bg-alabaster hover:text-charcoal"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              <span>Call Studio</span>
            </a>
            <Link
              href="/contact#consult"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 border border-alabaster/25 px-5 text-xs uppercase tracking-[0.14em] text-alabaster/90 transition-colors hover:border-alabaster"
            >
              <span>Share Plan</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
