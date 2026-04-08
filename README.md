# Line-A-Tub Website

Modern, premium website for Line-A-Tub — bathtub refinishing, reglazing, and handyman services in Livingston, NJ.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Supabase

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:
- Your Supabase project URL and keys (see Supabase setup below)
- Your real phone number and business info

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for production

```bash
npm run build
npm run start
```

---

## Customization Checklist

All business info lives in **one file**: `src/lib/constants.ts`

Open it and update:
- `SITE.phone` and `SITE.phoneHref` — your real phone number
- `SITE.email` — your business email
- `SITE.yearsExp` — years in business
- `SITE.jobsDone` — number of jobs completed
- `SITE.social` — your Facebook, Instagram, Google links
- `SERVICES` — adjust service descriptions as needed
- `TESTIMONIALS` — replace with real customer reviews
- `SERVICE_AREAS` — add/remove towns you serve

### Replacing placeholder images

1. Add real before/after photos to `/public/images/gallery/`
2. Update `src/app/gallery/page.tsx` — the `galleryItems` array
3. Update `src/components/sections/BeforeAfterSlider.tsx` — the `PAIRS` array

---

## Supabase Setup

### 1. Create a project
Go to [supabase.com](https://supabase.com) → New Project

### 2. Create the leads table

Run this in the **SQL Editor** in your Supabase dashboard:

```sql
-- Create the leads table
CREATE TABLE leads (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at   TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name         TEXT NOT NULL,
  phone        TEXT NOT NULL,
  email        TEXT NOT NULL,
  service      TEXT NOT NULL,
  message      TEXT,
  status       TEXT DEFAULT 'new' CHECK (status IN ('new','contacted','booked','completed','archived')),
  ip_address   TEXT,
  user_agent   TEXT
);

-- Enable Row Level Security
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Only the service role (server-side API) can insert and read
CREATE POLICY "Service role only"
  ON leads
  USING (false)
  WITH CHECK (false);

-- Index for fast queries by status and date
CREATE INDEX idx_leads_status     ON leads(status);
CREATE INDEX idx_leads_created_at ON leads(created_at DESC);
```

### 3. Get your keys

In Supabase dashboard → Settings → API:
- Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- Copy **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Copy **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (keep secret, never expose)

### 4. Viewing leads

In Supabase dashboard → Table Editor → `leads`

You'll see all incoming quote requests there. You can also filter by `status` to track your pipeline.

---

## Deployment (Vercel — Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → import your repo
3. Add all environment variables from `.env.local` in Vercel's project settings
4. Deploy

That's it — Vercel auto-deploys on every push to main.

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Homepage
│   ├── services/page.tsx   # Services page
│   ├── gallery/page.tsx    # Gallery page
│   ├── contact/page.tsx    # Contact/Quote page
│   ├── api/contact/        # Quote form API route
│   ├── layout.tsx          # Root layout (fonts, header, footer)
│   └── globals.css         # Global styles
│
├── components/
│   ├── layout/             # Header, Footer, MobileCallButton
│   ├── sections/           # Homepage section components
│   ├── contact/            # Quote form
│   └── ui/                 # Reusable UI: Button, SectionHeader
│
└── lib/
    ├── constants.ts        # ← ALL business info lives here
    ├── types.ts            # TypeScript interfaces
    ├── supabase.ts         # Supabase client
    └── utils.ts            # Helper utilities
```

---

## Security Features

- **Honeypot field** — invisible form field that bots fill, humans don't
- **Server-side validation** — all form data re-validated on the API route with Zod
- **Rate limiting** — max 5 submissions per IP per minute
- **Security headers** — X-Frame-Options, X-Content-Type-Options, etc. (next.config.ts)
- **No secrets exposed** — service role key only used server-side
- **RLS on Supabase** — leads table locked down to service role only

---

## Adding Google Analytics

1. Get your GA4 measurement ID (G-XXXXXXXX)
2. Add to `src/app/layout.tsx`:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

// Inside <html>:
<GoogleAnalytics gaId="G-XXXXXXXX" />
```

---

## License

Built for Line-A-Tub. All rights reserved.
