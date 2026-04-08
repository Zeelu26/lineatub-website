import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE }   from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="relative py-20 lg:py-28 bg-brand-black overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1800&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/70"
        aria-hidden="true"
      />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient" aria-hidden="true" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold-light mb-4">
          Ready to Get Started?
        </p>

        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
          Transform Your Bathroom{" "}
          <span className="text-gold-gradient">This Week</span>
        </h2>

        <p className="text-lg text-white/65 leading-relaxed max-w-xl mx-auto mb-10">
          Get a free, no-pressure quote today. Most jobs are scheduled within days —
          not weeks. Your ideal bathroom is closer than you think.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button href="/contact" variant="gold" size="lg" className="group">
            Get My Free Quote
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

        {/* Mini trust row */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/40">
          <span>✓ Free Quotes</span>
          <span>✓ No Pressure</span>
          <span>✓ Same-Week Scheduling</span>
          <span>✓ 10-Year Guarantee</span>
        </div>
      </div>
    </section>
  );
}
