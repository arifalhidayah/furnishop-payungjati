"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, Search, BookOpen, Phone } from "lucide-react";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/products", label: "Katalog", icon: Grid3X3 },
  { href: "/search", label: "Cari", icon: Search },
  { href: "/blog", label: "Tips", icon: BookOpen },
  { href: "/contact", label: "Kontak", icon: Phone },
];

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Navigasi Bawah Mobile"
      className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-[#E5DDD0] bg-white/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] shadow-[0_-6px_24px_rgba(22,56,38,0.08)] backdrop-blur-md md:hidden"
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-1 flex-col items-center gap-1 rounded-xl py-1 text-[11px] transition-colors ${
              isActive ? "font-bold text-[#163826]" : "font-medium text-[#7A847C]"
            }`}
          >
            {isActive && (
              <span className="absolute -top-2 h-0.5 w-7 rounded-full bg-[#A66E38]" />
            )}
            <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 1.9} />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
