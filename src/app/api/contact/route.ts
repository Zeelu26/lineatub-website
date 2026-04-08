import { NextRequest, NextResponse } from "next/server";
import { z }                        from "zod";

// ── Rate-limiting store (in-memory, resets on redeploy) ──────────
// For production at scale, swap this for Redis / Upstash.
const rateLimitStore = new Map<string, { count: number; firstReq: number }>();

const RATE_LIMIT_MAX    = parseInt(process.env.RATE_LIMIT_MAX    ?? "5", 10);
const RATE_LIMIT_WINDOW = parseInt(process.env.RATE_LIMIT_WINDOW_MS ?? "60000", 10);

function rateLimit(ip: string): boolean {
  const now   = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now - entry.firstReq > RATE_LIMIT_WINDOW) {
    rateLimitStore.set(ip, { count: 1, firstReq: now });
    return true; // allowed
  }

  if (entry.count >= RATE_LIMIT_MAX) return false; // blocked

  entry.count++;
  return true; // allowed
}

// ── Validation schema (mirror of front-end schema) ───────────────
const contactSchema = z.object({
  name: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-zA-Z\s'-]+$/),
  phone: z
    .string()
    .min(10)
    .max(20)
    .regex(/^[\d\s\-().+]+$/),
  email: z
    .string()
    .email()
    .max(120),
  service: z
    .string()
    .min(1)
    .max(100),
  message: z
    .string()
    .min(10)
    .max(1000),
  honeypot: z
    .string()
    .max(0), // must be empty — bots fill this
});

// ── POST handler ─────────────────────────────────────────────────
export async function POST(request: NextRequest) {
  // 1. Rate limiting
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (!rateLimit(ip)) {
    return NextResponse.json(
      { success: false, message: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  // 2. Parse body
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request format." },
      { status: 400 },
    );
  }

  // 3. Validate
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Validation failed. Please check your inputs.",
        errors:  parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  // 4. Honeypot check — double safety
  if (parsed.data.honeypot !== "" && parsed.data.honeypot !== undefined) {
    // Silently accept to avoid bot detection awareness
    return NextResponse.json({ success: true, message: "Quote request received." });
  }

  const { name, phone, email, service, message } = parsed.data;

  // 5. Save to Supabase
  try {
    const supabaseUrl     = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseService = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (supabaseUrl && supabaseService) {
      // Dynamic import to avoid build-time issues when env vars aren't set
      const { createClient } = await import("@supabase/supabase-js");
      const adminClient = createClient(supabaseUrl, supabaseService, {
        auth: { persistSession: false },
      });

      const { error } = await adminClient.from("leads").insert({
        name,
        phone,
        email,
        service,
        message,
        status:     "new",
        ip_address: ip,
        user_agent: request.headers.get("user-agent") ?? "",
      });

      if (error) {
        console.error("[Line-A-Tub] Supabase insert error:", error.message);
        // Don't return error to user — log and continue
      }
    }
  } catch (err) {
    console.error("[Line-A-Tub] Supabase error:", err);
    // Non-fatal — continue to success response
  }

  // 6. (Optional) Email notification
  // Uncomment and configure when you add an email provider:
  //
  // try {
  //   await sendNotificationEmail({ name, phone, email, service, message });
  // } catch (err) {
  //   console.error("[Line-A-Tub] Email notification failed:", err);
  // }

  return NextResponse.json(
    { success: true, message: "Your quote request has been received. We'll be in touch shortly." },
    { status: 200 },
  );
}

// Only POST is allowed
export async function GET() {
  return NextResponse.json({ message: "Method not allowed." }, { status: 405 });
}
