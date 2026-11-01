import type { Metadata } from "next";
export const metadata: Metadata = { title: "Banner Homepage" };
export default function AdminBanners() {
  return (
    <div className="admin-page-container">
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "26px", color: "var(--color-primary)", marginBottom: "4px" }}> Banner Homepage</h1>
      <p style={{ color: "var(--color-text-muted)", fontSize: "14px", marginBottom: "32px" }}>Kelola banner dan slider homepage</p>
      <div style={{ background: "white", borderRadius: "14px", padding: "48px", textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
        <div style={{ fontSize: "48px", marginBottom: "16px" }}></div>
        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", color: "var(--color-primary)", marginBottom: "8px" }}>Fitur Banner Homepage</h2>
        <p style={{ color: "var(--color-text-muted)", maxWidth: "400px", margin: "0 auto" }}>
          Kelola banner dan slider homepage. Fitur ini akan tersedia setelah integrasi dengan Supabase.
        </p>
      </div>
    </div>
  );
}