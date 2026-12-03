"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, X, Sparkles, ChevronRight } from "lucide-react";
import { products, categories } from "@/lib/dummy-data";
import ProductCard from "@/components/product/ProductCard";

const POPULAR_QUERIES = [
  "Meja Magic",
  "Payung Kafe",
  "Payung Taman",
  "Sunbed",
  "Kursi Malas",
  "Ayunan",
  "Gazebo",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products.filter(
      (p) =>
        p.isActive &&
        (p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }, [query]);

  const hasSearched = query.trim().length >= 2;

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Search Hero */}
      <div className="bg-[#163826] py-12 text-white lg:py-16">
        <div className="section-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1.5 text-xs text-white/70"
          >
            <Link href="/" className="hover:text-white">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">Pencarian</span>
          </nav>

          <h1 className="text-3xl font-bold text-white sm:text-4xl">Cari Furniture Outdoor</h1>
          <p className="mt-2 text-sm text-white/75">
            Ketik nama produk, ukuran, atau kategori yang Anda cari.
          </p>

          <div className="relative mt-6 max-w-2xl">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#5C665E]" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Contoh: meja magic, payung kafe, sunbed kolam, ayunan..."
              className="w-full rounded-2xl border-2 border-transparent bg-white py-4 pr-12 pl-12 text-sm font-medium text-[#181C19] shadow-lg outline-none focus:border-[#E6B980]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Bersihkan kata kunci"
                className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-[#EFE9DE] p-1 text-[#163826]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Popular Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E6B980]">
              <Sparkles className="h-3.5 w-3.5" /> Populer:
            </span>
            {POPULAR_QUERIES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white hover:text-[#163826]"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Area */}
      <div className="section-container py-10 lg:py-14">
        {!hasSearched ? (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-[#163826]">Jelajahi Berdasarkan Kategori</h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/category/${cat.slug}`}
                    className="rounded-full border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-bold text-[#163826] transition hover:border-[#A66E38] hover:text-[#A66E38]"
                  >
                    {cat.name} ({cat.productCount})
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-5 text-xl font-bold text-[#163826]">Produk Terpopuler</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {products
                  .filter((p) => p.isFeatured)
                  .slice(0, 4)
                  .map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
              </div>
            </div>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DDD0] bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-bold text-[#163826]">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-[#5C665E]">
              Coba kata kunci lain seperti <strong>Meja Payung</strong>, <strong>Sunbed</strong>,
              atau <strong>Ayunan</strong>.
            </p>
            <button type="button" onClick={() => setQuery("")} className="btn-primary mt-6">
              Lihat Produk Populer
            </button>
          </div>
        ) : (
          <div>
            <p className="mb-6 text-sm text-[#5C665E]">
              Ditemukan <strong className="text-[#163826]">{results.length} produk</strong> untuk
              pencarian &ldquo;<strong className="text-[#163826]">{query}</strong>&rdquo;
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
