"use client";

import { useState } from "react";
import { useForm }  from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z }        from "zod";
import { CheckCircle2, Loader2, AlertCircle, Send } from "lucide-react";
import { Button }   from "@/components/ui/Button";
import { SERVICES } from "@/lib/constants";
import { cn }       from "@/lib/utils";

// ── Zod schema ───────────────────────────────────────────────────
const schema = z.object({
  name: z
    .string()
    .min(2,  "Name must be at least 2 characters")
    .max(80, "Name is too long")
    .regex(/^[a-zA-Z\s'-]+$/, "Name contains invalid characters"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[\d\s\-().+]+$/, "Invalid phone number format"),
  email: z
    .string()
    .email("Enter a valid email address")
    .max(120, "Email is too long"),
  service: z.string().min(1, "Please select a service"),
  message: z
    .string()
    .min(10, "Please describe your project (min 10 characters)")
    .max(1000, "Message is too long (max 1000 characters)"),
  honeypot: z.string().max(0, "Bot detected"), // must stay empty
});

type FormData = z.infer<typeof schema>;

// ── Field component ──────────────────────────────────────────────
function Field({
  label,
  error,
  required,
  children,
}: {
  label:    string;
  error?:   string;
  required?: boolean;
  children:  React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-brand-black">
        {label}
        {required && <span className="text-brand-gold ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs text-red-500">
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass = cn(
  "w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-brand-black text-sm",
  "placeholder:text-gray-400",
  "focus:outline-none focus:ring-2 focus:ring-brand-gold/40 focus:border-brand-gold",
  "transition-all duration-200",
);

// ── Main form ────────────────────────────────────────────────────
export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { honeypot: "" },
  });

  const message = watch("message", "");

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        setServerError(json.message ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-6 bg-brand-cream rounded-2xl border border-brand-gold/30">
        <div className="w-16 h-16 rounded-full bg-brand-gold/15 flex items-center justify-center mb-5">
          <CheckCircle2 size={32} className="text-brand-gold" />
        </div>
        <h3 className="font-display text-2xl font-bold text-brand-black mb-3">
          Quote Request Received!
        </h3>
        <p className="text-brand-muted max-w-sm leading-relaxed mb-6">
          Thank you for reaching out. We&apos;ll review your request and get back to you
          within a few hours — usually same day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-brand-gold hover:underline font-medium"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 bg-white rounded-2xl p-6 sm:p-8 shadow-card border border-gray-100"
      noValidate
    >
      {/* Honeypot — visually hidden, bots fill it */}
      <input
        type="text"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute opacity-0 pointer-events-none"
        autoComplete="off"
        {...register("honeypot")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Your Name" error={errors.name?.message} required>
          <input
            type="text"
            placeholder="Jane Smith"
            className={cn(inputClass, errors.name && "border-red-400 focus:border-red-400 focus:ring-red-200")}
            autoComplete="name"
            {...register("name")}
          />
        </Field>

        <Field label="Phone Number" error={errors.phone?.message} required>
          <input
            type="tel"
            placeholder="(973) 555-0123"
            className={cn(inputClass, errors.phone && "border-red-400 focus:border-red-400 focus:ring-red-200")}
            autoComplete="tel"
            {...register("phone")}
          />
        </Field>
      </div>

      <Field label="Email Address" error={errors.email?.message} required>
        <input
          type="email"
          placeholder="jane@example.com"
          className={cn(inputClass, errors.email && "border-red-400 focus:border-red-400 focus:ring-red-200")}
          autoComplete="email"
          {...register("email")}
        />
      </Field>

      <Field label="Service Needed" error={errors.service?.message} required>
        <select
          className={cn(inputClass, errors.service && "border-red-400 focus:border-red-400 focus:ring-red-200")}
          {...register("service")}
          defaultValue=""
        >
          <option value="" disabled>Select a service…</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
          <option value="Not sure">Not sure — need advice</option>
        </select>
      </Field>

      <Field label="Project Details" error={errors.message?.message} required>
        <div className="relative">
          <textarea
            rows={4}
            placeholder="Describe your tub, the issue, and anything else helpful (e.g., material, color, location in home)…"
            className={cn(
              inputClass, "resize-none",
              errors.message && "border-red-400 focus:border-red-400 focus:ring-red-200",
            )}
            {...register("message")}
          />
          <span className="absolute bottom-3 right-3 text-xs text-gray-300">
            {message.length}/1000
          </span>
        </div>
      </Field>

      {serverError && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          <AlertCircle size={16} className="shrink-0" />
          {serverError}
        </div>
      )}

      <Button
        type="submit"
        variant="gold"
        size="lg"
        fullWidth
        disabled={status === "loading"}
        className="mt-2"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending Request…
          </>
        ) : (
          <>
            <Send size={18} />
            Send My Free Quote Request
          </>
        )}
      </Button>

      <p className="text-center text-xs text-gray-400 leading-relaxed">
        By submitting, you agree to be contacted about your quote. We respect your privacy and never share your information.
      </p>
    </form>
  );
}
