import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import FloatingWhatsApp from "@/components/common/FloatingWhatsApp";
import { Toaster } from "react-hot-toast";
import { siteSettings } from "@/lib/settings";
import { getLiveSiteSettings, getLiveCategories } from "@/lib/repositories/store";
import { SiteSettingsProvider } from "@/components/providers/SiteSettingsProvider";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(siteSettings.siteUrl ?? "https://payungjati.com"),
  title: {
    default: `${siteSettings.siteName} — ${siteSettings.tagline}`,
    template: `%s | ${siteSettings.siteName}`,
  },
  description:
    "Produsen langsung meja payung kafe, meja payung taman, sunbed kolam renang, kursi pantai, ayunan, dan gazebo kayu jati solid Jepara. Tahan cuaca & siap kirim seluruh Indonesia.",
  keywords: [
    "meja payung kafe",
    "meja payung taman",
    "payung jati jepara",
    "furniture outdoor jati",
    "sunbed kolam renang",
    "lounger kayu jati",
    "ayunan kayu jati",
    "mebel outdoor jepara",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://payungjati.com",
    siteName: siteSettings.siteName,
    images: [
      {
        url: "/images/hero-alfresco.jpg",
        width: 1200,
        height: 630,
        alt: "PayungJati Jepara — Furniture Outdoor Kayu Jati",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [liveSettings, liveCategories] = await Promise.all([
    getLiveSiteSettings(),
    getLiveCategories(),
  ]);

  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-[#F9F6F0] text-[#181C19] antialiased">
        <SiteSettingsProvider initialSettings={liveSettings} initialCategories={liveCategories}>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3200,
              style: {
                borderRadius: "12px",
                background: "#163826",
                color: "#FFFFFF",
                fontSize: "13.5px",
              },
            }}
          />
          <Header />
          <main className="min-h-[calc(100vh-76px)]">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <BottomNav />
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
