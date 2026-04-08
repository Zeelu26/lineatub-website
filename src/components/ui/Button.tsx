import Link from "next/link";
import { cn } from "@/lib/utils";
import { type ReactNode } from "react";

type Variant = "gold" | "outline" | "ghost" | "dark";
type Size    = "sm" | "md" | "lg";

interface ButtonProps {
  children:   ReactNode;
  variant?:   Variant;
  size?:      Size;
  href?:      string;
  external?:  boolean;
  className?: string;
  onClick?:   () => void;
  type?:      "button" | "submit" | "reset";
  disabled?:  boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<Variant, string> = {
  gold:    "bg-brand-gold text-white hover:bg-brand-gold-light shadow-gold hover:shadow-gold-lg border border-brand-gold hover:border-brand-gold-light",
  outline: "bg-transparent text-brand-gold border-2 border-brand-gold hover:bg-brand-gold hover:text-white",
  ghost:   "bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-white/60",
  dark:    "bg-brand-black text-white border border-brand-black hover:bg-brand-charcoal",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2   text-sm  gap-1.5",
  md: "px-6 py-3   text-base gap-2",
  lg: "px-8 py-4   text-base gap-2.5",
};

export function Button({
  children,
  variant   = "gold",
  size      = "md",
  href,
  external,
  className,
  onClick,
  type      = "button",
  disabled,
  fullWidth,
}: ButtonProps) {
  const base = cn(
    "inline-flex items-center justify-center font-semibold tracking-wide",
    "rounded-full transition-all duration-300 ease-smooth",
    "focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2",
    "disabled:opacity-50 disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className,
  );

  if (href) {
    return (
      <Link
        href={href}
        className={base}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={base}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
