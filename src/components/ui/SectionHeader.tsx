import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?:   string;
  title:      string;
  subtitle?:  string;
  align?:     "left" | "center";
  light?:     boolean;  // true = white text (for dark backgrounds)
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align    = "center",
  light    = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-bold tracking-[0.2em] uppercase mb-3",
            light ? "text-brand-gold-light" : "text-brand-gold",
          )}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight",
          light ? "text-white" : "text-brand-black",
        )}
      >
        {title}
      </h2>

      {/* Gold accent line */}
      <span
        className={cn(
          "block w-12 h-[3px] bg-brand-gold mt-5 mb-0",
          align === "center" ? "mx-auto" : "",
        )}
      />

      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base sm:text-lg leading-relaxed max-w-2xl",
            align === "center" ? "mx-auto" : "",
            light ? "text-white/70" : "text-brand-muted",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
