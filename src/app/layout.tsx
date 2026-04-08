import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header }           from "@/components/layout/Header";
import { Footer }           from "@/components/layout/Footer";
import { MobileCallButton } from "@/components/layout/MobileCallButton";
import { SITE }             from "@/lib/constants";

// ── Fonts ────────────────────────────────────────────────────────
const inter = Inter({
  subsets:  ["latin"],
  variable: "--font-inter",
  display:  "swap",
});

const playfair = Playfair_Display({
  subsets:  ["latin"],
  variable: "--font-playfair",
  display:  "swap",
  weight:   ["400", "500", "600", "700", "800"],
});

// ── Metadata ─────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://lineatub.com"),
  title: {
    default: `${SITE.name} | Bathtub Refinishing & Reglazing — Livingston, NJ`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "bathtub refinishing Livingston NJ",
    "bathtub reglazing NJ",
    "tub refinishing Essex County",
    "bathtub repair New Jersey",
    "tile refinishing NJ",
    "bathroom restoration Livingston",
    "handyman Livingston NJ",
    "bathtub resurfacing NJ",
  ],
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://lineatub.com",
    siteName:    SITE.name,
    title:       `${SITE.name} | Bathtub Refinishing & Reglazing — Livingston, NJ`,
    description: SITE.description,
  },
  twitter: {
    card:  "summary_large_image",
    title: `${SITE.name} | Bathtub Refinishing — Livingston, NJ`,
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCallButton />
      </body>
    </html>
  );
}
