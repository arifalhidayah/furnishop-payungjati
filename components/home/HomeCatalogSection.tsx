"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product, Category } from "@/types";
import ProductCard from "@/components/product/ProductCard";

interface Props {
  products: Product[];
  categories: Category[];
}

export default function HomeCatalogSection({ products, categories }: Props) {
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const filtered = useMemo(() => {
    if (selectedCat === "all") return products;
    return products.filter((p) => p.categoryId === selectedCat);
  }, [products, selectedCat]);

  return (
    <section id="katalog-produk" className="scroll-mt-24 py-16 lg:py-24">
      <div className="section-container">
        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#A66E38]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#875628]">
              Katalog 20 Produk Pilihan
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
              Produk Outdoor Terpopuler PayungJati
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C665E] sm:text-base">
              Siap dipesan satuan untuk taman rumah maupun partai besar proyek kafe, resto, hotel,
              dan villa. Klik kategori di bawah untuk memfilter cepat.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#163826]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#163826] transition-colors hover:border-[#163826] hover:bg-[#163826] hover:text-white md:self-auto"
          >
            <span>Buka Filter Lengkap</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => setSelectedCat("all")}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
              selectedCat === "all"
                ? "bg-[#163826] text-white shadow-xs"
                : "border border-[#E5DDD0] bg-white text-[#163826] hover:border-[#A66E38]"
            }`}
          >
            Semua Produk ({products.length})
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

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
