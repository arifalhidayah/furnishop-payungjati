export const runtime = 'edge';
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getCategoryBySlug, getProductsByCategory, categories } from "@/lib/dummy-data";
import ProductCard from "@/components/product/ProductCard";

interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Kategori Tidak Ditemukan" };
  return { title: `${cat.name} | LuxiWood`, description: cat.description };
}



export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  const catProducts = getProductsByCategory(category.id);

  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={{ background: "var(--color-primary)", padding: "48px 0 32px" }}>
        <div className="section-container">
          <div className="breadcrumb-scroll" style={{ marginBottom: "12px", color: "rgba(255,255,255,0.6)" }}>
            <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Beranda</Link>
            <span style={{ margin: "0 4px" }}>/</span>
            <Link href="/products" style={{ color: "inherit", textDecoration: "none" }}>Produk</Link>
            <span style={{ margin: "0 4px" }}>/</span>
            <span>{category.name}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "36px" }}>{category.icon}</span>
            <div>
              <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(26px, 4vw, 36px)", color: "white", marginBottom: "6px" }}>{category.name}</h1>
              <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "14px" }}>{catProducts.length} produk tersedia</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section-container" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        {catProducts.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
            {catProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div style={{ textAlign: "center", padding: "80px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>📦</div>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", color: "var(--color-primary)" }}>Belum ada produk</h3>
            <p style={{ color: "var(--color-text-muted)", marginTop: "8px" }}>Kategori ini sedang dalam persiapan. Cek lagi nanti ya!</p>
            <Link href="/products" className="btn-accent" style={{ marginTop: "24px", display: "inline-flex" }}>Lihat Semua Produk</Link>
          </div>
        )}
      </div>
    </div>
  );
}