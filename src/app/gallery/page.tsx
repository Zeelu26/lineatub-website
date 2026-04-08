import type { Metadata } from "next";
import Image             from "next/image";
import { FinalCTA }      from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Gallery | Before & After Results — Line-A-Tub, Livingston NJ",
  description:
    "View real before and after results from our bathtub refinishing, reglazing, and tile restoration projects across Livingston and Essex County, NJ.",
};

// ── Gallery data ────────────────────────────────────────────────
// REPLACE these with real before/after photos from your jobs.
// Images should be named descriptively: e.g., /images/gallery/tub-1-before.jpg
const galleryItems = [
  {
    id:      1,
    title:   "Acrylic Tub Refinishing",
    service: "Bathtub Refinishing",
    location:"Livingston, NJ",
    before:  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id:      2,
    title:   "Tile & Grout Restoration",
    service: "Tile Refinishing",
    location:"Short Hills, NJ",
    before:  "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id:      3,
    title:   "Cast Iron Reglazing",
    service: "Bathtub Reglazing",
    location:"Millburn, NJ",
    before:  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id:      4,
    title:   "Fiberglass Crack Repair",
    service: "Crack & Chip Repair",
    location:"West Orange, NJ",
    before:  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id:      5,
    title:   "Full Bathroom Restoration",
    service: "Surface Restoration",
    location:"Montclair, NJ",
    before:  "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
  {
    id:      6,
    title:   "Vanity Top Refinishing",
    service: "Surface Restoration",
    location:"Maplewood, NJ",
    before:  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
    after:   "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=600&q=80",
  },
] as const;

export default function GalleryPage() {
  return (
    <>
      {/* ── Page hero ──────────────────────────────────────────── */}
      <section className="relative bg-brand-black pt-32 pb-16 overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gold-gradient" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-brand-gold mb-4">
            Real Results
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5">
            Before &amp; After Gallery
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Every project tells a story. See the transformations we&apos;ve delivered
            for homeowners across Northern New Jersey.
          </p>
        </div>
      </section>

      {/* ── Gallery grid ───────────────────────────────────────── */}
      <section className="section py-16 lg:py-24 bg-white">
        <div className="container-lg">
          {/* Info note */}
          <div className="mb-10 p-4 bg-brand-gold/10 border border-brand-gold/30 rounded-xl text-sm text-brand-charcoal text-center">
            <strong>📸 Owner note:</strong> Replace the placeholder images below with real before/after photos from your jobs.
            Add them to <code className="bg-black/10 px-1 rounded text-xs">/public/images/gallery/</code> and update the{" "}
            <code className="bg-black/10 px-1 rounded text-xs">galleryItems</code> array in{" "}
            <code className="bg-black/10 px-1 rounded text-xs">src/app/gallery/page.tsx</code>.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {galleryItems.map((item) => (
              <div key={item.id} className="group rounded-2xl overflow-hidden bg-brand-cream border border-gray-100 hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                {/* Before image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.before}
                    alt={`${item.title} - before`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 bg-brand-black/70 backdrop-blur-sm rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      Before
                    </span>
                  </div>
                </div>

                {/* Arrow divider */}
                <div className="flex items-center justify-center py-2 bg-brand-gold/10 border-y border-brand-gold/20">
                  <span className="text-brand-gold text-lg font-bold tracking-widest">↓</span>
                </div>

                {/* After image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.after}
                    alt={`${item.title} - after`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute bottom-3 left-3">
                    <span className="px-3 py-1 bg-brand-gold/90 backdrop-blur-sm rounded-full text-xs font-bold text-white uppercase tracking-wider">
                      After
                    </span>
                  </div>
                </div>

                {/* Meta */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-brand-black text-base mb-1">{item.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-brand-gold font-semibold">{item.service}</span>
                    <span className="text-xs text-brand-muted">{item.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
