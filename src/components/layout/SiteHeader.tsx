"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isStudio = pathname?.startsWith("/studio");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isStudio) return null;

  const overHero = isHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ease-out",
        overHero
          ? "border-b border-transparent bg-transparent text-alabaster"
          : "border-b border-hairline bg-alabaster/92 text-charcoal backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link
          href="/"
          className="group flex items-center gap-3 focus-visible:outline-offset-4"
          aria-label="4Insite Studio — Home"
        >
          <BrandMark className="transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.45rem] font-medium tracking-[-0.02em]">
              4Insite Studio
            </span>
            <span
              className={cn(
                "mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.22em] transition-colors",
                overHero ? "text-alabaster/78" : "text-muted"
              )}
            >
              {SITE_CONFIG.subtitle}
            </span>
          </span>
        </Link>

        {/* Desktop & Tablet Editorial Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex lg:gap-9">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname?.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[13px] tracking-[0.04em] transition-opacity hover:opacity-100",
                  active ? "opacity-100" : "opacity-78"
                )}
              >
                {link.label}
                {active ? (
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-0 right-0 h-px",
                      overHero ? "bg-alabaster" : "bg-bronze"
                    )}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Direct Contact CTAs */}
        <div className="hidden items-center gap-5 md:flex">
          <a
            href={`tel:${SITE_CONFIG.phonePrimary}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] opacity-85 transition-opacity hover:opacity-100"
            aria-label={`Call ${SITE_CONFIG.phonePrimaryDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span className="hidden xl:inline">{SITE_CONFIG.phonePrimaryDisplay}</span>
            <span className="xl:hidden">Call</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              "Hello 4Insite Studio, I would like to discuss an interior design project."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex items-center gap-2 border px-4 py-2 text-[12px] tracking-[0.06em] uppercase transition-colors duration-300",
              overHero
                ? "border-alabaster/45 bg-alabaster/10 text-alabaster hover:bg-alabaster hover:text-charcoal"
                : "border-charcoal bg-charcoal text-alabaster hover:bg-bronze-deep hover:border-bronze-deep"
            )}
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Accessible Navigation Drawer */}
        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center border md:hidden transition-colors",
                overHero
                  ? "border-alabaster/35 bg-charcoal/25 text-alabaster backdrop-blur-sm"
                  : "border-hairline bg-paper text-charcoal"
              )}
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out" />
            <Dialog.Content
              className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,380px)] flex-col justify-between bg-alabaster p-7 text-charcoal shadow-2xl focus:outline-none"
              aria-describedby={undefined}
            >
              <div>
                <div className="flex items-center justify-between border-b border-hairline pb-5">
                  <Dialog.Title className="font-serif text-2xl tracking-[-0.02em]">
                    4Insite Studio
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close menu"
                      className="inline-flex h-11 w-11 items-center justify-center border border-hairline text-charcoal"
                    >
                      <X className="h-5 w-5" strokeWidth={1.4} />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile navigation" className="mt-8 flex flex-col">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[52px] items-center justify-between border-b border-hairline font-serif text-2xl"
                  >
                    <span>Home</span>
                    <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.4} />
                  </Link>
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[52px] items-center justify-between border-b border-hairline font-serif text-2xl"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted" strokeWidth={1.4} />
                    </Link>
                  ))}
                  <Link
                    href="/studio"
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[48px] items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                  >
                    <span>CMS Studio</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </Link>
                </nav>
              </div>

              <div className="space-y-3 border-t border-hairline pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  Bhavanipuram · Vijayawada
                </p>
                <a
                  href={`tel:${SITE_CONFIG.phonePrimary}`}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 border border-charcoal text-xs uppercase tracking-[0.12em]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  Call {SITE_CONFIG.phonePrimaryDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hello 4Insite Studio, I found your portfolio and want to plan my space."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 bg-charcoal text-xs uppercase tracking-[0.12em] text-alabaster"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Chat on WhatsApp
                </a>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
