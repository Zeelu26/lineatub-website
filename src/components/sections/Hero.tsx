import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE }   from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-black">

      {/* ── Background image overlay ─────────────────────── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1800&q=80')",
        }}
        aria-hidden="true"
      />

      {/* ── Gradient overlay ──────────────────────────────── */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/40 to-brand-black"
        aria-hidden="true"
      />

      {/* ── Gold accent line – top ─────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient" aria-hidden="true" />

      {/* ── Content ───────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 flex flex-col items-center text-center">

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-gold/40 bg-brand-gold/10 text-brand-gold-light text-xs font-bold tracking-widest uppercase mb-8">
          <ShieldCheck size={12} />
          {SITE.yearsExp}+ Years Serving Essex County, NJ
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight max-w-4xl mb-6">
          Your Tub Deserves{" "}
          <span className="text-gold-gradient">
            Better Than New
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-2xl mb-10">
          New Jersey&apos;s most trusted bathtub refinishing specialist. We restore
          worn, stained, and damaged tubs to a flawless, showroom-quality finish —
          at a fraction of replacement cost.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <Button href="/contact" variant="gold" size="lg" className="group">
            Get Your Free Quote
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border border-white/30 text-white font-semibold text-base hover:bg-white/10 hover:border-white/60 transition-all duration-300"
          >
            <Phone size={18} className="text-brand-gold" />
            Call {SITE.phone}
          </a>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-xl">
          {[
            { value: `${SITE.yearsExp}+`,    label: "Years Experience",      icon: Clock      },
            { value: SITE.jobsDone,           label: "Jobs Completed",         icon: ShieldCheck },
            { value: SITE.satisfaction,       label: "Satisfaction Rate",      icon: Star       },
          ].map(({ value, label, icon: Icon }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="flex items-center gap-1.5">
                <Icon size={14} className="text-brand-gold" />
                <span className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {value}
                </span>
              </div>
              <span className="text-xs text-white/50 tracking-wide text-center leading-tight">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ──────────────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/40 tracking-widest uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
