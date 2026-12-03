import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { getCategoryBySlug, getProductsByCategory, categories } from "@/lib/dummy-data";
import ProductCard from "@/components/product/ProductCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Kategori Tidak Ditemukan" };
  return {
    title: `${cat.name} — Mebel Outdoor Jati | PayungJati Jepara`,
    description: cat.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const catProducts = getProductsByCategory(category.slug);

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Category Header */}
      <div className="bg-[#163826] py-10 text-white lg:py-14">
        <div className="section-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1.5 text-xs text-white/70"
          >
            <Link href="/" className="hover:text-white">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/products" className="hover:text-white">
              Katalog
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">{category.name}</span>
          </nav>

          <h1 className="text-3xl font-bold text-white sm:text-4xl">{category.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-white/80 sm:text-base">
            {category.description} • {catProducts.length} produk tersedia.
          </p>
        </div>
      </div>

      {/* Category Switcher + Product Grid */}
      <div className="section-container py-8 lg:py-12">
        {/* Horizontal Switcher */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-bold text-[#163826] hover:border-[#163826]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Semua Kategori</span>
          </Link>
          {categories.map((cat) => {
            const active = cat.slug === category.slug;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#163826] text-white"
                    : "border border-[#E5DDD0] bg-white text-[#163826] hover:border-[#A66E38]"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>

        {catProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {catProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E5DDD0] bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-[#163826]">Belum ada produk di kategori ini</h2>
            <p className="mt-2 text-sm text-[#5C665E]">
              Hubungi admin kami via WhatsApp untuk pesanan custom sesuai spesifikasi Anda.
            </p>
            <Link href="/products" className="btn-primary mt-6">
              Lihat Semua Produk
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
