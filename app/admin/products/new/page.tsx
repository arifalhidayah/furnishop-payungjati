"use client";
import { useState } from "react";
import { Save, ArrowLeft, Upload } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

export default function NewProduct() {
  const [form, setForm] = useState({ name: "", price: "", discountPrice: "", category: "", shortDesc: "", description: "" });
  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));
  const save = () => toast.success("Produk berhasil disimpan! (Demo mode â€” integrasi Supabase diperlukan untuk penyimpanan permanen)");

  return (
    <div className="admin-page-container" style={{ maxWidth: "900px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
        <Link href="/admin/products" style={{ display: "flex", alignItems: "center", padding: "8px", borderRadius: "8px", background: "white", color: "var(--color-text)", textDecoration: "none", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "var(--color-primary)" }}>Tambah Produk Baru</h1>
          <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>Isi detail produk di bawah ini</p>
        </div>
      </div>

      <div className="responsive-two-col" style={{ gap: "24px" }}>
        {/* Main */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ background: "white", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontWeight: "700", fontSize: "15px", marginBottom: "16px" }}>Informasi Produk</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Nama Produk *</label>
                <input className="input-field" placeholder="Contoh: Sofa Oslo Minimalis 3-Seater" value={form.name} onChange={e => update("name", e.target.value)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Deskripsi Singkat *</label>
                <input className="input-field" placeholder="Deskripsi singkat (tampil di card)" value={form.shortDesc} onChange={e => update("shortDesc", e.target.value)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Deskripsi Lengkap *</label>
                <textarea className="input-field" rows={5} placeholder="Deskripsi produk lengkap..." value={form.description} onChange={e => update("description", e.target.value)} style={{ resize: "vertical" }} />
              </div>
            </div>
          </div>

          {/* Upload */}
          <div style={{ background: "white", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontWeight: "700", fontSize: "15px", marginBottom: "16px" }}>Foto Produk</h3>
            <div style={{ border: "2px dashed var(--color-border)", borderRadius: "12px", padding: "40px", textAlign: "center", cursor: "pointer", background: "var(--color-bg-alt)" }}
              onClick={() => toast("Upload foto akan tersedia setelah integrasi Cloudflare R2", { icon: "ðŸ“¸" })}>
              <Upload size={32} style={{ color: "var(--color-text-muted)", margin: "0 auto 12px" }} />
              <p style={{ fontWeight: "600", color: "var(--color-primary)", marginBottom: "4px" }}>Klik untuk upload foto</p>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>PNG, JPG, WebP. Maks 5MB per foto. Upload hingga 10 foto.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ background: "white", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontWeight: "700", fontSize: "15px", marginBottom: "16px" }}>Harga & Kategori</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Harga Normal *</label>
                <input className="input-field" placeholder="Contoh: 8500000" type="number" value={form.price} onChange={e => update("price", e.target.value)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Harga Diskon (opsional)</label>
                <input className="input-field" placeholder="Kosongkan jika tidak ada diskon" type="number" value={form.discountPrice} onChange={e => update("discountPrice", e.target.value)} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Kategori *</label>
                <select className="input-field" value={form.category} onChange={e => update("category", e.target.value)}>
                  <option value="">Pilih kategori...</option>
                  <option value="1">Sofa & Kursi</option>
                  <option value="2">Meja</option>
                  <option value="3">Lemari & Rak</option>
                  <option value="4">Tempat Tidur</option>
                  <option value="5">Meja Kerja</option>
                  <option value="6">Dekorasi</option>
                </select>
              </div>
            </div>
          </div>

          <div style={{ background: "white", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontWeight: "700", fontSize: "15px", marginBottom: "16px" }}>Status</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                <input type="checkbox" style={{ accentColor: "var(--color-accent)", width: "16px", height: "16px" }} defaultChecked />
                <span style={{ fontSize: "14px", fontWeight: "500" }}>Aktif (tampil di katalog)</span>
              </label>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                <input type="checkbox" style={{ accentColor: "var(--color-accent)", width: "16px", height: "16px" }} />
                <span style={{ fontSize: "14px", fontWeight: "500" }}>Produk Unggulan</span>
              </label>
            </div>
          </div>

          <button onClick={save} className="btn-accent" style={{ width: "100%", fontSize: "15px", padding: "14px" }}>
            <Save size={16} /> Simpan Produk
          </button>
          <Link href="/admin/products" className="btn-outline" style={{ width: "100%", textAlign: "center", fontSize: "14px" }}>
            Batal
          </Link>
        </div>
      </div>
    </div>
  );
}