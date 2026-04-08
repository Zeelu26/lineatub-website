"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Button }     from "@/components/ui/Button";
import { SITE, NAV_LINKS } from "@/lib/constants";
import { cn }         from "@/lib/utils";

export function Header() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-brand-black/95 backdrop-blur-md shadow-dark py-3"
          : "bg-transparent py-5",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">

        {/* ── Logo ─────────────────────────────────── */}
        <Link
          href="/"
          className="flex items-center gap-2 group focus-visible:outline-none"
          onClick={() => setMobileOpen(false)}
        >
          <span className="font-display text-2xl font-bold text-white tracking-tight group-hover:text-brand-gold-light transition-colors duration-200">
            Line<span className="text-brand-gold">-A-</span>Tub
          </span>
        </Link>

        {/* ── Desktop Nav ──────────────────────────── */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium text-white/80 hover:text-brand-gold-light transition-colors duration-200 tracking-wide"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTAs ─────────────────────────── */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className="flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-brand-gold-light transition-colors duration-200"
            aria-label="Call us"
          >
            <Phone size={15} className="text-brand-gold" />
            {SITE.phone}
          </a>
          <Button href="/contact" variant="gold" size="sm">
            Free Quote
          </Button>
        </div>

        {/* ── Mobile Hamburger ─────────────────────── */}
        <button
          className="lg:hidden p-2 text-white hover:text-brand-gold transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* ── Mobile Menu ──────────────────────────────── */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-0 z-40 bg-brand-black flex flex-col pt-24 px-6 pb-8 transition-all duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-2 flex-1" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="text-xl font-semibold text-white py-3 border-b border-white/10 hover:text-brand-gold transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href={SITE.phoneHref}
            className="flex items-center justify-center gap-2 py-4 bg-brand-charcoal rounded-xl text-white font-semibold text-lg hover:bg-brand-dark transition-colors"
          >
            <Phone size={20} className="text-brand-gold" />
            {SITE.phone}
          </a>
          <Button href="/contact" variant="gold" size="lg" fullWidth onClick={() => setMobileOpen(false)}>
            Get Free Quote
          </Button>
        </div>
      </div>
    </header>
  );
}
