import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: {
    default: "Five Devs — PHP for E-commerce & 3PL Operations",
    template: "%s · Five Devs",
  },
  description:
    "Five Devs is Chris Smith — a senior PHP developer for the unglamorous, mission-critical glue between your store, your warehouse, and your books. 15 years of shipping it.",
  metadataBase: new URL("https://fivedevs.com"),
  openGraph: {
    title: "Five Devs — PHP for E-commerce & 3PL Operations",
    description:
      "Senior PHP help for the unglamorous, mission-critical glue between your store, your warehouse, and your books.",
    url: "https://fivedevs.com",
    siteName: "Five Devs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
      style={
        {
          "--font-sans": "var(--font-inter), ui-sans-serif, system-ui",
          "--font-serif":
            "var(--font-fraunces), ui-serif, Georgia, serif",
        } as React.CSSProperties
      }
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
