import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SERENOVA SPA & WELLNESS | Luxury Spa & Wellness Sanctuary",
    template: "%s | SERENOVA SPA & WELLNESS",
  },
  description:
    "Experience exceptional spa therapies, personalised wellness treatments and a peaceful luxury sanctuary for men and women at SERENOVA SPA & WELLNESS.",
  keywords: [
    "SERENOVA SPA & WELLNESS",
    "luxury spa",
    "wellness sanctuary",
    "Swedish massage",
    "deep tissue massage",
    "aromatherapy",
    "hot stone therapy",
    "couple spa experience",
    "luxury facial treatments",
  ],
  openGraph: {
    title: "SERENOVA SPA & WELLNESS | Discover the Art of Relaxation",
    description:
      "Experience exceptional spa therapies, personalised wellness treatments and a peaceful sanctuary designed to restore your mind, body and soul.",
    type: "website",
    locale: "en_US",
    siteName: "SERENOVA SPA & WELLNESS",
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
      className={`${cormorant.variable} ${manrope.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F8F5F1] text-[#393638] font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
