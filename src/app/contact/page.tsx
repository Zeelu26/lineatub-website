import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { QuoteForm }    from "@/components/contact/QuoteForm";
import { SITE }         from "@/lib/constants";

export const metadata: Metadata = {
  title: "Free Quote | Contact Line-A-Tub — Livingston, NJ",
  description:
    "Get a free, no-obligation quote for bathtub refinishing, reglazing, or handyman services in Livingston, NJ. Fast response. Same-week scheduling available.",
};

const contactInfo = [
  {
    icon:  Phone,
    label: "Phone",
    value: SITE.phone,
    href:  SITE.phoneHref,
    note:  "Mon–Sat, 7am–7pm",
  },
  {
    icon:  Mail,
    label: "Email",
    value: SITE.email,
    href:  `mailto:${SITE.email}`,
    note:  "Response within a few hours",
  },
  {
    icon:  MapPin,
    label: "Service Area",
    value: "Livingston, NJ & Essex County",
    href:  undefined,
    note:  "All of Northern New Jersey",
  },
  {
    icon:  Clock,
    label: "Hours",
    value: "Mon–Sat: 7am–7pm",
    href:  undefined,
    note:  "Emergency calls welcome",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <section className="relative bg-brand-black pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-4">
            No Obligation
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Get Your Free Quote
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Tell us about your project and we&apos;ll get back to you fast —
            usually within a few hours. No pressure, no obligation.
          </p>
        </div>
      </section>

      {/* ── Contact layout ─────────────────────────────────────── */}
      <section className="section py-16 lg:py-24 bg-brand-cream">
        <div className="container-lg">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">

            {/* Left: contact info + trust signals */}
            <div className="lg:col-span-2 space-y-8">

              {/* Contact methods */}
              <div>
                <h2 className="font-display text-2xl font-bold text-brand-black mb-6">
                  Reach Us Directly
                </h2>
                <div className="space-y-4">
                  {contactInfo.map(({ icon: Icon, label, value, href, note }) => (
                    <div key={label} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-100">
                      <div className="w-10 h-10 rounded-lg bg-brand-gold/10 flex items-center justify-center shrink-0">
                        <Icon size={18} className="text-brand-gold" />
                      </div>
                      <div>
                        <p className="text-xs text-brand-muted font-medium uppercase tracking-wide mb-0.5">
                          {label}
                        </p>
                        {href ? (
                          <a href={href} className="text-brand-black font-semibold text-sm hover:text-brand-gold transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-brand-black font-semibold text-sm">{value}</p>
                        )}
                        <p className="text-xs text-brand-muted mt-0.5">{note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fast response promise */}
              <div className="p-5 bg-brand-black rounded-2xl text-white relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-5"
                  style={{ backgroundImage: "radial-gradient(circle at 80% 20%, #C9952A, transparent 70%)" }}
                  aria-hidden="true"
                />
                <div className="relative">
                  <MessageCircle size={24} className="text-brand-gold mb-3" />
                  <h3 className="font-display font-bold text-lg mb-2">Fast Response Promise</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    We respond to all quote requests within a few hours — often the same day.
                    Scheduling is typically available within the week.
                  </p>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Free Quotes",
                  "Licensed & Insured",
                  "10-Year Guarantee",
                  "No Hidden Fees",
                  "Same-Week Scheduling",
                  "15+ Years Experience",
                ].map((badge) => (
                  <div key={badge} className="text-center py-3 px-2 bg-white rounded-xl border border-gray-100 text-xs font-semibold text-brand-charcoal">
                    ✓ {badge}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
