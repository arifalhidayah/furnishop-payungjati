"use client";
import { useState, FormEvent } from "react";
import Link from "next/link";
import { Save, ArrowLeft, Upload, CheckCircle2 } from "lucide-react";
import { categories } from "@/lib/dummy-data";
import toast from "react-hot-toast";

export default function NewProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    discountPrice: "",
    categoryId: categories[0]?.id ?? "1",
    shortDesc: "",
    description: "",
    dimensions: "",
    material: "Kayu Jati Solid TPK + Kain Parasut Anti-UV",
    color: "Natural Teak / Hijau / Putih / Custom",
    weight: "",
    isActive: true,
    isFeatured: false,
  });

  const update = (key: string, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.price) {
      toast.error("Mohon isi nama produk dan harga normal terlebih dahulu.");
      return;
    }
    toast.success(
      `Produk "${form.name}" divalidasi! Hubungkan Cloudflare D1 + R2 untuk penyimpanan permanen.`
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="admin-page-container mx-auto max-w-5xl space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-3.5">
        <Link
          href="/admin/products"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#163826] shadow-2xs transition hover:border-[#163826]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-[#163826]">Tambah Produk Outdoor Baru</h1>
          <p className="text-sm text-[#5C665E]">
            Lengkapi detail mebel jati, dimensi payung, dan harga jual.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-6 lg:col-span-8">
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">Informasi Produk</h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Nama Produk *
              </label>
              <input
                required
                className="input-field"
                placeholder="Contoh: Set Meja Payung Kafe Jati Ø 3 Meter + 4 Kursi Lipat"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Ringkasan Singkat (Tampil di Kartu Produk) *
              </label>
              <input
                className="input-field"
                placeholder="Contoh: 1 meja bundar jati Ø120cm + 4 kursi lipat + payung kanvas anti-UV."
                value={form.shortDesc}
                onChange={(e) => update("shortDesc", e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Deskripsi Lengkap
              </label>
              <textarea
                rows={4}
                className="input-field resize-y"
                placeholder="Jelaskan keunggulan konstruksi kayu jati, jenis kain payung, dan kegunaan untuk kafe/taman..."
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </div>
          </div>

          {/* Outdoor Specifications */}
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">
              Spesifikasi Teknis Outdoor
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Dimensi / Diameter Payung
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: Ø Meja 120 cm, Payung 2.5 m"
                  value={form.dimensions}
                  onChange={(e) => update("dimensions", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Estimasi Berat
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: 45 kg"
                  value={form.weight}
                  onChange={(e) => update("weight", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Material Kayu &amp; Kain
                </label>
                <input
                  className="input-field"
                  value={form.material}
                  onChange={(e) => update("material", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Pilihan Warna Kain / Finishing
                </label>
                <input
                  className="input-field"
                  value={form.color}
                  onChange={(e) => update("color", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Cloudflare R2 Media Dropzone */}
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="mb-3 font-sans text-base font-bold text-[#163826]">
              Foto Produk (Cloudflare R2 Storage)
            </h2>
            <button
              type="button"
              onClick={() =>
                toast("Bucket Cloudflare R2 siap dihubungkan (lihat CLOUDFLARE_SETUP.md)")
              }
              className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5C9B8] bg-[#FAF7F2] px-6 py-10 text-center transition hover:border-[#A66E38]"
            >
              <Upload className="mb-2.5 h-8 w-8 text-[#A66E38]" />
              <span className="text-sm font-bold text-[#163826]">
                Klik untuk unggah foto ke Cloudflare R2
              </span>
              <span className="mt-1 text-xs text-[#5C665E]">
                JPG, PNG, atau WebP • Maks 5MB per foto • Zero bandwidth fee via R2 CDN
              </span>
            </button>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">Harga &amp; Kategori</h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Kategori Outdoor *
              </label>
              <select
                className="input-field"
                value={form.categoryId}
                onChange={(e) => update("categoryId", e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Harga Normal (Rp) *
              </label>
              <input
                required
                type="number"
                className="input-field"
                placeholder="Contoh: 1350000"
                value={form.price}
                onChange={(e) => update("price", e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Harga Promo (Opsional)
              </label>
              <input
                type="number"
                className="input-field"
                placeholder="Kosongkan jika tanpa diskon"
                value={form.discountPrice}
                onChange={(e) => update("discountPrice", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">Visibilitas</h2>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#181C19]">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => update("isActive", e.target.checked)}
                className="h-4 w-4 accent-[#163826]"
              />
              <span>Aktif (tampil di katalog)</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#181C19]">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => update("isFeatured", e.target.checked)}
                className="h-4 w-4 accent-[#A66E38]"
              />
              <span>Tandai Produk Unggulan Beranda</span>
            </label>
          </div>

          <div className="space-y-2.5">
            <button type="submit" className="btn-primary w-full py-3.5 text-sm">
              <Save className="h-4 w-4" />
              <span>Simpan Produk</span>
            </button>
            <Link
              href="/admin/products"
              className="flex w-full items-center justify-center rounded-full border border-[#E5DDD0] bg-white py-3 text-xs font-bold text-[#163826] transition hover:border-[#163826]"
            >
              Batal
            </Link>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-3.5 text-xs text-[#5C665E]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163826]" />
            <span>
              Semua produk baru otomatis terhubung ke template pesanan WhatsApp &amp; sitemap SEO.
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
