"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Clock, Umbrella, ExternalLink } from "lucide-react";
import { siteSettings, getStoredSettings } from "@/lib/settings";
import { SiteSettings } from "@/types";
import { categories } from "@/lib/dummy-data";
import { buildCustomWALink } from "@/lib/whatsapp";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";
import SocialBadges from "@/components/common/SocialBadges";

export default function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);

  useEffect(() => {
    setSettings(getStoredSettings());
    const handleUpdate = () => setSettings(getStoredSettings());
    window.addEventListener("payungjati_settings_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("payungjati_settings_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  if (pathname.startsWith("/admin")) return null;

  const waHref = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin bertanya tentang produk mebel outdoor."
  );

  return (
    <footer className="border-t border-white/10 bg-[#10291B] text-[#E6ECE8]">
      <div className="section-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Col 1: Brand & Socials */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A66E38] text-white shadow-sm">
                <Umbrella className="h-5 w-5" />
              </div>
              <div>
                <span className="font-editorial block text-xl font-bold leading-none text-white">
                  {settings.siteName}
                </span>
                <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-[#E6B980]">
                  Mebel Outdoor &amp; Kafe Jati
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              Produsen langsung spesialis meja payung kafe, meja payung taman, sunbed kolam renang,
              ayunan, dan gazebo kayu jati solid Jepara. Tahan cuaca &amp; siap kirim ke seluruh Indonesia.
            </p>

            <div className="space-y-4 pt-1">
              <div>
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#E6B980]">
                  Ikuti Media Sosial
                </p>
                <SocialBadges variant="footer" />
              </div>
              <MarketplaceBadges variant="footer" />
            </div>
          </div>

          {/* Col 2: Kategori Produk */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E6B980]">
              Kategori Produk
            </h4>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="inline-flex items-center justify-between gap-2 text-white/75 transition-colors hover:text-white"
                  >
                    <span>{cat.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigasi */}
          <div className="lg:col-span-2">
            <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E6B980]">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Beranda", href: "/" },
                { label: "Semua Produk", href: "/products" },
                { label: "Tentang Kami", href: "/about" },
                { label: "Tips Outdoor", href: "/blog" },
                { label: "Kontak Workshop", href: "/contact" },
                { label: "Cari Produk", href: "/search" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Workshop & Kontak */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#E6B980]">
              Workshop Jepara
            </h4>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6B980]" />
                <div className="space-y-1.5">
                  <span className="block leading-relaxed">{settings.address}</span>
                  <a
                    href={settings.mapsUrl || "https://maps.app.goo.gl/PnYopdQhNznJbDs79"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E6B980] transition-colors hover:text-white"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#E6B980]" />
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#5EE88E] transition-colors hover:text-white"
                >
                  {settings.phone} (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#E6B980]" />
                <a href={`mailto:${settings.email}`} className="transition-colors hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#E6B980]" />
                <span>Senin – Sabtu, 08.00 – 17.00 WIB</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {settings.siteName}. Seluruh hak cipta dilindungi.</p>
          <div className="flex items-center gap-4">
            <p>Sentral Kerajinan Meja Payung &amp; Mebel Outdoor Kayu Jati Jepara.</p>
            <Link href="/admin" className="text-white/40 transition-colors hover:text-white/80">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
