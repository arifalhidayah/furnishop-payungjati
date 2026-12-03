"use client";
import { useState, useEffect } from "react";
import { Minus, Plus, PhoneCall, Check, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { siteSettings, getStoredSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";

const FABRIC_OPTIONS = [
  { label: "Hijau Daun", swatch: "#1E5631" },
  { label: "Putih Kanvas", swatch: "#F5F2EB" },
  { label: "Merah Maroon", swatch: "#8B1E24" },
  { label: "Cream Natural", swatch: "#DFC9A6" },
  { label: "Biru Navy", swatch: "#1E3A5F" },
  { label: "Custom Warna", swatch: "#A66E38" },
];

export default function ProductOrderBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [fabric, setFabric] = useState("Hijau Daun");
  const [customLogo, setCustomLogo] = useState(false);
  const [waNumber, setWaNumber] = useState(siteSettings.waNumber);
  const [origin, setOrigin] = useState(siteSettings.siteUrl ?? "https://payungjati.com");

  useEffect(() => {
    setWaNumber(getStoredSettings().waNumber);
    setOrigin(window.location.origin);
  }, []);

  const unitPrice = product.discountPrice ?? product.price;
  const totalPrice = unitPrice * qty;
  const isWholesale = qty >= 5;

  const orderMessage = [
    "Halo Admin PayungJati Jepara, saya ingin memesan / konsultasi produk berikut:",
    "",
    `Produk      : *${product.name}*`,
    `Harga Satuan: ${formatPrice(unitPrice)}`,
    `Jumlah      : ${qty} set${isWholesale ? " (Mohon info harga grosir/proyek)" : ""}`,
    `Estimasi    : ${formatPrice(totalPrice)}`,
    `Pilihan Kain: ${fabric}`,
    `Sablon Logo : ${customLogo ? "Ya, ingin tambah sablon logo kafe/brand" : "Tidak (polos)"}`,
    `Link Produk : ${origin}/products/${product.slug}`,
    "",
    "Mohon info ketersediaan stok dan estimasi ongkir ke kota saya. Terima kasih!",
  ].join("\n");

  const consultMessage = `Halo Admin PayungJati, saya ingin konsultasi custom ukuran atau penawaran proyek untuk produk *${product.name}*.`;

  return (
    <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-xs sm:p-6">
      {/* Fabric Option */}
      <div className="mb-5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#5C665E]">
            Pilihan Warna Kain / Finishing
          </span>
          <span className="text-xs font-bold text-[#163826]">{fabric}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {FABRIC_OPTIONS.map((opt) => {
            const active = fabric === opt.label;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => setFabric(opt.label)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-[#163826] bg-[#163826] text-white"
                    : "border-[#E5DDD0] bg-[#FAF7F2] text-[#181C19] hover:border-[#A66E38]"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/15"
                  style={{ backgroundColor: opt.swatch }}
                />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & Subtotal */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FAF7F2] p-3.5">
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
            Jumlah Pesanan
          </span>
          <span className="text-xs text-[#5C665E]">
            {isWholesale ? "Memenuhi syarat diskon proyek!" : "Order ≥ 5 set dapat harga proyek"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Kurangi jumlah"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD0] bg-white text-[#163826] transition hover:border-[#163826]"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-10 text-center text-sm font-bold text-[#163826]">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Tambah jumlah"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DDD0] bg-white text-[#163826] transition hover:border-[#163826]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Sablon Logo Option */}
      <label className="mb-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[#E5DDD0] p-3.5 transition hover:border-[#A66E38]">
        <input
          type="checkbox"
          checked={customLogo}
          onChange={(e) => setCustomLogo(e.target.checked)}
          className="sr-only"
        />
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
            customLogo
              ? "border-[#163826] bg-[#163826] text-white"
              : "border-[#C7BEB0] bg-white"
          }`}
        >
          {customLogo && <Check className="h-3.5 w-3.5" />}
        </span>
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold text-[#163826]">
            <Sparkles className="h-3.5 w-3.5 text-[#A66E38]" />
            Tambah Sablon Logo Kafe / Brand
          </span>
          <span className="mt-0.5 block text-[11.5px] text-[#5C665E]">
            Cocok untuk kafe, restoran, dan resort agar merek terlihat jelas dari jauh.
          </span>
        </div>
      </label>

      {/* Subtotal Row */}
      <div className="mb-4 flex items-baseline justify-between border-t border-[#EFE9DE] pt-4">
        <span className="text-xs font-semibold text-[#5C665E]">Estimasi Subtotal ({qty} set)</span>
        <span className="text-xl font-extrabold text-[#163826]">{formatPrice(totalPrice)}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5">
        <a
          href={buildCustomWALink(waNumber, orderMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1FAF53] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#178A41]"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
          </svg>
          <span>Pesan Sekarang via WhatsApp</span>
        </a>

        <a
          href={buildCustomWALink(waNumber, consultMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#163826]/20 bg-[#FAF7F2] px-4 py-3 text-xs font-bold text-[#163826] transition-colors hover:border-[#163826] hover:bg-white"
        >
          <PhoneCall className="h-4 w-4 text-[#A66E38]" />
          <span>Tanya Custom Ukuran &amp; Ongkir Kargo</span>
        </a>
      </div>
    </div>
  );
}
