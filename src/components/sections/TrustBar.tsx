import { ShieldCheck, Award, Clock, ThumbsUp, Star } from "lucide-react";

const badges = [
  { icon: ShieldCheck, text: "10-Year Guarantee"      },
  { icon: Award,       text: "Licensed & Insured"      },
  { icon: Star,        text: "5-Star Rated"            },
  { icon: Clock,       text: "Same-Week Availability" },
  { icon: ThumbsUp,    text: "100% Satisfaction"      },
] as const;

export function TrustBar() {
  return (
    <section className="bg-brand-dark border-y border-white/10 py-5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {badges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm font-medium text-white/70">
              <Icon size={15} className="text-brand-gold shrink-0" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
