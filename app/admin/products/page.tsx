"use client";
import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  Eye,
  Trash2,
  Search,
  ToggleLeft,
  ToggleRight,
  Star,
  Pencil,
  Film,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { Product, Category } from "@/types";
import { formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "featured">("all");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/products", { cache: "no-store" });
      if (!res.ok) throw new Error("Gagal memuat produk dari server.");
      const data = (await res.json()) as { products: Product[]; categories: Category[] };
      setProducts(data.products || []);
      setCategories(data.categories || []);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal memuat produk.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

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

  const toggleField = async (p: Product, field: "isActive" | "isFeatured") => {
    setBusyId(p.id);
    const nextVal = !p[field];
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: nextVal }),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        throw new Error(d.error || "Gagal memperbarui status.");
      }
      setProducts((prev) =>
        prev.map((item) => (item.id === p.id ? { ...item, [field]: nextVal } : item))
      );
      toast.success(
        field === "isActive"
          ? `${p.name} ${nextVal ? "diaktifkan" : "dinonaktifkan"}`
          : `${p.name} ${nextVal ? "ditandai unggulan" : "dihapus dari unggulan"}`
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal memperbarui produk.");
    } finally {
      setBusyId(null);
    }
  };

  const removeProduct = async (p: Product) => {
    if (!window.confirm(`Yakin ingin menghapus permanen produk "${p.name}"?`)) return;
    setBusyId(p.id);
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        throw new Error(d.error || "Gagal menghapus produk.");
      }
      setProducts((prev) => prev.filter((item) => item.id !== p.id));
      toast.success(`"${p.name}" berhasil dihapus permanen.`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal menghapus produk.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Manajemen Produk</h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Menampilkan {filtered.length} dari {products.length} produk di database Cloudflare D1
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => loadData()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-4 py-2.5 text-xs font-bold text-[#163826] hover:border-[#163826]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Muat Ulang</span>
          </button>
          <Link href="/admin/products/new" className="btn-accent text-xs">
            <Plus className="h-4 w-4" />
            <span>Tambah Produk Baru</span>
          </Link>
        </div>
      </div>

      {/* Filters */}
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
          <option value="">Semua Kategori ({categories.length})</option>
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

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs">
        {loading ? (
          <div className="flex items-center justify-center gap-2.5 py-16 text-sm text-[#5C665E]">
            <Loader2 className="h-5 w-5 animate-spin text-[#A66E38]" />
            <span>Memuat katalog dari Cloudflare D1...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-sm">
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
                {filtered.map((p) => {
                  const primaryImg = p.images.find((i) => i.isPrimary) ?? p.images[0];
                  const vidCount = p.videos?.length || 0;
                  const isBusy = busyId === p.id;
                  return (
                    <tr key={p.id} className="transition-colors hover:bg-[#FAF7F2]/70">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={primaryImg?.url || "/images/hero-alfresco.jpg"}
                            alt={p.name}
                            className="h-12 w-14 shrink-0 rounded-xl border border-[#E5DDD0] object-cover"
                          />
                          <div className="min-w-0">
                            <div className="max-w-[240px] truncate font-bold text-[#163826]">
                              {p.name}
                            </div>
                            <div className="mt-0.5 flex items-center gap-2 text-xs text-[#5C665E]">
                              <span>{p.images.length} foto</span>
                              {vidCount > 0 && (
                                <span className="inline-flex items-center gap-0.5 font-semibold text-[#A66E38]">
                                  • <Film className="h-3 w-3" /> {vidCount} video
                                </span>
                              )}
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
                          disabled={isBusy}
                          onClick={() => toggleField(p, "isFeatured")}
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
                          disabled={isBusy}
                          onClick={() => toggleField(p, "isActive")}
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
                            href={`/admin/products/${p.id}/edit`}
                            title="Edit Produk"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#A66E38]/35 bg-[#FAF7F2] px-2.5 text-xs font-bold text-[#875628] transition hover:bg-[#A66E38] hover:text-white"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            <span>Edit</span>
                          </Link>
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
                            disabled={isBusy}
                            onClick={() => removeProduct(p)}
                            title="Hapus Produk"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-[#5C665E]">
            Tidak ada produk yang cocok dengan filter Anda.
          </div>
        )}
      </div>
    </div>
  );
}
