"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Tag, MessageSquare, FileText, Image, Settings, ExternalLink, Menu, X } from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Produk", icon: Package },
  { href: "/admin/categories", label: "Kategori", icon: Tag },
  { href: "/admin/orders", label: "Inquiry WA", icon: MessageSquare },
  { href: "/admin/blog", label: "Blog", icon: FileText },
  { href: "/admin/banners", label: "Banner", icon: Image },
  { href: "/admin/settings", label: "Pengaturan", icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) => exact ? pathname === href : pathname.startsWith(href);

  const renderNavLinks = () => (
    <nav style={{ padding: "16px 12px", flex: 1, overflowY: "auto" }}>
      {navItems.map(({ href, label, icon: Icon, exact }) => {
        const active = isActive(href, exact);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setMobileOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "11px 12px",
              borderRadius: "8px",
              marginBottom: "4px",
              color: active ? "white" : "rgba(255,255,255,0.6)",
              background: active ? "rgba(201,169,110,0.2)" : "transparent",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: active ? "600" : "500",
              transition: "var(--transition)",
            }}
          >
            <Icon size={18} style={{ color: active ? "var(--color-accent)" : "rgba(255,255,255,0.6)" }} />
            <span>{label}</span>
            {active && (
              <div style={{ width: "6px", height: "6px", background: "var(--color-accent)", borderRadius: "50%", marginLeft: "auto" }} />
            )}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* ===== DESKTOP SIDEBAR ===== */}
      <aside className="admin-sidebar">
        {/* Logo */}
        <div style={{ padding: "24px 20px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <div style={{ width: "32px", height: "32px", background: "var(--color-accent)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: "800", fontSize: "16px", color: "white" }}>L</div>
            <span style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "18px", color: "white" }}>LuxiWood</span>
          </div>
          <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", paddingLeft: "42px" }}>Admin Panel</p>
        </div>

        {/* Links */}
        {renderNavLinks()}

        {/* Footer Link */}
        <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Link href="/" target="_blank" style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", color: "rgba(255,255,255,0.6)", fontSize: "13px", textDecoration: "none" }}>
            <ExternalLink size={15} /> Lihat Website
          </Link>
        </div>
      </aside>

      {/* ===== MOBILE TOP HEADER ===== */}
      <header className="admin-mobile-header">
        <button
          onClick={() => setMobileOpen(true)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--color-bg)",
            border: "1px solid var(--color-border)",
            borderRadius: "8px",
            padding: "8px 12px",
            cursor: "pointer",
            color: "var(--color-primary)",
            fontSize: "13px",
            fontWeight: "600",
          }}
          aria-label="Buka Menu Admin"
        >
          <Menu size={18} />
          <span>Menu</span>
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "26px", height: "26px", background: "var(--color-accent)", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "13px", fontWeight: "800", fontFamily: "var(--font-heading)" }}>L</div>
          <span style={{ fontWeight: "700", fontSize: "15px", color: "var(--color-primary)", fontFamily: "var(--font-heading)" }}>Admin Panel</span>
        </div>

        <Link
          href="/"
          target="_blank"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "12px",
            fontWeight: "600",
            color: "var(--color-accent)",
            textDecoration: "none",
            background: "rgba(201,169,110,0.1)",
            padding: "6px 10px",
            borderRadius: "6px",
          }}
        >
          Toko <ExternalLink size={12} />
        </Link>
      </header>

      {/* ===== MOBILE SLIDE-IN DRAWER ===== */}
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex" }}>
          {/* Backdrop Overlay */}
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(26,26,46,0.6)",
              backdropFilter: "blur(4px)",
              transition: "opacity 0.3s ease",
            }}
          />

          {/* Drawer Content */}
          <div
            style={{
              position: "relative",
              width: "280px",
              maxWidth: "85vw",
              background: "var(--color-primary)",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              zIndex: 1001,
              boxShadow: "4px 0 24px rgba(0,0,0,0.4)",
              animation: "fadeInUp 0.25s ease",
            }}
          >
            {/* Drawer Header with Close Button */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "30px", height: "30px", background: "var(--color-accent)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-heading)", fontWeight: "800", fontSize: "15px", color: "white" }}>L</div>
                <div>
                  <div style={{ fontFamily: "var(--font-heading)", fontWeight: "700", fontSize: "16px", color: "white" }}>LuxiWood</div>
                  <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.4)" }}>Admin Panel</div>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  padding: "6px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                aria-label="Tutup Menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation links */}
            {renderNavLinks()}

            {/* Footer inside drawer */}
            <div style={{ padding: "16px 12px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
              <Link
                href="/"
                target="_blank"
                onClick={() => setMobileOpen(false)}
                style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", color: "rgba(255,255,255,0.6)", fontSize: "13px", textDecoration: "none" }}
              >
                <ExternalLink size={15} /> Buka Toko (Halaman Depan)
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}