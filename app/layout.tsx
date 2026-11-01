import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";
import { Toaster } from "react-hot-toast";
import { siteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: { default: `${siteSettings.siteName} — ${siteSettings.tagline}`, template: `%s | ${siteSettings.siteName}` },
  description: "Toko furniture premium dengan desain modern minimalis. Temukan sofa, meja, lemari, dan dekorasi berkualitas tinggi.",
  keywords: ["furniture", "sofa", "meja makan", "lemari", "kayu solid", "minimalis", "Jakarta"],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://luxiwood.id",
    siteName: siteSettings.siteName,
    images: [{ url: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}