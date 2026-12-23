"use client";
import { useState, useEffect } from "react";
import { Minus, Plus, PhoneCall, Check, Sparkles } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { mergeOrderOptions } from "@/lib/settings";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import { buildCustomWALink } from "@/lib/whatsapp";

export default function ProductOrderBox({ product }: { product: Product }) {
  const { settings } = useSiteSettings();
  const useCustom = product.orderOptions?.useGlobalDefaults === false;
  const opts = mergeOrderOptions(
    settings.defaultOrderOptions,
    useCustom ? product.orderOptions : undefined
  );

  const colorList = opts.colors;
  const [qty, setQty] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colorList[0]?.label || "Natural");
  const [addonChecked, setAddonChecked] = useState(false);
  const [origin, setOrigin] = useState(settings.siteUrl ?? "https://payungjati.com");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    if (colorList.length > 0 && !colorList.some((c) => c.label === selectedColor)) {
      setSelectedColor(colorList[0].label);
    }
  }, [colorList, selectedColor]);

  const unitPrice = product.discountPrice ?? product.price;
  const effectiveQty = opts.showQuantity ? qty : 1;
  const totalPrice = unitPrice * effectiveQty;
  const isWholesale = opts.wholesaleMinQty > 0 && effectiveQty >= opts.wholesaleMinQty;
  const unit = opts.unitLabel || "set";

  const messageLines = [
    "Halo Admin PayungJati Jepara, saya ingin memesan / konsultasi produk berikut:",
    "",
    `Produk      : *${product.name}*`,
    `Harga Satuan: ${formatPrice(unitPrice)}`,
  ];

  if (opts.showQuantity) {
    messageLines.push(
      `Jumlah      : ${effectiveQty} ${unit}${isWholesale ? " (Mohon info harga grosir/proyek)" : ""}`,
      `Estimasi    : ${formatPrice(totalPrice)}`
    );
  }

  if (opts.showColors && colorList.length > 0) {
    messageLines.push(`${opts.colorLabel || "Pilihan Warna"}: ${selectedColor}`);
  }

  if (opts.showAddon) {
    messageLines.push(
      `${opts.addonTitle || "Opsi Tambahan"}: ${addonChecked ? "Ya" : "Tidak"}`
    );
  }

  messageLines.push(
    `Link Produk : ${origin}/products/${product.slug}`,
    "",
    "Mohon info ketersediaan stok dan estimasi ongkir ke kota saya. Terima kasih!"
  );

  const orderMessage = messageLines.join("\n");
  const consultMessage = `Halo Admin PayungJati, saya ingin konsultasi custom ukuran atau penawaran proyek untuk produk *${product.name}*.`;

  return (
    <div className="rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-xs sm:p-6">
      {/* 1. Pilihan Warna / Finishing */}
      {opts.showColors && colorList.length > 0 && (
        <div className="mb-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#5C665E]">
              {opts.colorLabel}
            </span>
            <span className="text-xs font-bold text-[#163826]">{selectedColor}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {colorList.map((opt) => {
              const active = selectedColor === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSelectedColor(opt.label)}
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
      )}

      {/* 2. Jumlah Pesanan & Info Harga Proyek */}
      {opts.showQuantity && (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#FAF7F2] p-3.5">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
              Jumlah Pesanan
            </span>
            {opts.wholesaleMinQty > 0 && (
              <span className="text-xs text-[#5C665E]">
                {isWholesale
                  ? "Memenuhi syarat harga khusus proyek!"
                  : opts.wholesaleNote || `Order ≥ ${opts.wholesaleMinQty} ${unit} dapat harga proyek`}
              </span>
            )}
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
      )}

      {/* 3. Opsi Tambahan (Misal: Sablon Logo / Custom) */}
      {opts.showAddon && (
        <label className="mb-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[#E5DDD0] p-3.5 transition hover:border-[#A66E38]">
          <input
            type="checkbox"
            checked={addonChecked}
            onChange={(e) => setAddonChecked(e.target.checked)}
            className="sr-only"
          />
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
              addonChecked
                ? "border-[#163826] bg-[#163826] text-white"
                : "border-[#C7BEB0] bg-white"
            }`}
          >
            {addonChecked && <Check className="h-3.5 w-3.5" />}
          </span>
          <div>
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#163826]">
              <Sparkles className="h-3.5 w-3.5 text-[#A66E38]" />
              {opts.addonTitle}
            </span>
            {opts.addonDescription && (
              <span className="mt-0.5 block text-[11.5px] text-[#5C665E]">
                {opts.addonDescription}
              </span>
            )}
          </div>
        </label>
      )}

      {/* Subtotal Row */}
      {opts.showQuantity && (
        <div className="mb-4 flex items-baseline justify-between border-t border-[#EFE9DE] pt-4">
          <span className="text-xs font-semibold text-[#5C665E]">
            Estimasi Subtotal ({effectiveQty} {unit})
          </span>
          <span className="text-xl font-extrabold text-[#163826]">{formatPrice(totalPrice)}</span>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col gap-2.5">
        <a
          href={buildCustomWALink(settings.waNumber, orderMessage)}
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
          href={buildCustomWALink(settings.waNumber, consultMessage)}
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
