"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Plus,
  Eye,
  Trash2,
  Search,
  ToggleLeft,
  ToggleRight,
  Star,
} from "lucide-react";
import { products as initialProducts, categories } from "@/lib/dummy-data";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "featured">("all");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        !search.trim() ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.categoryName.toLowerCase().includes(search.toLowerCase());
      const matchCat = !categoryFilter || p.categoryId === categoryFilter;
      const matchStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "active"
            ? p.isActive
            : p.isFeatured;
      return matchSearch && matchCat && matchStatus;
    });
  }, [products, search, categoryFilter, statusFilter]);

  const toggleActive = (id: string) => {
    const target = products.find((x) => x.id === id);
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
    toast.success(`${target?.name} ${target?.isActive ? "dinonaktifkan" : "diaktifkan"}`);
  };

  const toggleFeatured = (id: string) => {
    const target = products.find((x) => x.id === id);
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFeatured: !p.isFeatured } : p))
    );
    toast.success(
      `${target?.name} ${target?.isFeatured ? "dihapus dari" : "ditambahkan ke"} produk unggulan`
    );
  };

  const removeProduct = (id: string) => {
    const target = products.find((x) => x.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success(`"${target?.name}" dihapus dari tampilan demo (hubungkan D1 untuk permanen)`);
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Manajemen Produk</h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Menampilkan {filtered.length} dari {products.length} produk outdoor PayungJati Jepara
          </p>
        </div>
        <Link href="/admin/products/new" className="btn-accent self-start text-xs sm:self-auto">
          <Plus className="h-4 w-4" />
          <span>Tambah Produk Baru</span>
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5DDD0] bg-white p-4 shadow-2xs md:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C665E]" />
          <input
            className="input-field pl-10"
            placeholder="Cari nama produk atau kategori..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="input-field md:w-56"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">Semua 7 Kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="input-field md:w-44"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as "all" | "active" | "featured")}
        >
          <option value="all">Semua Status</option>
          <option value="active">Aktif Saja</option>
          <option value="featured">Unggulan Saja</option>
        </select>
      </div>

      {/* Responsive Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5DDD0] bg-[#FAF7F2] text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
                <th className="px-5 py-3.5">Produk</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Harga</th>
                <th className="px-4 py-3.5">Unggulan</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EAE0]">
              {filtered.map((p) => (
                <tr key={p.id} className="transition-colors hover:bg-[#FAF7F2]/70">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={p.images[0]?.url}
                        alt={p.name}
                        className="h-12 w-14 shrink-0 rounded-xl border border-[#E5DDD0] object-cover"
                      />
                      <div className="min-w-0">
                        <div className="max-w-[240px] truncate font-bold text-[#163826]">
                          {p.name}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5C665E]">
                          {p.specs.dimensions || "Kayu Jati Solid"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#EFE9DE] px-2.5 py-1 text-[11px] font-bold text-[#875628]">
                      {p.categoryName}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-extrabold text-[#163826]">
                      {formatPrice(p.discountPrice ?? p.price)}
                    </div>
                    {p.discountPrice && (
                      <div className="text-[11px] text-[#8C968E] line-through">
                        {formatPrice(p.price)}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(p.id)}
                      title="Toggle Produk Unggulan"
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        p.isFeatured
                          ? "bg-[#A66E38]/15 text-[#875628]"
                          : "bg-[#F4EFE6] text-[#8C968E] hover:text-[#163826]"
                      }`}
                    >
                      <Star className={`h-3.5 w-3.5 ${p.isFeatured ? "fill-[#A66E38]" : ""}`} />
                      <span>{p.isFeatured ? "Unggulan" : "Reguler"}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleActive(p.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
                        p.isActive
                          ? "bg-[#1FAF53]/12 text-[#146C35]"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {p.isActive ? (
                        <ToggleRight className="h-4 w-4" />
                      ) : (
                        <ToggleLeft className="h-4 w-4" />
                      )}
                      <span>{p.isActive ? "Aktif" : "Nonaktif"}</span>
                    </button>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/products/${p.slug}`}
                        target="_blank"
                        title="Lihat Halaman Produk"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DDD0] bg-[#FAF7F2] text-[#163826] transition hover:border-[#163826] hover:bg-[#163826] hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeProduct(p.id)}
                        title="Hapus Produk"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[#5C665E]">
            Tidak ada produk yang cocok dengan filter Anda.
          </div>
        )}
      </div>
    </div>
  );
}
