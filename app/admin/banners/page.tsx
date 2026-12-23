"use client";
import { useState } from "react";
import Link from "next/link";
import { ExternalLink, ToggleLeft, ToggleRight, Sparkles } from "lucide-react";
import { banners as initialBanners } from "@/lib/dummy-data";
import toast from "react-hot-toast";

export default function AdminBanners() {
  const [banners, setBanners] = useState(initialBanners);

  const toggleActive = (id: string) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b)));
    toast.success("Status banner diperbarui");
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Hero &amp; Banner Promosi</h1>
        <p className="mt-1 text-sm text-[#5C665E]">
          Kelola visual Hero utama dan banner promosi kategori di Beranda.
        </p>
      </div>

      {/* Active Hero Preview Card */}
      <div className="overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="aspect-[16/9] bg-[#EFE9DE] lg:col-span-5 lg:aspect-auto">
            <img
              src="/images/hero-alfresco.jpg"
              alt="Hero Utama PayungJati Jepara"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center p-6 lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#163826]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#163826]">
              <Sparkles className="h-3.5 w-3.5 text-[#A66E38]" />
              Hero Utama Beranda Aktif
            </span>
            <h2 className="mt-3 text-xl font-bold text-[#163826]">
              Meja Payung &amp; Mebel Outdoor Kayu Jati Solid
            </h2>
            <p className="mt-1.5 text-sm text-[#5C665E]">
              Banner visual bersih penuh tanpa teks overlay, diikuti strip 4 keunggulan, kontak
              WhatsApp, lokasi workshop, dan Official Marketplace tepat di bawah banner.
            </p>
            <div className="mt-4">
              <Link
                href="/"
                target="_blank"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#163826]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-bold text-[#163826] hover:bg-[#163826] hover:text-white"
              >
                <span>Preview Beranda</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Secondary Promo Banners */}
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
                  Urutan #{b.sortOrder}
                </span>
                <h3 className="mt-1 font-sans text-sm font-bold text-[#163826]">{b.title}</h3>
                <p className="mt-1 text-xs text-[#5C665E]">{b.subtitle}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#F0EAE0] pt-3">
                <button
                  type="button"
                  onClick={() => toggleActive(b.id)}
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
    </div>
  );
}
