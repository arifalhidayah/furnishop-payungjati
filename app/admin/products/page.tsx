"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Edit, Eye, Trash2, Search, ToggleLeft, ToggleRight , Star } from "lucide-react";
import { products as initialProducts } from "@/lib/dummy-data";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.categoryName.toLowerCase().includes(search.toLowerCase())
  );

  const toggleActive = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));
    const p = products.find(x => x.id === id);
    toast.success(`${p?.name} ${p?.isActive ? "dinonaktifkan" : "diaktifkan"}`);
  };

  return (
    <div className="admin-page-container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "26px", color: "var(--color-primary)", marginBottom: "4px" }}>Manajemen Produk</h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>{products.length} total produk</p>
        </div>
        <Link href="/admin/products/new" className="btn-accent" style={{ fontSize: "14px", padding: "10px 20px" }}>
          <Plus size={16} /> Tambah Produk
        </Link>
      </div>

      {/* Search */}
      <div style={{ background: "white", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", marginBottom: "20px", position: "relative" }}>
        <Search size={16} style={{ position: "absolute", left: "34px", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
        <input className="input-field" placeholder="Cari produk..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: "40px" }} />
      </div>

      {/* Table */}
      <div style={{ background: "white", borderRadius: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
        <table style={{ width: "100%", minWidth: "600px", borderCollapse: "collapse", fontSize: "14px" }}>
          <thead>
            <tr style={{ background: "var(--color-bg-alt)", borderBottom: "1px solid var(--color-border)" }}>
              {["Produk", "Kategori", "Harga", "Views", "Status", "Aksi"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "14px 16px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.5px", color: "var(--color-text-muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} style={{ borderBottom: "1px solid var(--color-border)", background: i % 2 === 0 ? "white" : "rgba(248,245,240,0.5)" }}>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <img src={p.images[0]?.url} alt={p.name} style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "8px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: "600", color: "var(--color-primary)", marginBottom: "2px", maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                      <div style={{ fontSize: "12px", color: "var(--color-text-muted)" }}>{p.isFeatured && <span style={{ display:"inline-flex", alignItems:"center", gap:"3px", fontSize:"11px", fontWeight:"600", color:"#B7791F", background:"#FFFBEB", padding:"2px 8px", borderRadius:"100px", border:"1px solid #F6AD55" }}>Unggulan</span>}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 16px", color: "var(--color-text-muted)" }}>{p.categoryName}</td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ fontWeight: "700", color: "var(--color-primary)" }}>{formatPrice(p.discountPrice ?? p.price)}</div>
                  {p.discountPrice && <div style={{ fontSize: "11px", color: "#E53E3E", textDecoration: "line-through" }}>{formatPrice(p.price)}</div>}
                </td>
                <td style={{ padding: "14px 16px", color: "var(--color-text-muted)" }}>{p.views}</td>
                <td style={{ padding: "14px 16px" }}>
                  <button onClick={() => toggleActive(p.id)} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "5px 10px", borderRadius: "100px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: "600", background: p.isActive ? "#D1FAE5" : "#FEE2E2", color: p.isActive ? "#059669" : "#DC2626" }}>
                    {p.isActive ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                    {p.isActive ? "Aktif" : "Nonaktif"}
                  </button>
                </td>
                <td style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <Link href={`/products/${p.slug}`} target="_blank" style={{ padding: "7px", borderRadius: "8px", background: "var(--color-bg-alt)", color: "var(--color-text-muted)", display: "flex" }} title="Lihat">
                      <Eye size={15} />
                    </Link>
                    <Link href={`/admin/products/${p.id}/edit`} style={{ padding: "7px", borderRadius: "8px", background: "#EEF2FF", color: "#4F46E5", display: "flex" }} title="Edit">
                      <Edit size={15} />
                    </Link>
                    <button onClick={() => toast.error("Hapus produk (demo mode)")} style={{ padding: "7px", borderRadius: "8px", background: "#FEE2E2", color: "#DC2626", border: "none", cursor: "pointer", display: "flex" }} title="Hapus">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "48px", color: "var(--color-text-muted)" }}>Tidak ada produk ditemukan.</div>
        )}
      </div>
    </div>
  );
}