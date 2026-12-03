import Link from "next/link";
import { Package, Tag, FileText, ShoppingBag, TrendingUp, Eye, BarChart2, Settings } from "lucide-react";
import { products, categories, blogPosts } from "@/lib/dummy-data";

export default function AdminDashboard() {
  const activeProducts = products.filter(p => p.isActive).length;
  const totalViews = products.reduce((sum, p) => sum + (p.views || 0), 0);
  const publishedPosts = blogPosts.filter(b => b.isPublished).length;

  const stats = [
    { icon: <Package size={22} />, label: "Total Produk", value: products.length, sub: `${activeProducts} aktif`, color: "#3B82F6" },
    { icon: <Tag size={22} />, label: "Kategori", value: categories.length, sub: "Semua aktif", color: "#8B5CF6" },
    { icon: <FileText size={22} />, label: "Artikel Blog", value: blogPosts.length, sub: `${publishedPosts} published`, color: "#10B981" },
    { icon: <Eye size={22} />, label: "Total Views", value: `${(totalViews / 1000).toFixed(1)}K`, sub: "Semua produk", color: "#F59E0B" },
  ];

  const topProducts = products.filter(p => p.isActive).sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5);

  return (
    <div className="admin-page-container">
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "28px", color: "var(--color-primary)", marginBottom: "6px" }}>Dashboard</h1>
        <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Selamat datang di panel admin PayungJati Jepara</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ background: "white", borderRadius: "16px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #F0F0F0", display: "flex", gap: "14px", alignItems: "flex-start" }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", background: `${stat.color}15`, color: stat.color, flexShrink: 0 }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontSize: "26px", fontWeight: "800", color: "var(--color-primary)", fontFamily: "var(--font-body)", marginBottom: "4px" }}>{stat.value}</div>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "var(--color-text)", marginBottom: "2px" }}>{stat.label}</div>
              <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{stat.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #F0F0F0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <h2 style={{ fontFamily: "var(--font-body)", fontWeight: "700", fontSize: "16px", color: "var(--color-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
              <TrendingUp size={18} style={{ color: "var(--color-accent)" }} /> Produk Terpopuler
            </h2>
            <Link href="/admin/products" style={{ fontSize: "13px", color: "var(--color-accent)", fontWeight: "600", textDecoration: "none" }}>Lihat semua</Link>
          </div>
          {topProducts.map((p, i) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 0", borderBottom: i < topProducts.length - 1 ? "1px solid #F5F5F5" : "none" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#F8F5F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "700", color: "var(--color-accent)" }}>{i + 1}</div>
              <div style={{ width: "40px", height: "40px", borderRadius: "8px", overflow: "hidden", flexShrink: 0 }}>
                <img src={p.images[0]?.url} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "var(--color-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{p.views || 0} views</div>
              </div>
              <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--color-primary)", flexShrink: 0 }}>
                {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(p.discountPrice ?? p.price)}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ background: "white", borderRadius: "16px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #F0F0F0" }}>
          <h2 style={{ fontFamily: "var(--font-body)", fontWeight: "700", fontSize: "16px", color: "var(--color-primary)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <BarChart2 size={18} style={{ color: "var(--color-accent)" }} /> Aksi Cepat
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { label: "Tambah Produk Baru", href: "/admin/products/new", icon: <Package size={16} />, color: "#3B82F6" },
              { label: "Kelola Produk", href: "/admin/products", icon: <ShoppingBag size={16} />, color: "#8B5CF6" },
              { label: "Kelola Kategori", href: "/admin/categories", icon: <Tag size={16} />, color: "#10B981" },
              { label: "Tulis Artikel", href: "/admin/blog", icon: <FileText size={16} />, color: "#F59E0B" },
              { label: "Pengaturan Toko", href: "/admin/settings", icon: <Settings size={16} />, color: "#EF4444" },
            ].map((action, i) => (
              <Link key={i} href={action.href} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", background: "#F8F9FA", borderRadius: "10px", textDecoration: "none", transition: "all 0.2s" }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: `${action.color}15`, color: action.color, display: "flex", alignItems: "center", justifyContent: "center" }}>{action.icon}</div>
                <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--color-primary)" }}>{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}