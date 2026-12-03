"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Product, Category } from "@/types";
import ProductCard from "@/components/product/ProductCard";

interface Props {
  products: Product[];
  categories: Category[];
}

export default function HomeCatalogSection({ products, categories }: Props) {
  const [selectedCat, setSelectedCat] = useState<string>("all");
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    if (selectedCat === "all") {
      // Prioritize featured products first so the initial 8 represent the best across categories
      return [...products].sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }
    return products.filter((p) => p.categoryId === selectedCat);
  }, [products, selectedCat]);

  const visibleProducts =
    selectedCat === "all" && !showAll ? filtered.slice(0, 8) : filtered;

  return (
    <section id="katalog-produk" className="scroll-mt-24 py-16 lg:py-22">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#A66E38]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#875628]">
              Katalog Produk Pilihan
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
              Produk Outdoor Terpopuler PayungJati
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C665E] sm:text-base">
              Siap dipesan satuan untuk taman rumah maupun partai besar proyek kafe, resto, hotel,
              dan villa. Pilih kategori untuk memfilter cepat.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#163826]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#163826] transition-colors hover:border-[#163826] hover:bg-[#163826] hover:text-white md:self-auto"
          >
            <span>Filter Harga &amp; Semua Produk</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => {
              setSelectedCat("all");
              setShowAll(false);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              selectedCat === "all"
                ? "bg-[#163826] text-white shadow-xs"
                : "border border-[#E5DDD0] bg-white text-[#163826] hover:border-[#A66E38]"
            }`}
          >
            Pilihan Utama ({products.length})
          </button>
          {categories.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length;
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-[#163826] text-white shadow-xs"
                    : "border border-[#E5DDD0] bg-white text-[#163826] hover:border-[#A66E38]"
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Expand / Collapse All 20 Products Action */}
        {selectedCat === "all" && filtered.length > 8 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-[#163826]/25 bg-white px-6 py-3 text-sm font-bold text-[#163826] shadow-2xs transition-all hover:border-[#163826] hover:bg-[#163826] hover:text-white"
            >
              {showAll ? (
                <>
                  <span>Ringkas Tampilan (8 Produk)</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Tampilkan Semua {filtered.length} Produk di Sini</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#A66E38] px-6 py-3 text-sm font-bold text-white shadow-xs transition-all hover:bg-[#875628]"
            >
              <span>Buka Halaman Katalog</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
