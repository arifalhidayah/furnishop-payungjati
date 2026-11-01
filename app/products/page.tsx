"use client";
import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "@/lib/dummy-data";
import ProductCard from "@/components/product/ProductCard";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(15000000);
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    let result = products.filter(p => p.isActive);
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.tags.some(t => t.includes(search.toLowerCase())));
    if (selectedCategory) result = result.filter(p => p.categoryId === selectedCategory);
    result = result.filter(p => (p.discountPrice ?? p.price) >= minPrice && (p.discountPrice ?? p.price) <= maxPrice);
    if (sortBy === "price_asc") result = [...result].sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    if (sortBy === "price_desc") result = [...result].sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    if (sortBy === "popular") result = [...result].sort((a, b) => b.views - a.views);
    return result;
  }, [search, selectedCategory, sortBy, minPrice, maxPrice]);

  const resetFilters = () => { setSearch(""); setSelectedCategory(""); setSortBy("newest"); setMinPrice(0); setMaxPrice(15000000); };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)" }}>
      {/* Header */}
      <div style={{ background: "var(--color-primary)", padding: "48px 0 32px" }}>
        <div className="section-container">
          <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", marginBottom: "8px" }}>
            <a href="/" style={{ color: "inherit", textDecoration: "none" }}>Beranda</a> / Produk
          </div>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "36px", fontWeight: "600", color: "white", marginBottom: "8px" }}>Semua Produk</h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "15px" }}>{filtered.length} produk ditemukan</p>
        </div>
      </div>

      <div className="section-container" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        {/* Search + Sort bar */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, position: "relative", minWidth: "200px" }}>
            <Search size={16} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
            <input className="input-field" placeholder="Cari produk..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: "40px" }} />
          </div>
          <select className="input-field" value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ width: "auto", minWidth: "140px" }}>
            <option value="newest">Terbaru</option>
            <option value="popular">Terpopuler</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
          </select>
          <button onClick={() => setShowFilter(!showFilter)} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 18px", border: "1.5px solid var(--color-border)", borderRadius: "6px", background: "white", cursor: "pointer", fontWeight: "600", fontSize: "14px", color: "var(--color-primary)" }}>
            <SlidersHorizontal size={16} /> Filter
          </button>
        </div>

        <div className={`product-catalog-layout ${showFilter ? "has-filter" : ""}`}>
          {/* Filter Panel */}
          {showFilter && (
            <div style={{ background: "white", border: "1px solid var(--color-border)", borderRadius: "16px", padding: "24px", position: "sticky", top: "90px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
                <h3 style={{ fontWeight: "700", fontSize: "15px", color: "var(--color-primary)" }}>Filter</h3>
                <button onClick={resetFilters} style={{ fontSize: "12px", color: "var(--color-accent)", border: "none", background: "none", cursor: "pointer", fontWeight: "600" }}>Reset</button>
              </div>
              {/* Category Filter */}
              <div style={{ marginBottom: "24px" }}>
                <h4 style={{ fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-text-muted)", marginBottom: "12px" }}>Kategori</h4>
                {categories.map(cat => (
                  <label key={cat.id} style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", padding: "6px 0", fontSize: "14px", color: selectedCategory === cat.id ? "var(--color-accent)" : "var(--color-text)" }}>
                    <input type="radio" name="category" checked={selectedCategory === cat.id} onChange={() => setSelectedCategory(cat.id === selectedCategory ? "" : cat.id)} style={{ accentColor: "var(--color-accent)" }} />
                    {cat.name} <span style={{ color: "var(--color-text-muted)", fontSize: "12px" }}>({cat.productCount})</span>
                  </label>
                ))}
                {selectedCategory && (
                  <button onClick={() => setSelectedCategory("")} style={{ fontSize: "12px", color: "var(--color-text-muted)", border: "none", background: "none", cursor: "pointer", marginTop: "4px" }}>
                    <X size={12} /> Hapus filter kategori
                  </button>
                )}
              </div>
              {/* Price Filter */}
              <div>
                <h4 style={{ fontSize: "13px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-text-muted)", marginBottom: "12px" }}>Harga Maksimum</h4>
                <input type="range" min={0} max={15000000} step={500000} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} style={{ width: "100%", marginBottom: "8px" }} />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--color-text-muted)" }}>
                  <span>Rp 0</span>
                  <span style={{ color: "var(--color-accent)", fontWeight: "600" }}>Rp {maxPrice.toLocaleString("id-ID")}</span>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: "center", padding: "80px 0" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>ðŸ”</div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "22px", color: "var(--color-primary)", marginBottom: "8px" }}>Produk tidak ditemukan</h3>
                <p style={{ color: "var(--color-text-muted)" }}>Coba ubah kata kunci atau filter pencarian Anda</p>
                <button onClick={resetFilters} className="btn-accent" style={{ marginTop: "20px" }}>Reset Filter</button>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}