"use client";

import { Phone } from "lucide-react";
import { SITE }  from "@/lib/constants";

/**
 * Sticky call-to-action button visible only on mobile.
 * Appears at the bottom of the screen for instant tap-to-call.
 */
export function MobileCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden">
      <a
        href={SITE.phoneHref}
        className="flex items-center justify-center gap-3 w-full py-4 bg-brand-gold hover:bg-brand-gold-light text-white font-bold text-base transition-colors duration-200 shadow-gold-lg"
        aria-label={`Call ${SITE.name} now`}
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <Phone size={20} className="relative z-10" />
            <span className="absolute inset-0 rounded-full bg-white/20 animate-ping" />
          </div>
          <span>Call Now — {SITE.phone}</span>
        </div>
      </a>
    </div>
  );
}
