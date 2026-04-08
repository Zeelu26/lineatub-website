import { ShieldCheck, Award, Clock, DollarSign, Smile, Wrench } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SITE }          from "@/lib/constants";

const reasons = [
  {
    icon:  ShieldCheck,
    title: "10-Year Workmanship Guarantee",
    desc:  "We stand behind every job with a full 10-year guarantee. If something isn't right, we make it right — no questions, no hassle.",
  },
  {
    icon:  Award,
    title: `${SITE.yearsExp}+ Years of Proven Expertise`,
    desc:  "Hundreds of refinishing jobs completed across Essex County. We've seen — and solved — every tub and tile situation imaginable.",
  },
  {
    icon:  DollarSign,
    title: "Save Up to 80% vs. Replacement",
    desc:  "A full tub replacement can cost $2,000–$5,000+. Our refinishing delivers the same stunning result for a fraction of that price.",
  },
  {
    icon:  Clock,
    title: "Fast, Clean, Minimal Disruption",
    desc:  "Most jobs are done in a single day. No demolition, no contractors in and out for weeks. Just a beautiful result — fast.",
  },
  {
    icon:  Smile,
    title: "Honest Pricing, No Surprises",
    desc:  "Your quote is your price. No hidden fees, no upsells. We believe in straightforward, honest business every time.",
  },
  {
    icon:  Wrench,
    title: "One Expert for Everything",
    desc:  "Need more than refinishing? Our handyman services mean you get one trusted professional for all the smaller jobs around your home.",
  },
] as const;

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section py-20 lg:py-28 bg-brand-black">
      <div className="container-lg">
        <SectionHeader
          eyebrow="Why Line-A-Tub"
          title="The Clear Choice in Northern NJ"
          subtitle="We don't just refinish tubs — we deliver an experience that earns trust, builds relationships, and produces results you'll love for years."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-gold/40 hover:bg-white/8 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-gold/15 flex items-center justify-center mb-5 group-hover:bg-brand-gold/25 transition-colors duration-300">
                <Icon size={22} className="text-brand-gold" />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2 leading-snug">
                {title}
              </h3>
              <p className="text-sm text-white/55 leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
