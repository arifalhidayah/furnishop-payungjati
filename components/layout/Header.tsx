"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Umbrella, SlidersHorizontal } from "lucide-react";
import { siteSettings, getStoredSettings } from "@/lib/settings";
import { SiteSettings } from "@/types";
import { buildCustomWALink } from "@/lib/whatsapp";

const WA_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
  </svg>
);

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/products", label: "Katalog" },
  { href: "/about", label: "Tentang Kami" },
  { href: "/blog", label: "Tips Outdoor" },
  { href: "/contact", label: "Kontak" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);
  const pathname = usePathname();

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  if (pathname.startsWith("/admin")) return null;

  const waHref = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin konsultasi pemesanan meja payung / furniture outdoor."
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/95 shadow-sm backdrop-blur-md border-b border-[#E5DDD0]"
            : "bg-[#F9F6F0]/90 backdrop-blur-sm border-b border-[#E5DDD0]/70"
        }`}
      >
        <div className="section-container flex h-[72px] items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#163826] text-[#E6B980] shadow-sm transition-colors group-hover:bg-[#215238]">
              <Umbrella className="h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-xl font-bold leading-none tracking-tight text-[#163826]">
                PayungJati
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A66E38]">
                Jepara Outdoor Teak
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden items-center gap-1 rounded-full border border-[#E5DDD0] bg-[#EFE9DE]/70 p-1 lg:flex"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-[13.5px] font-semibold transition-all ${
                    active
                      ? "bg-[#163826] text-white shadow-xs"
                      : "text-[#163826]/85 hover:bg-white/80 hover:text-[#163826]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/search"
              aria-label="Cari Produk"
              title="Cari Produk"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] bg-white text-[#163826] transition-colors hover:border-[#A66E38] hover:text-[#A66E38]"
            >
              <Search className="h-[17px] w-[17px]" />
            </Link>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-[#1FAF53] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#178A41] sm:inline-flex"
            >
              {WA_ICON}
              <span>Chat WhatsApp</span>
            </a>

            <Link
              href="/admin"
              title="Panel Admin"
              className="hidden items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#163826] transition-colors hover:border-[#163826] md:inline-flex"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Admin</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DDD0] bg-white text-[#163826] transition-colors hover:bg-[#EFE9DE] lg:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 top-[72px] z-30 bg-[#0F261A]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="border-b border-[#E5DDD0] bg-[#FAF7F2] px-5 py-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-1.5" aria-label="Navigasi Mobile">
              {navLinks.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#163826] text-white"
                        : "text-[#163826] hover:bg-[#EFE9DE]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E5DDD0] pt-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1FAF53] px-4 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#178A41]"
              >
                {WA_ICON}
                <span>Konsultasi WhatsApp ({settings.phone})</span>
              </a>
              <Link
                href="/admin"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5DDD0] bg-white px-4 py-2.5 text-sm font-semibold text-[#163826]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Admin Dashboard</span>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Spacer for fixed header */}
      <div className="h-[72px]" />
    </>
  );
}
