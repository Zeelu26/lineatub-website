import type { Metadata }   from "next";
import Image                from "next/image";
import { CheckCircle2, ArrowRight, Hammer } from "lucide-react";
import { SectionHeader }    from "@/components/ui/SectionHeader";
import { Button }           from "@/components/ui/Button";
import { FinalCTA }         from "@/components/sections/FinalCTA";
import { SERVICES, HANDYMAN_OFFERINGS, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services | Bathtub Refinishing, Tile Restoration & Handyman — Livingston, NJ",
  description:
    "Full-service bathtub refinishing, reglazing, tile restoration, crack repair, and handyman services in Livingston, NJ and Essex County. Free quotes.",
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <section className="relative bg-brand-black pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-4">
            What We Offer
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Our Services
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            From a single chip repair to a full bathroom surface restoration —
            every service is backed by {SITE.yearsExp}+ years of expertise and our
            10-year workmanship guarantee.
          </p>
        </div>
      </section>

      {/* ── Individual service sections ────────────────────────── */}
      {SERVICES.map((service, i) => (
        <section
          key={service.id}
          id={service.slug}
          className={`section py-20 lg:py-24 ${i % 2 === 0 ? "bg-white" : "bg-brand-cream"}`}
        >
          <div className="container-lg">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                i % 2 !== 0 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative ${i % 2 !== 0 ? "lg:col-start-2" : ""}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-dark">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Gold corner accent */}
                  <div className="absolute top-0 left-0 w-12 h-1 bg-brand-gold rounded-br-sm" />
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 !== 0 ? "lg:col-start-1" : ""}>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-3">
                  Service
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-black mb-4 leading-tight">
                  {service.title}
                </h2>
                <span className="block w-10 h-[3px] bg-brand-gold mb-5" />
                <p className="text-brand-muted leading-relaxed mb-7">
                  {service.fullDesc}
                </p>

                {/* Benefits */}
                <div className="mb-7">
                  <h3 className="font-semibold text-brand-black text-sm mb-3 uppercase tracking-wide">
                    Key Benefits
                  </h3>
                  <ul className="space-y-2">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-brand-muted">
                        <CheckCircle2 size={16} className="text-brand-gold mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Process */}
                <div className="mb-8">
                  <h3 className="font-semibold text-brand-black text-sm mb-3 uppercase tracking-wide">
                    Our Process
                  </h3>
                  <ol className="space-y-2">
                    {service.process.map((step, s) => (
                      <li key={s} className="flex items-start gap-3 text-sm text-brand-muted">
                        <span className="w-5 h-5 rounded-full bg-brand-gold/15 text-brand-gold text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {s + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <Button href="/contact" variant="gold" size="md" className="group">
                  Get a Free Quote
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── Handyman callout ───────────────────────────────────── */}
      <section className="section py-20 bg-brand-black">
        <div className="container-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-brand-gold/15 flex items-center justify-center mb-6">
                <Hammer size={26} className="text-brand-gold" />
              </div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-3">
                More Than Just Tubs
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                One Trusted Expert.<br />All the Small Jobs.
              </h2>
              <span className="block w-10 h-[3px] bg-brand-gold mb-5" />
              <p className="text-white/60 leading-relaxed mb-8">
                Skip the hassle of finding multiple contractors. Our handyman services
                cover the everyday repairs and improvements that keep your home in top
                shape — handled by the same professional you already trust.
              </p>
              <Button href="/contact" variant="gold" size="md" className="group">
                Book Handyman Service
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HANDYMAN_OFFERINGS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white/70 hover:border-brand-gold/40 hover:text-white transition-all duration-200"
                >
                  <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
