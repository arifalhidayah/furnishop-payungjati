"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, Search, Phone } from "lucide-react";

const navItems = [
  { href: "/", label: "Beranda", icon: Home },
  { href: "/products", label: "Produk", icon: Grid3X3 },
  { href: "/search", label: "Cari", icon: Search },
  { href: "/contact", label: "Kontak", icon: Phone },
];

export default function BottomNav() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  return (
    <nav className="bottom-nav" style={{ justifyContent: "space-around" }}>
      {navItems.map(({ href, label, icon: Icon }) => {
        const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link key={href} href={href} style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "4px",
            padding: "6px 8px", color: isActive ? "var(--color-accent)" : "var(--color-text-light)",
            textDecoration: "none", transition: "var(--transition)", flex: 1, minWidth: 0,
          }}>
            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span style={{ fontSize: "11px", fontWeight: isActive ? "700" : "500", whiteSpace: "nowrap" }}>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}