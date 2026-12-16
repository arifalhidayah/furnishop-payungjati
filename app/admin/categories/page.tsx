"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Plus, ExternalLink, ToggleLeft, ToggleRight } from "lucide-react";
import { categories as initialCategories } from "@/lib/dummy-data";
import { Category } from "@/types";
import CategoryIcon from "@/components/common/CategoryIcon";
import toast from "react-hot-toast";

export default function AdminCategories() {
  const [list, setList] = useState<Category[]>(initialCategories);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const toggleActive = (id: string) => {
    setList((prev) => prev.map((c) => (c.id === id ? { ...c, isActive: !c.isActive } : c)));
    toast.success("Status kategori diperbarui");
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const slug = newName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const item: Category = {
      id: String(list.length + 1),
      name: newName.trim(),
      slug,
      description: newDesc.trim() || "Koleksi mebel outdoor kayu jati solid Jepara.",
      image: "",
      icon: "[Outdoor]",
      productCount: 0,
      isActive: true,
    };
    setList((prev) => [...prev, item]);
    setNewName("");
    setNewDesc("");
    setShowAdd(false);
    toast.success(`Kategori "${item.name}" ditambahkan (hubungkan Cloudflare D1 untuk permanen)`);
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Kategori Produk Outdoor</h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            {list.length} kategori aktif di katalog PayungJati Jepara
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          className="btn-accent self-start text-xs sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Kategori</span>
        </button>
      </div>

      {showAdd && (
        <form
          onSubmit={handleAdd}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-[#A66E38]/40 bg-white p-5 shadow-xs sm:grid-cols-12"
        >
          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-bold text-[#163826]">Nama Kategori *</label>
            <input
              required
              className="input-field"
              placeholder="Contoh: Kursi Bar Outdoor"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </div>
          <div className="sm:col-span-6">
            <label className="mb-1 block text-xs font-bold text-[#163826]">Deskripsi Singkat</label>
            <input
              className="input-field"
              placeholder="Deskripsi kategori..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
          </div>
          <div className="flex items-end sm:col-span-2">
            <button type="submit" className="btn-primary w-full py-2.5 text-xs">
              Simpan
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs transition hover:border-[#A66E38]"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] text-[#163826]">
                  <CategoryIcon slug={cat.slug} className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#EFE9DE] px-2.5 py-1 text-[11px] font-bold text-[#875628]">
                  {cat.productCount} produk
                </span>
              </div>

              <h2 className="mt-4 font-sans text-base font-bold text-[#163826]">{cat.name}</h2>
              <p className="mt-0.5 font-mono text-[11.5px] text-[#8C968E]">/{cat.slug}</p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C665E]">
                {cat.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE0] pt-3.5">
              <button
                type="button"
                onClick={() => toggleActive(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  cat.isActive ? "bg-[#1FAF53]/12 text-[#146C35]" : "bg-red-50 text-red-600"
                }`}
              >
                {cat.isActive ? (
                  <ToggleRight className="h-4 w-4" />
                ) : (
                  <ToggleLeft className="h-4 w-4" />
                )}
                <span>{cat.isActive ? "Aktif" : "Nonaktif"}</span>
              </button>

              <Link
                href={`/category/${cat.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#163826] hover:text-[#A66E38]"
              >
                <span>Lihat</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
