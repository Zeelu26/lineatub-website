import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black:       "#0A0908",
          dark:        "#1A1815",
          charcoal:    "#2D2926",
          gold:        "#C9952A",
          "gold-light":"#E2AE4C",
          "gold-pale": "#F5E6C8",
          cream:       "#FAF7F2",
          "cream-dark":"#F0EAE0",
          muted:       "#7A7570",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9952A 0%, #E2AE4C 50%, #C9952A 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0908 0%, #1A1815 100%)",
      },
      animation: {
        "fade-in":   "fadeIn 0.7s ease-out forwards",
        "fade-up":   "fadeUp 0.7s ease-out forwards",
        "fade-right":"fadeRight 0.7s ease-out forwards",
        "scale-in":  "scaleIn 0.5s ease-out forwards",
        "shimmer":   "shimmer 2s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeRight: {
          "0%":   { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      boxShadow: {
        "gold":    "0 4px 24px rgba(201,149,42,0.25)",
        "gold-lg": "0 8px 48px rgba(201,149,42,0.35)",
        "dark":    "0 4px 24px rgba(0,0,0,0.4)",
        "card":    "0 2px 16px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
