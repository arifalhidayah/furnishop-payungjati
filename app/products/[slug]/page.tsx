import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Umbrella, Truck, ArrowRight } from "lucide-react";
import { products, getProductBySlug, getRelatedProducts, categories } from "@/lib/dummy-data";
import { formatPrice, discountPercent } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import ProductGallery from "@/components/product/ProductGallery";
import ProductOrderBox from "@/components/product/ProductOrderBox";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Produk Tidak Ditemukan" };
  return {
    title: product.metaTitle || `${product.name} | PayungJati Jepara`,
    description: product.metaDescription || product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images.filter((img) => img.isPrimary).map((img) => ({ url: img.url })),
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.categoryId);
  const related = getRelatedProducts(product.id, 4);
  const discount = product.discountPrice
    ? discountPercent(product.price, product.discountPrice)
    : null;

  const specRows = [
    { label: "Material Utama", value: product.specs.material },
    { label: "Dimensi / Ukuran", value: product.specs.dimensions },
    { label: "Pilihan Warna", value: product.specs.color },
    { label: "Estimasi Berat", value: product.specs.weight },
    { label: "Konsep / Gaya", value: product.specs.style },
    { label: "Sistem Perakitan", value: product.specs.assembly },
  ].filter((r) => Boolean(r.value));

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E5DDD0] bg-white">
        <div className="section-container py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-[#5C665E]"
          >
            <Link href="/" className="hover:text-[#163826]">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link href="/products" className="hover:text-[#163826]">
              Katalog
            </Link>
            {category && (
              <>
                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                <Link href={`/category/${category.slug}`} className="hover:text-[#163826]">
                  {category.name}
                </Link>
              </>
            )}
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="font-semibold text-[#163826]">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="section-container py-8 lg:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Gallery + Specs */}
          <div className="space-y-8 lg:col-span-7">
            <ProductGallery images={product.images} productName={product.name} />

            {/* Description Card */}
            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
              <h2 className="font-sans text-base font-bold text-[#163826]">Deskripsi Produk</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#404A42]">{product.description}</p>

              {/* Spec Table */}
              <h3 className="mt-6 mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#5C665E]">
                Spesifikasi Teknis
              </h3>
              <dl className="divide-y divide-[#F0EAE0] text-sm">
                {specRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <dt className="text-[#5C665E]">{row.label}</dt>
                    <dd className="font-semibold text-[#163826] sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Sticky Purchase & Info Column */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <Link
                href={category ? `/category/${category.slug}` : "/products"}
                className="inline-flex items-center rounded-full bg-[#163826]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163826] hover:bg-[#163826]/15"
              >
                {product.categoryName}
              </Link>

              <h1 className="mt-3 text-2xl font-bold leading-snug text-[#163826] sm:text-3xl">
                {product.name}
              </h1>

              {/* Price */}
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="text-3xl font-extrabold tracking-tight text-[#163826]">
                  {formatPrice(product.discountPrice ?? product.price)}
                </span>
                {product.discountPrice && (
                  <>
                    <span className="text-sm text-[#8C968E] line-through">
                      {formatPrice(product.price)}
                    </span>
                    <span className="rounded-full bg-[#C86428] px-2.5 py-0.5 text-xs font-bold text-white">
                      Hemat {discount}%
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Interactive WhatsApp Order Box */}
            <ProductOrderBox product={product} />

            {/* Outdoor Guarantees */}
            <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[#E5DDD0] bg-white p-4 text-xs">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#163826]" />
                <span className="font-medium text-[#181C19]">
                  100% Kayu Jati Solid Kering Oven — Anti-Rayap &amp; Tahan Cuaca
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Umbrella className="h-4 w-4 shrink-0 text-[#A66E38]" />
                <span className="font-medium text-[#181C19]">
                  Kain Payung Parasut / Kanvas Tahan Air &amp; Sinar UV
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 shrink-0 text-[#163826]" />
                <span className="font-medium text-[#181C19]">
                  Pengiriman Kargo Mebel Terpercaya ke Seluruh Indonesia
                </span>
              </div>
            </div>

            {/* Marketplace Badges */}
            <MarketplaceBadges variant="product" />
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-[#E5DDD0] pt-12">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163826]">
                  Rekomendasi Lainnya
                </span>
                <h2 className="mt-2 text-2xl font-bold text-[#163826] sm:text-3xl">
                  Produk Outdoor Terkait
                </h2>
              </div>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#163826] hover:text-[#A66E38]"
              >
                <span>Lihat Semua Produk</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
