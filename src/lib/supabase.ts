// ─────────────────────────────────────────────────────────────────
//  Supabase client — browser-safe (anon key only)
// ─────────────────────────────────────────────────────────────────
import { createClient } from "@supabase/supabase-js";

const supabaseUrl  = process.env.NEXT_PUBLIC_SUPABASE_URL  ?? "";
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

if (!supabaseUrl || !supabaseAnon) {
  // Graceful warning — app still functions; forms fall back to API route only
  if (typeof window !== "undefined") {
    console.warn(
      "[Line-A-Tub] Supabase env vars not set. " +
      "Copy .env.local.example to .env.local and fill in your keys."
    );
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnon);

// ─────────────────────────────────────────────────────────────────
//  Server-only admin client (used in API routes — never import
//  this in client components)
// ─────────────────────────────────────────────────────────────────
export function createAdminClient() {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!serviceKey) {
    throw new Error(
      "SUPABASE_SERVICE_ROLE_KEY is not set. Add it to .env.local."
    );
  }
  return createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false },
  });
}
