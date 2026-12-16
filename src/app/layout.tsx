import type { Metadata } from "next";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatButton } from "@/components/public/WhatsAppFloatButton";
import { BRAND } from "@/config/brand";
import { publicEnv } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.siteUrl),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline} | Elder Care in Kanpur`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Reliable, compassionate and professionally managed elder-care services in Kanpur, Uttar Pradesh — home nursing, physiotherapy, partner lab sample collection, and elderly companionship.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: publicEnv.siteUrl,
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.heroSupporting,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F5F1E8] text-[#282D2A]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatButton />
      </body>
    </html>
  );
}
