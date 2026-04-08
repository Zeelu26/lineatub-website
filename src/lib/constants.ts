// ─────────────────────────────────────────────────────────────────
//  Site-wide constants — update these to match your business info
// ─────────────────────────────────────────────────────────────────

export const SITE = {
  name:        "Line-A-Tub",
  tagline:     "New Jersey's Premier Bathtub Refinishing Specialist",
  description: "Professional bathtub refinishing, reglazing, tile restoration, and handyman services in Livingston, NJ. Trusted by homeowners across Essex County for 15+ years.",
  phone:       "(XXX) XXX-XXXX",          // ← Replace with real number
  phoneHref:   "tel:+1XXXXXXXXXX",        // ← Replace e.g. tel:+19735550123
  email:       "info@lineatub.com",
  address:     "Livingston, NJ 07039",
  serviceArea: "Livingston, NJ & Surrounding Areas",
  yearsExp:    15,
  jobsDone:    "1,200+",
  satisfaction:"100%",
  guarantee:   "10-Year Workmanship Guarantee",
  social: {
    facebook:  "https://facebook.com/lineatub",   // ← Update
    instagram: "https://instagram.com/lineatub",  // ← Update
    google:    "https://g.page/lineatub",          // ← Update
  },
} as const;

export const NAV_LINKS = [
  { label: "Services",      href: "/services"      },
  { label: "Gallery",       href: "/gallery"        },
  { label: "Testimonials",  href: "/#testimonials"  },
  { label: "Service Area",  href: "/#service-area"  },
  { label: "Contact",       href: "/contact"        },
] as const;

export const SERVICES = [
  {
    id:          "bathtub-refinishing",
    slug:        "bathtub-refinishing",
    icon:        "sparkles",
    title:       "Bathtub Refinishing & Reglazing",
    shortDesc:   "Restore your worn tub to a like-new finish — without the cost of full replacement.",
    fullDesc:    "Our professional bathtub refinishing and reglazing service transforms dull, scratched, or discolored tubs into showroom-quality surfaces. Using industrial-grade coatings and our proven multi-step process, we deliver a finish that lasts 10–15 years with proper care — at a fraction of replacement cost.",
    benefits:    ["Saves up to 80% vs. full replacement", "Completed in 4–6 hours", "Durable 10–15 year finish", "Any color available", "No demolition or mess"],
    process:     ["Thorough surface cleaning and degreasing", "Chip, crack, and scratch repair", "Etching and bonding agent application", "Premium coating application (2–3 coats)", "Final inspection and cure time briefing"],
    image:       "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80",
  },
  {
    id:          "bathtub-repair",
    slug:        "bathtub-repair",
    icon:        "wrench",
    title:       "Bathtub Repair",
    shortDesc:   "Cracks, chips, and damage repaired to an invisible, seamless finish.",
    fullDesc:    "Chips, cracks, and holes in your tub are not just eyesores — they can worsen over time and lead to water damage. Our expert repair service restores structural integrity and surface appearance so damage becomes completely invisible.",
    benefits:    ["Invisible repairs", "Prevents further damage", "Same-day service available", "Works on any tub material", "Matched to existing color"],
    process:     ["Damage assessment and cleaning", "Structural repair and filler application", "Color-matching to existing surface", "Refinishing over repaired area", "Polish and quality inspection"],
    image:       "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id:          "tile-refinishing",
    slug:        "tile-refinishing",
    icon:        "grid",
    title:       "Tile Refinishing",
    shortDesc:   "Bring your bathroom tiles and grout back to life — no demo required.",
    fullDesc:    "Outdated, stained, or damaged bathroom tiles don't have to mean an expensive renovation. Our tile refinishing service revitalizes your existing tile surfaces with a fresh, durable coating that looks brand new.",
    benefits:    ["No tile removal needed", "Choose a new color or keep original", "Grout line restoration", "Mold and mildew resistant finish", "Ready to use in 24–48 hours"],
    process:     ["Deep cleaning and degreasing", "Grout line repair if needed", "Bonding primer application", "Two-coat topcoat system", "Sealing and finishing"],
    image:       "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id:          "crack-chip-repair",
    slug:        "crack-chip-repair",
    icon:        "zap",
    title:       "Crack & Chip Repair",
    shortDesc:   "Precision repairs that blend seamlessly with any surface or color.",
    fullDesc:    "Small cracks and chips can spread and worsen if left untreated. Our precision crack and chip repair service fills, bonds, and finishes damaged areas to an undetectable result — extending the life of your tub or tile by years.",
    benefits:    ["Color-matched to perfection", "Permanent structural bond", "Fast turnaround", "Prevents water intrusion", "Works on fiberglass, acrylic, porcelain"],
    process:     ["Damage documentation and assessment", "Surface preparation and cleaning", "Filler and bonding compound application", "Color matching and topcoat", "Blend and finish polish"],
    image:       "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
  },
  {
    id:          "surface-restoration",
    slug:        "surface-restoration",
    icon:        "layers",
    title:       "Bathroom Surface Restoration",
    shortDesc:   "Complete bathroom surface makeovers — vanities, sinks, counters, and more.",
    fullDesc:    "Beyond tubs and tiles, we restore all bathroom surfaces including vanity tops, sinks, countertops, and shower surrounds. A full surface restoration can transform your entire bathroom aesthetic without a single demo.",
    benefits:    ["Complete bathroom transformation", "Vanities, sinks, counters, surrounds", "Dozens of finish options", "Done in 1–2 days", "Dramatically cheaper than remodel"],
    process:     ["Consultation and finish selection", "Full surface preparation", "Primer and bonding coat application", "Topcoat and color application", "Final sealing and inspection"],
    image:       "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80",
  },
  {
    id:          "handyman",
    slug:        "handyman",
    icon:        "tool",
    title:       "Handyman Services",
    shortDesc:   "One trusted expert for all the small jobs around your home.",
    fullDesc:    "From fixture installation to wall repairs, we handle the smaller jobs that make a big difference. Skip the hassle of hiring multiple contractors — one trusted professional handles it all with the same care and quality you expect from Line-A-Tub.",
    benefits:    ["No job too small", "Same trusted professional", "Honest pricing, no surprises", "Fast scheduling", "Quality guaranteed"],
    process:     ["Free phone consultation", "On-site assessment", "Clear estimate provided", "Professional execution", "Final walkthrough and sign-off"],
    image:       "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
  },
] as const;

export const HANDYMAN_OFFERINGS = [
  "Faucet & fixture installation",
  "Toilet replacement & repair",
  "Caulking & sealing",
  "Shower door installation",
  "Mirror & shelf installation",
  "Wall patching & repair",
  "Cabinet hardware installation",
  "Small tile replacement",
  "Door & lock adjustments",
  "Minor plumbing repairs",
] as const;

export const TESTIMONIALS = [
  {
    name:    "Maria T.",
    location:"Livingston, NJ",
    rating:  5,
    text:    "I was about to spend $3,000 replacing my tub. Line-A-Tub made it look brand new for a fraction of the price. The finish is absolutely flawless — you'd never know it was refinished. Highly recommend.",
    service: "Bathtub Refinishing",
  },
  {
    name:    "James R.",
    location:"Short Hills, NJ",
    rating:  5,
    text:    "Professional from start to finish. He showed up on time, explained everything clearly, and the result exceeded my expectations. The tub looks better than when we first moved in. Will absolutely use again.",
    service: "Bathtub Reglazing",
  },
  {
    name:    "Sandra K.",
    location:"Millburn, NJ",
    rating:  5,
    text:    "Had a crack in my fiberglass tub that I thought meant replacement. He repaired it so well I genuinely cannot find where the crack was. Saved me thousands. Honest, skilled, and reliable.",
    service: "Crack Repair",
  },
  {
    name:    "Robert M.",
    location:"West Orange, NJ",
    rating:  5,
    text:    "The tile refinishing transformed our master bathroom completely. What was a dated pink-tile bathroom is now a clean, modern white spa. The quality is exceptional and the price was very fair.",
    service: "Tile Refinishing",
  },
  {
    name:    "Lauren P.",
    location:"Maplewood, NJ",
    rating:  5,
    text:    "Used Line-A-Tub for both bathtub refinishing and some handyman work. Everything was done perfectly, on schedule, and the price was exactly what was quoted. A real professional — I've already recommended him to three friends.",
    service: "Refinishing + Handyman",
  },
  {
    name:    "David C.",
    location:"Montclair, NJ",
    rating:  5,
    text:    "Incredible results on a badly stained and chipped acrylic tub. The whole job was done in an afternoon and the tub looks factory-new. If you're on the fence about refinishing vs. replacing — call Line-A-Tub first.",
    service: "Bathtub Restoration",
  },
] as const;

export const SERVICE_AREAS = [
  "Livingston", "Short Hills", "Millburn", "Maplewood",
  "West Orange", "South Orange", "Montclair", "Verona",
  "Cedar Grove", "Caldwell", "Roseland", "Essex Fells",
  "Chatham", "Madison", "Summit", "Springfield",
  "Bloomfield", "Nutley", "Belleville", "Newark",
] as const;

export const FAQS = [
  {
    q: "How long does bathtub refinishing take?",
    a: "Most refinishing jobs are completed in 4–6 hours. The surface needs 24 hours to cure fully before use. We'll walk you through everything on the day of service.",
  },
  {
    q: "How long will the refinished surface last?",
    a: "With proper care, our refinishing work lasts 10–15 years. We back our work with a 10-year workmanship guarantee. We'll give you simple maintenance instructions to maximize longevity.",
  },
  {
    q: "Is refinishing cheaper than replacement?",
    a: "Absolutely. Refinishing typically costs 70–80% less than tub replacement. A full replacement — including plumbing, demolition, and a new unit — can run $2,000–$5,000+. Refinishing delivers the same visual result at a fraction of the cost.",
  },
  {
    q: "Can you match my existing tub color?",
    a: "Yes. We can match virtually any color or switch to a completely different shade. White, biscuit, bone, grey, and custom colors are all available. We'll confirm the color match before we begin.",
  },
  {
    q: "What types of tubs can you refinish?",
    a: "We work on fiberglass, acrylic, cast iron, porcelain, and steel tubs. We also refinish tile surrounds, vanity tops, sinks, and shower pans.",
  },
  {
    q: "Do I need to be home during the job?",
    a: "You don't need to be present the entire time, but we ask that someone is home at the start and end of the job so we can walk through the result with you and answer any questions.",
  },
  {
    q: "Do you offer free quotes?",
    a: "Yes — always. Contact us by phone or through our quote form and we'll provide a clear, no-obligation estimate. No pressure, no hidden fees.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Livingston and all of Essex County, including Short Hills, Millburn, West Orange, Montclair, Maplewood, and surrounding northern New Jersey communities.",
  },
] as const;
