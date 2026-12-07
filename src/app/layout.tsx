import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Manrope, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { LiveBar } from "@/components/layout/LiveBar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { AUTHOR, SITE_NAME, SITE_URL } from "@/lib/utils";
import "./globals.css";

const display = Big_Shoulders({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  adjustFontFallback: false,
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — FC Barcelona fixtures, squad, transfers & history`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "A fan-made home for FC Barcelona's men's first team: live fixtures, results and LaLiga table, the squad, transfers, season-by-season history and news.",
  keywords: [
    "FC Barcelona",
    "Barça",
    "LaLiga",
    "Barcelona fixtures",
    "Barcelona squad",
    "Barcelona transfers",
    "Camp Nou",
    "culers",
  ],
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: AUTHOR.name,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    url: SITE_URL,
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#070b1f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="overflow-x-hidden">
        <a
          href="#main"
          className="focus:bg-senyera focus:text-night sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <LiveBar />
        </SmoothScroll>
      </body>
    </html>
  );
}
