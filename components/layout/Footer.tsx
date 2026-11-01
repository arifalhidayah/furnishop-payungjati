"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, Umbrella } from "lucide-react";
import { siteSettings } from "@/lib/settings";
import { categories } from "@/lib/dummy-data";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";
import SocialBadges from "@/components/common/SocialBadges";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#14261C] text-white pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#28533B] flex items-center justify-center text-[#E6B26A]">
                <Umbrella className="w-5 h-5 text-[#E6B26A]" />
              </div>
              <div>
                <span className="font-extrabold text-xl text-white tracking-tight leading-none block">
                  {siteSettings.siteName}
                </span>
                <span className="text-[10px] uppercase font-bold text-[#E6B26A] tracking-wider">
                  Mebel Outdoor Jati Jepara
                </span>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Produsen langsung spesialis meja payung kafe, meja payung taman, sunbed kolam renang, dan ayunan jati solid Jepara. Kualitas kayu jati tahan cuaca untuk kebutuhan residensial dan proyek komersial.
            </p>
            <div className="pt-2">
              <SocialBadges variant="footer" />
            </div>
            <div className="pt-2">
              <MarketplaceBadges variant="footer" />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase text-[#E6B26A] mb-4">
              Kategori Produk
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              {categories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="hover:text-white transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase text-[#E6B26A] mb-4">
              Informasi &amp; Layanan
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white transition-colors">Tentang PayungJati</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Semua 20 Produk</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Tips &amp; Perawatan Mebel</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Kontak &amp; Lokasi Workshop</Link></li>
              <li><Link href="/admin" className="hover:text-white transition-colors">Panel Admin</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm tracking-wider uppercase text-[#E6B26A] mb-4">
              Hubungi Workshop
            </h4>
            <div className="space-y-3.5 text-sm text-white/70">
              <div className="flex gap-2.5 items-start">
                <MapPin size={16} className="text-[#E6B26A] mt-1 shrink-0" />
                <span>{siteSettings.address}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Phone size={16} className="text-[#E6B26A] shrink-0" />
                <span>{siteSettings.phone}</span>
              </div>
              <div className="flex gap-2.5 items-center">
                <Mail size={16} className="text-[#E6B26A] shrink-0" />
                <span>{siteSettings.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>© {new Date().getFullYear()} {siteSettings.siteName}. All rights reserved.</p>
          <p>Produsen Meja Payung Jati &amp; Outdoor Living Jepara.</p>
        </div>
      </div>
    </footer>
  );
}
