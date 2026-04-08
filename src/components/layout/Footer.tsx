import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Instagram, Star } from "lucide-react";
import { SITE, NAV_LINKS, SERVICES } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-black text-white">
      {/* ── Top section ───────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand + tagline */}
          <div className="lg:col-span-1">
            <Link href="/" className="block mb-4">
              <span className="font-display text-2xl font-bold text-white">
                Line<span className="text-brand-gold">-A-</span>Tub
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Livingston&apos;s most trusted bathtub refinishing and bathroom
              restoration specialist. Premium results, honest pricing, guaranteed
              craftsmanship.
            </p>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-brand-gold text-brand-gold" />
              ))}
              <span className="text-white/60 text-xs ml-1">5.0 — Google Reviews</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-brand-gold mb-5">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-sm text-white/60 hover:text-brand-gold-light transition-colors duration-200"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-brand-gold mb-5">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/60 hover:text-brand-gold-light transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="text-sm text-white/60 hover:text-brand-gold-light transition-colors">
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-brand-gold mb-5">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={SITE.phoneHref}
                  className="flex items-start gap-2.5 text-sm text-white/60 hover:text-brand-gold-light transition-colors"
                >
                  <Phone size={14} className="text-brand-gold mt-0.5 shrink-0" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-2.5 text-sm text-white/60 hover:text-brand-gold-light transition-colors"
                >
                  <Mail size={14} className="text-brand-gold mt-0.5 shrink-0" />
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/60">
                <MapPin size={14} className="text-brand-gold mt-0.5 shrink-0" />
                {SITE.address}
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 mt-6">
              <a
                href={SITE.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/10 hover:bg-brand-gold transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/10 hover:bg-brand-gold transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy"  className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/terms"    className="hover:text-white/70 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
