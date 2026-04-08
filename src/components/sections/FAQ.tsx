"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQS }          from "@/lib/constants";
import { cn }            from "@/lib/utils";

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className={cn(
        "border rounded-xl overflow-hidden transition-all duration-200",
        open ? "border-brand-gold/40 bg-brand-gold/[0.03]" : "border-gray-200 bg-white",
      )}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-brand-gold/[0.04] transition-colors duration-150"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="font-semibold text-brand-black text-sm sm:text-base leading-snug">
          {q}
        </span>
        <span className="shrink-0 text-brand-gold">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <p className="px-6 pb-5 text-sm text-brand-muted leading-relaxed">
          {a}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="section py-20 lg:py-28 bg-brand-cream">
      <div className="container-md">
        <SectionHeader
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before booking. Can't find your answer? Call us — we're happy to help."
        />

        <div className="space-y-3">
          {FAQS.map(({ q, a }, i) => (
            <FAQItem key={i} q={q} a={a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
