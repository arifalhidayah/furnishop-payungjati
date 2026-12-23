"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ExternalLink,
  ToggleLeft,
  ToggleRight,
  Sparkles,
  Upload,
  Save,
  RotateCcw,
  Loader2,
} from "lucide-react";
import { Banner } from "@/types";
import { uploadMediaToR2 } from "@/lib/client-image";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import toast from "react-hot-toast";

const DEFAULT_HERO_URL = "/images/hero-alfresco.jpg";

export default function AdminBanners() {
  const { refreshSettings } = useSiteSettings();
  const fileRef = useRef<HTMLInputElement>(null);

  const [heroUrl, setHeroUrl] = useState(DEFAULT_HERO_URL);
  const [heroAlt, setHeroAlt] = useState(
    "Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara"
  );
  const [banners, setBanners] = useState<Banner[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [savingHero, setSavingHero] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/banners", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as {
            heroBannerUrl: string;
            heroBannerAlt: string;
            banners: Banner[];
          };
          setHeroUrl(data.heroBannerUrl || DEFAULT_HERO_URL);
          setHeroAlt(data.heroBannerAlt || "");
          setBanners(data.banners || []);
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleHeroUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadMediaToR2(file, "banners");
      setHeroUrl(res.url);
      toast.success("Gambar banner baru terunggah! Klik 'Simpan Banner Utama' untuk menayangkan.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal mengunggah gambar banner.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const saveHeroBanner = async (overrideUrl?: string) => {
    setSavingHero(true);
    try {
      const res = await fetch("/api/admin/banners", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "hero",
          heroBannerUrl: overrideUrl ?? heroUrl,
          heroBannerAlt: heroAlt,
        }),
      });
      const data = (await res.json()) as { heroBannerUrl?: string; error?: string };
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan banner.");
      if (data.heroBannerUrl) setHeroUrl(data.heroBannerUrl);
      await refreshSettings();
      toast.success("Hero Banner utama berhasil diperbarui di semua perangkat!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal menyimpan banner.");
    } finally {
      setSavingHero(false);
    }
  };

  const togglePromoBanner = async (b: Banner) => {
    try {
      const res = await fetch("/api/admin/banners", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "promo", id: b.id, isActive: !b.isActive }),
      });
      if (!res.ok) throw new Error("Gagal mengubah status banner.");
      const data = (await res.json()) as { banners: Banner[] };
      setBanners(data.banners);
      toast.success("Status banner diperbarui di database.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal memperbarui banner.");
    }
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Hero &amp; Banner Promosi</h1>
        <p className="mt-1 text-sm text-[#5C665E]">
          Ubah gambar Hero Banner utama langsung dari HP atau laptop Anda — otomatis tayang di semua
          perangkat.
        </p>
      </div>

      {/* Active Hero Banner Editor */}
      <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs">
        <div className="border-b border-[#EFE9DE] bg-[#FAF7F2] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#A66E38]" />
            <h2 className="font-sans text-base font-bold text-[#163826]">
              Hero Banner Utama Beranda (Clean Tanpa Teks)
            </h2>
          </div>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#163826]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#163826] hover:bg-[#163826] hover:text-white"
          >
            <span>Lihat Live di Beranda</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="p-6 space-y-5">
          {/* Live Preview */}
          <div className="relative aspect-[21/9] max-h-[340px] w-full overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#EFE9DE]">
            {loading ? (
              <div className="flex h-full items-center justify-center text-sm text-[#5C665E]">
                Memuat banner...
              </div>
            ) : (
              <img src={heroUrl} alt={heroAlt} className="h-full w-full object-cover object-center" />
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={(e) => handleHeroUpload(e.target.files?.[0])}
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                URL Gambar Hero Banner
              </label>
              <input
                className="input-field text-xs"
                value={heroUrl}
                onChange={(e) => setHeroUrl(e.target.value)}
                placeholder="/images/hero-alfresco.jpg atau URL R2"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Deskripsi Alt Gambar (untuk SEO Google)
              </label>
              <input
                className="input-field text-xs"
                value={heroAlt}
                onChange={(e) => setHeroAlt(e.target.value)}
              />
            </div>
          </div>

          <p className="text-xs text-[#5C665E]">
            Rekomendasi ukuran foto banner: landscape lebar rasio <strong>16:9 atau 21:9</strong>{" "}
            (minimal lebar 1600 px) agar tajam di layar laptop maupun HP.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-[#A66E38] bg-[#FAF7F2] px-5 py-2.5 text-xs font-bold text-[#875628] transition hover:bg-[#A66E38] hover:text-white disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>{uploading ? "Mengunggah ke R2..." : "Upload Foto Banner Baru"}</span>
            </button>

            <button
              type="button"
              disabled={savingHero || uploading}
              onClick={() => saveHeroBanner()}
              className="btn-primary px-6 py-2.5 text-xs disabled:opacity-60"
            >
              {savingHero ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>{savingHero ? "Menyimpan..." : "Simpan Banner Utama"}</span>
            </button>

            {heroUrl !== DEFAULT_HERO_URL && (
              <button
                type="button"
                disabled={savingHero}
                onClick={() => {
                  setHeroUrl(DEFAULT_HERO_URL);
                  void saveHeroBanner(DEFAULT_HERO_URL);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-4 py-2.5 text-xs font-bold text-[#5C665E] hover:border-[#163826] hover:text-[#163826]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset ke Banner Default</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Secondary Promo Banners */}
      {banners.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {banners.map((b) => (
            <div
              key={b.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-[#F0EAE0] bg-[#EFE9DE]">
                <img src={b.image} alt={b.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A66E38]">
                    Banner #{b.sortOrder}
                  </span>
                  <h3 className="mt-1 font-sans text-sm font-bold text-[#163826]">{b.title}</h3>
                  <p className="mt-1 text-xs text-[#5C665E]">{b.subtitle}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F0EAE0] pt-3">
                  <button
                    type="button"
                    onClick={() => togglePromoBanner(b)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      b.isActive ? "bg-[#1FAF53]/12 text-[#146C35]" : "bg-red-50 text-red-600"
                    }`}
                  >
                    {b.isActive ? (
                      <ToggleRight className="h-4 w-4" />
                    ) : (
                      <ToggleLeft className="h-4 w-4" />
                    )}
                    <span>{b.isActive ? "Aktif" : "Nonaktif"}</span>
                  </button>
                  <Link
                    href={b.linkUrl}
                    target="_blank"
                    className="text-xs font-bold text-[#163826] hover:text-[#A66E38]"
                  >
                    {b.ctaText || "Lihat"} →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
