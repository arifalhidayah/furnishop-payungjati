"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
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
  Cloud,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Produk", icon: Package },
  { href: "/admin/categories", label: "Kategori", icon: Tag },
  { href: "/admin/orders", label: "Inquiry WA", icon: MessageSquare },
  { href: "/admin/blog", label: "Tips Outdoor", icon: FileText },
  { href: "/admin/banners", label: "Hero & Banner", icon: ImageIcon },
  { href: "/admin/settings", label: "Pengaturan", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("Berhasil keluar dari panel admin.");
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const renderNavLinks = () => (
    <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Navigasi Admin">
      {navItems.map(({ href, label, icon: Icon, exact }) => {
        const active = isActive(href, exact);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            className={`mb-1 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-all ${
              active
                ? "bg-[#A66E38] font-bold text-white shadow-xs"
                : "font-medium text-white/75 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className={`h-[18px] w-[18px] shrink-0 ${active ? "text-white" : "text-[#E6B980]"}`} />
            <span className="flex-1 truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );

  const renderFooter = () => (
    <div className="space-y-2 border-t border-white/10 p-3.5">
      <div className="flex items-center gap-2.5 rounded-xl bg-white/8 px-3 py-2.5 text-[11px] text-white/80">
        <Cloud className="h-4 w-4 shrink-0 text-[#5EE88E]" />
        <div className="min-w-0">
          <div className="font-bold text-white">Cloudflare D1 + R2</div>
          <div className="truncate text-[10px] text-white/65">Sinkron Semua Perangkat</div>
        </div>
      </div>

      <Link
        href="/"
        target="_blank"
        onClick={() => setMobileOpen(false)}
        className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-xs font-bold text-white/85 transition hover:bg-white/10 hover:text-white"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        <span>Buka Website Toko</span>
      </Link>

      <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2.5 text-xs font-bold text-red-200 transition hover:bg-red-500/20 hover:text-white disabled:opacity-60"
      >
        <LogOut className="h-3.5 w-3.5" />
        <span>{loggingOut ? "Keluar..." : "Keluar (Logout)"}</span>
      </button>
    </div>
  );

  return (
    <>
      <aside className="admin-sidebar border-r border-white/10">
        <div className="border-b border-white/10 px-5 py-6">
          <Link href="/admin" className="block space-y-2">
            <div className="inline-flex items-center rounded-xl bg-[#FAF7F2] px-3 py-2 shadow-xs">
              <img
                src="/logo-payungjati.png"
                alt="PayungJati Jepara"
                className="h-7 w-auto object-contain"
              />
            </div>
            <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E6B980]">
              Admin Studio
            </div>
          </Link>
        </div>

        {renderNavLinks()}
        {renderFooter()}
      </aside>

      <header className="admin-mobile-header">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Buka Menu Admin"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] px-3 py-1.5 text-xs font-bold text-[#163826]"
        >
          <Menu className="h-4 w-4" />
          <span>Menu</span>
        </button>

        <Link href="/admin" className="flex items-center gap-2">
          <img
            src="/logo-payungjati.png"
            alt="PayungJati Jepara"
            className="h-7 w-auto object-contain"
          />
        </Link>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1 rounded-md bg-[#EFE9DE] px-2.5 py-1.5 text-xs font-bold text-[#875628]"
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
              <div className="inline-flex items-center rounded-lg bg-[#FAF7F2] px-2.5 py-1.5">
                <img
                  src="/logo-payungjati.png"
                  alt="PayungJati Jepara"
                  className="h-6 w-auto object-contain"
                />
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
            {renderFooter()}
          </div>
        </div>
      )}
    </>
  );
}
