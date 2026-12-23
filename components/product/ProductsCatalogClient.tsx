"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X, RotateCcw, ChevronRight } from "lucide-react";
import { Product, Category } from "@/types";
import ProductCard from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";

export default function ProductsCatalogClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const maxCatalogPrice = Math.max(
    10000000,
    ...products.map((p) => p.discountPrice ?? p.price)
  );
  const sliderMax = Math.ceil(maxCatalogPrice / 500000) * 500000;

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(sliderMax);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter((p) => p.isActive);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (selectedCategory) {
      result = result.filter((p) => p.categoryId === selectedCategory);
    }
    result = result.filter((p) => (p.discountPrice ?? p.price) <= maxPrice);

    if (sortBy === "price_asc") {
      result = [...result].sort(
        (a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)
      );
    } else if (sortBy === "price_desc") {
      result = [...result].sort(
        (a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)
      );
    } else if (sortBy === "popular") {
      result = [...result].sort((a, b) => b.views - a.views);
    } else if (sortBy === "newest") {
      result = [...result].sort((a, b) =>
        String(b.createdAt).localeCompare(String(a.createdAt))
      );
    }
    return result;
  }, [products, search, selectedCategory, sortBy, maxPrice]);

  const hasActiveFilter = Boolean(search.trim() || selectedCategory || maxPrice < sliderMax);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSortBy("newest");
    setMaxPrice(sliderMax);
  };

  const selectedCategoryObj = categories.find((c) => c.id === selectedCategory);

  const filterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-sans text-base font-bold text-[#163826]">Filter Produk</h2>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#A66E38] hover:text-[#163826]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        )}
      </div>

      <div>
        <h3 className="mb-3 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C665E]">
          Kategori Outdoor
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("");
              setMobileFilterOpen(false);
            }}
            className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
              selectedCategory === ""
                ? "bg-[#163826] text-white"
                : "text-[#181C19] hover:bg-[#EFE9DE]"
            }`}
          >
            <span>Semua Kategori</span>
            <span className={selectedCategory === "" ? "text-white/80" : "text-[#5C665E]"}>
              {products.filter((p) => p.isActive).length}
            </span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.isActive && p.categoryId === cat.id).length;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setMobileFilterOpen(false);
                }}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                  active ? "bg-[#163826] text-white" : "text-[#181C19] hover:bg-[#EFE9DE]"
                }`}
              >
                <span className="truncate pr-2">{cat.name}</span>
                <span className={active ? "text-white/80" : "text-[#5C665E]"}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#EFE9DE] pt-5">
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#5C665E]">
            Batas Harga
          </h3>
          <span className="text-xs font-extrabold text-[#163826]">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={350000}
          max={sliderMax}
          step={250000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full cursor-pointer"
        />
        <div className="mt-1.5 flex justify-between text-[11px] text-[#5C665E]">
          <span>Rp 350 rb</span>
          <span>{formatPrice(sliderMax)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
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
            <span className="font-semibold text-white">Katalog Produk</span>
          </nav>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Katalog Meja Payung &amp; Furniture Outdoor
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/75 sm:text-base">
            Temukan {filtered.length} koleksi pilihan berbahan kayu jati solid Jepara untuk kafe,
            taman rumah, kolam renang, dan resort.
          </p>
        </div>
      </div>

      <div className="section-container py-8 lg:py-12">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C665E]" />
            <input
              type="text"
              className="input-field pl-10 pr-10"
              placeholder="Cari meja payung, sunbed, kursi malas, ayunan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#5C665E] hover:text-[#163826]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <select
              aria-label="Urutkan produk"
              className="input-field w-full sm:w-48"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Urutkan: Terbaru</option>
              <option value="popular">Urutkan: Terpopuler</option>
              <option value="price_asc">Harga: Terendah</option>
              <option value="price_desc">Harga: Tertinggi</option>
            </select>

            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#E5DDD0] bg-white px-4 py-3 text-xs font-bold text-[#163826] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {hasActiveFilter && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {selectedCategoryObj && (
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#163826] px-3 py-1 text-xs font-semibold text-white"
              >
                <span>{selectedCategoryObj.name}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {maxPrice < sliderMax && (
              <button
                type="button"
                onClick={() => setMaxPrice(sliderMax)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#A66E38] px-3 py-1 text-xs font-semibold text-white"
              >
                <span>Maks. {formatPrice(maxPrice)}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {search.trim() && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-3 py-1 text-xs font-semibold text-[#163826]"
              >
                <span>&ldquo;{search}&rdquo;</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[270px_1fr]">
          <aside className="sticky top-24 hidden rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs lg:block">
            {filterPanel}
          </aside>

          <div>
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DDD0] bg-white px-6 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#EFE9DE] text-[#5C665E]">
                  <Search className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-[#163826]">Produk tidak ditemukan</h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#5C665E]">
                  Coba ubah kata kunci pencarian atau reset filter untuk melihat seluruh koleksi
                  meja payung dan furniture outdoor kami.
                </p>
                <button type="button" onClick={resetFilters} className="btn-primary mt-6">
                  Reset Semua Filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0F261A]/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="flex h-full w-80 max-w-[88vw] flex-col bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-[#EFE9DE] pb-3">
              <span className="font-sans text-sm font-bold text-[#163826]">Filter &amp; Kategori</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Tutup filter"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF7F2] text-[#163826]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{filterPanel}</div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              Tampilkan {filtered.length} Produk
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
