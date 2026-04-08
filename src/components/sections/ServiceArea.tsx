import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICE_AREAS, SITE } from "@/lib/constants";
import { Button }              from "@/components/ui/Button";

export function ServiceArea() {
  return (
    <section id="service-area" className="section py-20 lg:py-28 bg-white">
      <div className="container-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — copy */}
          <div>
            <SectionHeader
              eyebrow="Where We Work"
              title="Proudly Serving Northern New Jersey"
              subtitle={`Based in ${SITE.serviceArea}, we travel throughout Essex County and surrounding communities to deliver premium refinishing results right to your door.`}
              align="left"
            />

            {/* Area grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
              {SERVICE_AREAS.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-1.5 text-sm text-brand-muted"
                >
                  <MapPin size={12} className="text-brand-gold shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <p className="text-sm text-brand-muted mb-6">
              Don&apos;t see your town? Call us — we likely cover your area.
            </p>

            <Button href={SITE.phoneHref} variant="gold" size="md">
              Check Your Area
            </Button>
          </div>

          {/* Right — visual card */}
          <div className="relative">
            <div className="rounded-2xl bg-brand-black p-8 lg:p-10 text-white overflow-hidden">
              {/* Background decoration */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: "radial-gradient(circle at 70% 30%, #C9952A 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-gold/15 flex items-center justify-center mb-6">
                  <MapPin size={26} className="text-brand-gold" />
                </div>

                <h3 className="font-display text-2xl font-bold mb-3">
                  Livingston, NJ &amp; Surrounding Areas
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6">
                  We serve all of Essex County and neighboring communities across
                  Northern New Jersey. Free, no-obligation quotes — just give us a call or
                  fill out the form.
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-2xl font-bold text-brand-gold">{SITE.yearsExp}+</p>
                    <p className="text-xs text-white/50 mt-0.5">Years local</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-brand-gold">{SITE.jobsDone}</p>
                    <p className="text-xs text-white/50 mt-0.5">Jobs in NJ</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
