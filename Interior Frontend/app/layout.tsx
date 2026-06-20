import React from "react";
import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Playfair_Display } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ELARC Interior | Premium Interior Design & Turnkey Contracting",
  description: "ELARC Interior specializes in luxury residential, commercial, and corporate office interior design and cost-capped turnkey contracting. Strength in every line.",
  icons: [],
  metadataBase: new URL("https://elarc.in"),
  openGraph: {
    title: "ELARC Interior | Luxury Interior Design & Turnkey Projects",
    description: "Award-winning, cost-capped interior execution for residential, corporate offices, and premium commercial boutique spaces.",
    url: "https://elarc.in",
    siteName: "ELARC Interior",
    images: [
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        width: 1200,
        height: 630,
        alt: "ELARC Monolith Headquarters Office",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ELARC Interior | Premium Interior & Turnkey Execution",
    description: "Delivering luxury minimalist architectural interiors with comprehensive warranty-backed support.",
    images: ["https://images.unsplash.com/photo-1497366216548-37526070297c"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${cormorant.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="bg-warm text-charcoal font-sans antialiased min-h-screen flex flex-col justify-between selection:bg-sand/30">
        <Toaster
          position="top-right"
          richColors
          toastOptions={{
            style: {
              fontFamily: "var(--font-inter)",
              fontSize: "13px",
            },
          }}
        />
        <Navbar />
        <FloatingCTA />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
