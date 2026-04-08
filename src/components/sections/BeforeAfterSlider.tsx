"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn }             from "@/lib/utils";

interface Pair {
  before: string;
  after:  string;
  label:  string;
}

const PAIRS: Pair[] = [
  {
    before: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    after:  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80",
    label:  "Bathtub Refinishing",
  },
  {
    before: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=900&q=80",
    after:  "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80",
    label:  "Tile Restoration",
  },
];

function Slider({ before, after, label }: Pair) {
  const [position,  setPosition]  = useState(50);
  const [dragging,  setDragging]  = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const calcPosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x    = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseMove = useCallback((e: MouseEvent) => {
    if (!dragging) return;
    calcPosition(e.clientX);
  }, [dragging, calcPosition]);

  const onTouchMove = useCallback((e: TouchEvent) => {
    calcPosition(e.touches[0].clientX);
  }, [calcPosition]);

  const stopDrag = useCallback(() => setDragging(false), []);

  useEffect(() => {
    if (dragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup",   stopDrag);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend",  stopDrag);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup",   stopDrag);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend",  stopDrag);
    };
  }, [dragging, onMouseMove, onTouchMove, stopDrag]);

  return (
    <div className="space-y-4">
      <p className="text-center text-sm font-semibold text-brand-gold tracking-widest uppercase">
        {label}
      </p>

      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-dark"
        onMouseDown={(e) => { e.preventDefault(); setDragging(true); calcPosition(e.clientX); }}
        onTouchStart={(e) => { setDragging(true); calcPosition(e.touches[0].clientX); }}
        role="slider"
        aria-label="Before and after comparison slider"
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft")  setPosition(p => Math.max(0,   p - 2));
          if (e.key === "ArrowRight") setPosition(p => Math.min(100, p + 2));
        }}
      >
        {/* AFTER image (bottom layer — full width) */}
        <Image
          src={after}
          alt="After refinishing"
          fill
          className="object-cover"
          draggable={false}
          priority
        />

        {/* BEFORE image (top layer — clipped to left side) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={before}
            alt="Before refinishing"
            fill
            className="object-cover"
            draggable={false}
          />
          {/* Before label */}
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1 bg-brand-black/70 backdrop-blur-sm rounded-full text-xs font-bold text-white tracking-wider uppercase">
              Before
            </span>
          </div>
        </div>

        {/* After label */}
        <div className="absolute bottom-4 right-4">
          <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm rounded-full text-xs font-bold text-white tracking-wider uppercase">
            After
          </span>
        </div>

        {/* Divider handle */}
        <div
          className="absolute top-0 bottom-0 w-[3px] bg-white shadow-dark z-10"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        >
          {/* Circular drag handle */}
          <div
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
              "w-10 h-10 rounded-full bg-white shadow-dark",
              "flex items-center justify-center",
              "transition-transform duration-150",
              dragging && "scale-110",
            )}
          >
            <div className="flex gap-0.5">
              <div className="flex flex-col gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="block w-[2px] h-[2px] rounded-full bg-brand-charcoal" />
                ))}
              </div>
              <div className="flex flex-col gap-0.5">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className="block w-[2px] h-[2px] rounded-full bg-brand-charcoal" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Drag hint — fades after first interaction */}
        {!dragging && position === 50 && (
          <div className="absolute inset-0 flex items-end justify-center pb-16 pointer-events-none">
            <p className="text-xs text-white/60 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
              ← Drag to compare →
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function BeforeAfterSlider() {
  return (
    <section className="section py-20 lg:py-28 bg-brand-cream">
      <div className="container-lg">
        <SectionHeader
          eyebrow="See the Difference"
          title="Before & After"
          subtitle="Our refinishing work speaks for itself. Drag the slider to see the dramatic transformation we deliver on every job."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PAIRS.map((pair) => (
            <Slider key={pair.label} {...pair} />
          ))}
        </div>

        <p className="text-center text-sm text-brand-muted mt-8">
          Replace these placeholder images with real before/after photos from your jobs.
          <br />
          <span className="text-brand-gold font-medium">See all transformations →</span>
          <a href="/gallery" className="ml-1 text-brand-gold hover:underline font-medium">View Gallery</a>
        </p>
      </div>
    </section>
  );
}
