import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TESTIMONIALS }  from "@/lib/constants";

export function Testimonials() {
  return (
    <section id="testimonials" className="section py-20 lg:py-28 bg-brand-cream">
      <div className="container-lg">
        <SectionHeader
          eyebrow="What Customers Say"
          title="Trusted by Homeowners Across NJ"
          subtitle="Don't take our word for it. Here's what real customers say about their experience with Line-A-Tub."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="group flex flex-col bg-white rounded-2xl p-7 shadow-card hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 border border-gray-100"
            >
              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, s) => (
                  <Star key={s} size={14} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>

              {/* Quote icon */}
              <Quote size={24} className="text-brand-gold/30 mb-3 -scale-x-100" />

              {/* Review text */}
              <p className="text-sm text-brand-muted leading-relaxed flex-1 mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Divider */}
              <div className="h-px bg-gray-100 mb-5" />

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-brand-black text-sm">{t.name}</p>
                  <p className="text-xs text-brand-muted">{t.location}</p>
                </div>
                <span className="text-xs font-medium text-brand-gold bg-brand-gold/10 px-2.5 py-1 rounded-full">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Google rating callout */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="fill-brand-gold text-brand-gold" />
              ))}
            </div>
            <div>
              <p className="font-bold text-brand-black text-lg leading-none">5.0</p>
              <p className="text-xs text-brand-muted">Google Rating</p>
            </div>
          </div>
          <div className="hidden sm:block w-px h-10 bg-gray-200" />
          <p className="text-sm text-brand-muted text-center sm:text-left max-w-xs">
            Consistently rated 5 stars by homeowners across Livingston, Essex County, and Northern NJ.
          </p>
        </div>
      </div>
    </section>
  );
}
