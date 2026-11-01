"use client";
import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/dummy-data";
import { Product } from "@/types";
import ProductCard from "@/components/product/ProductCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    const q = query.toLowerCase();
    const filtered = products.filter(p =>
      p.isActive && (
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      )
    );
    setResults(filtered);
    setSearched(true);
  }, [query]);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "var(--color-primary)", padding: "48px 0 56px" }}>
        <div className="section-container">
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,42px)", color: "white", marginBottom: "24px" }}>
            Cari Produk
          </h1>
          <div style={{ position: "relative", maxWidth: "600px" }}>
            <Search size={18} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--color-text-muted)" }} />
            <input
              autoFocus
              className="input-field"
              placeholder="Ketik nama produk, kategori, atau kata kunci..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              style={{ paddingLeft: "44px", paddingRight: query ? "44px" : "16px", fontSize: "15px", height: "52px", borderColor: "var(--color-accent)", boxShadow: "0 0 0 3px rgba(201,169,110,0.2)" }}
            />
            {query && (
              <button onClick={() => setQuery("")} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", display: "flex", alignItems: "center" }}>
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="section-container" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
        {!searched ? (
          /* Empty State — Belum ada pencarian */
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ width: "80px", height: "80px", background: "rgba(201,169,110,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <Search size={36} style={{ color: "var(--color-accent)" }} />
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--color-primary)", marginBottom: "8px", fontSize: "22px" }}>
              Cari furniture impian Anda
            </h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "15px" }}>
              Ketik nama produk atau kategori yang ingin Anda cari
            </p>
          </div>
        ) : results.length === 0 ? (
          /* No results */
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <div style={{ width: "80px", height: "80px", background: "#FFF0F0", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <SlidersHorizontal size={36} style={{ color: "#E53E3E" }} />
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", color: "var(--color-primary)", marginBottom: "8px", fontSize: "22px" }}>
              Produk tidak ditemukan
            </h2>
            <p style={{ color: "var(--color-text-muted)", fontSize: "15px", marginBottom: "24px" }}>
              Tidak ada produk yang cocok dengan kata kunci{" "}
              <strong style={{ color: "var(--color-primary)" }}>"{query}"</strong>
            </p>
            <button onClick={() => setQuery("")} className="btn-outline">
              Hapus Pencarian
            </button>
          </div>
        ) : (
          /* Results found */
          <div>
            <div style={{ marginBottom: "28px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <p style={{ color: "var(--color-text-muted)", fontSize: "14px" }}>
                Menampilkan <strong style={{ color: "var(--color-primary)" }}>{results.length} produk</strong> untuk kata kunci{" "}
                <strong style={{ color: "var(--color-primary)" }}>"{query}"</strong>
              </p>
              <button onClick={() => setQuery("")} style={{ display: "flex", alignItems: "center", gap: "6px", background: "none", border: "none", cursor: "pointer", color: "var(--color-text-muted)", fontSize: "13px" }}>
                <X size={14} /> Hapus pencarian
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "24px" }}>
              {results.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}