import type { Metadata } from "next";
export const metadata: Metadata = { title: "Kategori" };
export default function AdminCategories() {
  return (
    <div className="admin-page-container">
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "26px", color: "var(--color-primary)", marginBottom: "4px" }}> Kategori</h1>
      <p style={{ color: "var(--color-text-muted)", fontSize: "14px", marginBottom: "32px" }}>Kelola kategori produk</p>
      <div style={{ background: "white", borderRadius: "14px", padding: "48px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}></div>
        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", color: "var(--color-primary)", marginBottom: "8px" }}>Fitur Kategori</h2>
        <p style={{ color: "var(--color-text-muted)", maxWidth: "400px", margin: "0 auto" }}>
          Kelola kategori produk. Fitur ini akan tersedia setelah integrasi dengan Supabase.
        </p>
      </div>
    </div>
  );
}