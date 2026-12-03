"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tag,
  MessageSquare,
  FileText,
  Image as ImageIcon,
  Settings,
  ExternalLink,
  Menu,
  X,
  Umbrella,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Produk", icon: Package },
  { href: "/admin/categories", label: "Kategori", icon: Tag },
  { href: "/admin/orders", label: "Inquiry WA", icon: MessageSquare },
  { href: "/admin/blog", label: "Tips & Blog", icon: FileText },
  { href: "/admin/banners", label: "Banner", icon: ImageIcon },
  { href: "/admin/settings", label: "Pengaturan", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const renderNavLinks = () => (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      {navItems.map(({ href, label, icon: Icon, exact }) => {
        const active = isActive(href, exact);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              active
                ? "bg-[#A66E38]/25 font-semibold text-white"
                : "font-medium text-white/70 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className={`h-[18px] w-[18px] ${active ? "text-[#E6B980]" : "text-white/65"}`} />
            <span>{label}</span>
            {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#E6B980]" />}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      <aside className="admin-sidebar">
        <div className="border-b border-white/10 px-5 py-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#A66E38] text-white">
              <Umbrella className="h-5 w-5" />
            </div>
            <div>
              <div className="font-editorial text-lg font-bold leading-none text-white">
                PayungJati
              </div>
              <div className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-[#E6B980]">
                Admin CMS
              </div>
            </div>
          </div>
        </div>

        {renderNavLinks()}

        <div className="border-t border-white/10 p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Lihat Website Toko</span>
          </Link>
        </div>
      </aside>

      <header className="admin-mobile-header">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka Menu Admin"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#163826]"
        >
          <Menu className="h-4 w-4" />
          <span>Menu</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#163826] text-[#E6B980]">
            <Umbrella className="h-4 w-4" />
          </div>
          <span className="font-editorial text-sm font-bold text-[#163826]">
            Admin PayungJati
          </span>
        </div>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1 rounded-md bg-[#EFE9DE] px-2.5 py-1.5 text-xs font-semibold text-[#875628]"
        >
          <span>Toko</span>
          <ExternalLink className="h-3 w-3" />
        </Link>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#0F261A]/60 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-[#163826] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A66E38] text-white">
                  <Umbrella className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-editorial text-base font-bold text-white">PayungJati</div>
                  <div className="text-[10px] uppercase tracking-wider text-[#E6B980]">
                    Admin Panel
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Tutup Menu"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderNavLinks()}
            <div className="border-t border-white/10 p-3">
              <Link
                href="/"
                target="_blank"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-white/75"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Buka Website Toko</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
