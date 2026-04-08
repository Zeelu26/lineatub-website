import Link from "next/link";
import {
  Sparkles, Wrench, Grid3X3, Zap, Layers, Hammer,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICES }      from "@/lib/constants";
import { cn }            from "@/lib/utils";

// Map icon string → Lucide component
const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  wrench:   Wrench,
  grid:     Grid3X3,
  zap:      Zap,
  layers:   Layers,
  tool:     Hammer,
};

export function ServicesOverview() {
  return (
    <section id="services" className="section py-20 lg:py-28 bg-white">
      <div className="container-lg">
        <SectionHeader
          eyebrow="What We Do"
          title="Expert Services, Flawless Results"
          subtitle="From a single chip repair to a complete bathroom restoration — every job receives the same professional care and attention to detail."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon] ?? Wrench;
            const isHandyman = service.id === "handyman";

            return (
              <Link
                key={service.id}
                href={`/services#${service.slug}`}
                className={cn(
                  "group relative flex flex-col p-7 rounded-2xl border transition-all duration-300",
                  "hover:shadow-card hover:-translate-y-1",
                  isHandyman
                    ? "border-brand-gold/30 bg-brand-black text-white hover:border-brand-gold/60"
                    : "border-gray-100 bg-white hover:border-brand-gold/30 hover:bg-brand-cream/30",
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300",
                    isHandyman
                      ? "bg-brand-gold/20 group-hover:bg-brand-gold/30"
                      : "bg-brand-gold/10 group-hover:bg-brand-gold/20",
                  )}
                >
                  <Icon
                    size={22}
                    className={cn(
                      "transition-colors duration-300",
                      isHandyman ? "text-brand-gold-light" : "text-brand-gold",
                    )}
                  />
                </div>

                {/* Popular badge */}
                {i === 0 && (
                  <span className="absolute top-5 right-5 text-[10px] font-bold tracking-widest uppercase px-2 py-1 bg-brand-gold text-white rounded-full">
                    Most Popular
                  </span>
                )}

                <h3
                  className={cn(
                    "font-display text-lg font-bold mb-2 leading-snug",
                    isHandyman ? "text-white" : "text-brand-black",
                  )}
                >
                  {service.title}
                </h3>

                <p
                  className={cn(
                    "text-sm leading-relaxed flex-1 mb-5",
                    isHandyman ? "text-white/60" : "text-brand-muted",
                  )}
                >
                  {service.shortDesc}
                </p>

                <div
                  className={cn(
                    "flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200",
                    isHandyman
                      ? "text-brand-gold-light group-hover:text-brand-gold"
                      : "text-brand-gold group-hover:text-brand-gold-light",
                  )}
                >
                  Learn more
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
