"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Umbrella, MessageCircle } from "lucide-react";
import { getStoredSettings, siteSettings, SiteSettings } from "@/lib/settings";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);
  const pathname = usePathname();

  useEffect(() => {
    setSettings(getStoredSettings());
    const onUpdate = () => setSettings(getStoredSettings());
    window.addEventListener("payungjati_settings_updated", onUpdate);
    return () => window.removeEventListener("payungjati_settings_updated", onUpdate);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/products", label: "Katalog Produk" },
    { href: "/about", label: "Tentang Kami" },
    { href: "/blog", label: "Tips Outdoor" },
    { href: "/contact", label: "Kontak & Workshop" },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E8E2D8]" 
          : "bg-[#FAF7F2]/90 backdrop-blur-sm border-b border-[#E8E2D8]/60"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-[#1F422F] flex items-center justify-center text-[#E6B26A] shadow-sm group-hover:bg-[#28533B] transition-colors">
              <Umbrella className="w-5 h-5 text-[#E6B26A]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg sm:text-xl text-[#1F422F] tracking-tight leading-none">
                {settings.siteName}
              </span>
              <span className="text-[10px] uppercase font-bold text-[#9E6C3B] tracking-wider mt-0.5">
                Mebel Outdoor &amp; Kafe
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                    active 
                      ? "bg-[#1F422F] text-white" 
                      : "text-[#404A42] hover:text-[#1F422F] hover:bg-[#EBF3EE]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <Link 
              href="/search" 
              className="p-2.5 rounded-full text-[#404A42] hover:text-[#1F422F] hover:bg-[#EBF3EE] transition-colors"
              title="Cari Produk"
            >
              <Search size={18} />
            </Link>

            {/* WA Hotline Button */}
            <a
              href={`https://wa.me/${settings.waNumber}?text=Halo%20Admin%20PayungJati%20Jepara%2C%20saya%20ingin%20konsultasi%20pemesanan%20furniture%20outdoor.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full text-xs font-bold transition-all shadow-sm"
            >
              <MessageCircle size={15} />
              <span>WhatsApp: 0813-2562-7074</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl text-[#1F422F] hover:bg-[#EBF3EE] transition-colors"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div 
          className="fixed inset-0 top-[72px] z-30 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div 
            className="bg-[#FAF7F2] p-5 border-b border-[#E8E2D8] space-y-2 shadow-xl animate-fadeIn"
            onClick={e => e.stopPropagation()}
          >
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-3 rounded-xl font-semibold text-sm ${
                  pathname === link.href 
                    ? "bg-[#1F422F] text-white" 
                    : "text-[#1A1D1A] hover:bg-[#EBF3EE]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#E8E2D8]">
              <a
                href={`https://wa.me/${settings.waNumber}?text=Halo%20Admin%20PayungJati%20Jepara%2C%20saya%20ingin%20tanya%20produk%20meja%20payung.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-[#25D366] text-white rounded-xl font-bold text-center text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>Chat WhatsApp (0813-2562-7074)</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Top Spacer */}
      <div className="h-[72px]" />
    </>
  );
}
