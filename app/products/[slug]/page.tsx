export const runtime = 'edge';
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/dummy-data";
import { formatPrice, discountPercent } from "@/lib/utils";
import { siteSettings } from "@/lib/settings";
import { buildWALink } from "@/lib/whatsapp";
import { Shield, Truck, MessageCircle, ChevronRight } from "lucide-react";
import Link from "next/link";
import ProductCard from "@/components/product/ProductCard";
import ProductGallery from "@/components/product/ProductGallery";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produk Tidak Ditemukan" };
  return {
    title: product.metaTitle || `${product.name} | ${siteSettings.siteName}`,
    description: product.metaDescription || product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.filter(img => img.isPrimary).map(img => ({ url: img.url })),
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = getRelatedProducts(product, 4);
  const productUrl = `${siteSettings.siteUrl ?? "https://luxiwood.id"}/products/${product.slug}`;
  const waLink = buildWALink(product, siteSettings.waNumber, siteSettings.waTemplate, productUrl);
  const discount = product.discountPrice ? discountPercent(product.price, product.discountPrice) : null;

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div style={{ background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)", padding: "12px 0" }}>
        <div className="section-container">
          <div className="breadcrumb-scroll">
            <Link href="/" style={{ color: "var(--color-text-muted)" }}>Home</Link>
            <ChevronRight size={14} style={{ flexShrink: 0 }} />
            <Link href="/products" style={{ color: "var(--color-text-muted)" }}>Produk</Link>
            <ChevronRight size={14} style={{ flexShrink: 0 }} />
            <Link href={`/category/${product.categoryId}`} style={{ color: "var(--color-text-muted)" }}>{product.categoryName}</Link>
            <ChevronRight size={14} style={{ flexShrink: 0 }} />
            <span style={{ color: "var(--color-primary)", fontWeight: "500" }}>{product.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-container" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        <div className="product-detail-grid">
          {/* Gallery */}
          <ProductGallery images={product.images} productName={product.name} />

          {/* Info */}
          <div className="product-detail-info">
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px" }}>
              <span className="badge badge-primary">{product.categoryName}</span>
              {product.isFeatured && <span className="badge badge-accent">Unggulan</span>}
              {discount && <span className="badge badge-sale">Diskon {discount}%</span>}
            </div>

            <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 3vw, 36px)", color: "var(--color-primary)", marginBottom: "20px", lineHeight: "1.2" }}>
              {product.name}
            </h1>

            {/* Price */}
            <div style={{ marginBottom: "24px" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "12px", flexWrap: "wrap" }}>
                <span className="price-current">
                  {formatPrice(product.discountPrice ?? product.price)}
                </span>
                {product.discountPrice && (
                  <span className="price-original">{formatPrice(product.price)}</span>
                )}
              </div>
              {discount && product.discountPrice && (
                <div style={{ marginTop: "6px", color: "#E53E3E", fontSize: "13px", fontWeight: "600" }}>
                  Hemat {discount}% — {formatPrice(product.price - product.discountPrice)}
                </div>
              )}
            </div>

            <p style={{ color: "var(--color-text-muted)", lineHeight: "1.7", fontSize: "15px", marginBottom: "28px" }}>
              {product.description}
            </p>

            {/* Specs */}
            {product.specs && (
              <div style={{ background: "var(--color-bg)", borderRadius: "var(--radius-md)", padding: "20px", marginBottom: "28px" }}>
                <h3 style={{ fontFamily: "var(--font-body)", fontSize: "13px", fontWeight: "700", letterSpacing: "1px", textTransform: "uppercase", color: "var(--color-primary)", marginBottom: "16px" }}>SPESIFIKASI</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "14px" }}>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key}>
                      <div style={{ fontSize: "11px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-text-muted)", marginBottom: "3px" }}>{key}</div>
                      <div style={{ fontSize: "14px", color: "var(--color-primary)", fontWeight: "500" }}>{val}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {product.tags.length > 0 && (
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
                {product.tags.map(tag => (
                  <span key={tag} style={{ padding: "4px 12px", background: "var(--color-bg-alt)", borderRadius: "100px", fontSize: "12px", fontWeight: "600", letterSpacing: "0.5px", textTransform: "uppercase", color: "var(--color-text-muted)", border: "1px solid var(--color-border)" }}>
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* WA Button */}
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ width: "100%", fontSize: "16px", padding: "16px", justifyContent: "center", borderRadius: "var(--radius-md)" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/></svg>
              Beli via WhatsApp
            </a>

            {/* Official Marketplace Badges */}
            <MarketplaceBadges variant="product" />

            {/* Trust badges */}
            <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "16px", flexWrap: "wrap" }}>
              {[
                { icon: <MessageCircle size={14} />, text: "Respon cepat" },
                { icon: <Shield size={14} />, text: "Harga terbaik" },
                { icon: <Truck size={14} />, text: "Garansi produk" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "var(--color-text-muted)" }}>
                  <span style={{ color: "var(--color-accent)" }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: "64px", paddingTop: "48px", borderTop: "1px solid var(--color-border)" }}>
            <div className="section-heading" style={{ marginBottom: "32px" }}>
              <span className="label">Produk Serupa</span>
              <h2>Mungkin Anda Juga Suka</h2>
              <div className="accent-divider" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "20px" }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}