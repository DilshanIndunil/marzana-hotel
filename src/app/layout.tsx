import type { Metadata } from "next";
import React from "react";
import { Codystar, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-geist-mono",
});

const codystar = Codystar({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-codystar",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://marzana-hotel.vercel.app"),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s — ${BRAND.name}`,
  },
  description:
    "A thoughtful coastal courtyard boutique hotel in historic Galle Fort, Sri Lanka. Timeless heritage architecture, 100% halal coastal dining, prayer sanctuary, and quiet spaces designed around your values.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      "Serene coral-stone courtyards, 100% halal dining, dedicated prayer facilities, herbal bathhouse, and refined suites inside UNESCO-listed Galle Fort.",
    images: [
      {
        url: "/images/hero-courtyard.jpg",
        width: 1600,
        height: 900,
        alt: "MARZANA twilight courtyard sanctuary in Galle Fort, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Boutique Hospitality in Galle Fort`,
    description:
      "Timeless coastal heritage, halal dining, prayer sanctuary, and quiet family suites in Galle Fort.",
    images: ["/images/hero-courtyard.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${codystar.variable}`}
      suppressHydrationWarning
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
