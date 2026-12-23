"use client";
import { useState } from "react";
import { Plus, Trash2, Palette, Hash, Sparkles } from "lucide-react";
import { ProductOrderOptions } from "@/types";

interface Props {
  value: ProductOrderOptions;
  onChange: (next: ProductOrderOptions) => void;
}

export default function OrderOptionsEditor({ value, onChange }: Props) {
  const [newColorLabel, setNewColorLabel] = useState("");
  const [newColorSwatch, setNewColorSwatch] = useState("#1E5631");

  const patch = <K extends keyof ProductOrderOptions>(key: K, val: ProductOrderOptions[K]) => {
    onChange({ ...value, [key]: val });
  };

  const addColor = () => {
    const label = newColorLabel.trim();
    if (!label) return;
    patch("colors", [...(value.colors || []), { label, swatch: newColorSwatch }]);
    setNewColorLabel("");
  };

  const removeColor = (idx: number) => {
    patch(
      "colors",
      (value.colors || []).filter((_, i) => i !== idx)
    );
  };

  const updateColor = (idx: number, field: "label" | "swatch", val: string) => {
    patch(
      "colors",
      (value.colors || []).map((c, i) => (i === idx ? { ...c, [field]: val } : c))
    );
  };

  return (
    <div className="space-y-5">
      {/* A. Pilihan Warna / Finishing */}
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2]/70 p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#A66E38] shadow-2xs">
              <Palette className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#163826]">Pilihan Warna / Finishing</div>
              <div className="text-[11px] text-[#5C665E]">
                Tombol pilih warna kain payung, cat, atau finishing kayu
              </div>
            </div>
          </div>

          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={value.showColors}
              onChange={(e) => patch("showColors", e.target.checked)}
              className="peer sr-only"
            />
            <div className="h-6 w-11 rounded-full bg-[#CBD5E1] transition peer-checked:bg-[#163826] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          </label>
        </div>

        {value.showColors && (
          <div className="space-y-3 border-t border-dashed border-[#E5DDD0] pt-3">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Judul Pilihan Warna
              </label>
              <input
                className="input-field bg-white text-xs"
                value={value.colorLabel}
                onChange={(e) => patch("colorLabel", e.target.value)}
                placeholder="Contoh: Pilihan Warna Kain / Finishing"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-[#163826]">
                Daftar Warna Tersedia ({value.colors.length})
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {value.colors.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 rounded-xl border border-[#E5DDD0] bg-white px-2.5 py-1.5"
                  >
                    <input
                      type="color"
                      value={c.swatch}
                      onChange={(e) => updateColor(idx, "swatch", e.target.value)}
                      title="Pilih kode warna"
                      className="h-7 w-7 shrink-0 cursor-pointer rounded-md border border-[#E5DDD0] bg-transparent p-0.5"
                    />
                    <input
                      className="min-w-0 flex-1 bg-transparent text-xs font-semibold text-[#163826] outline-none"
                      value={c.label}
                      onChange={(e) => updateColor(idx, "label", e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => removeColor(idx)}
                      title="Hapus warna"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-red-500 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="color"
                  value={newColorSwatch}
                  onChange={(e) => setNewColorSwatch(e.target.value)}
                  className="h-9 w-10 shrink-0 cursor-pointer rounded-lg border border-[#E5DDD0] bg-white p-1"
                />
                <input
                  className="input-field bg-white text-xs"
                  placeholder="Tambah opsi warna baru (mis. Cokelat Jati / Atap Sirap)"
                  value={newColorLabel}
                  onChange={(e) => setNewColorLabel(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addColor();
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={addColor}
                  className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl bg-[#163826] px-3 text-xs font-bold text-white hover:bg-[#215238]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* B. Jumlah Pesanan & Harga Proyek */}
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2]/70 p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#A66E38] shadow-2xs">
              <Hash className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#163826]">
                Jumlah Pesanan &amp; Info Harga Proyek
              </div>
              <div className="text-[11px] text-[#5C665E]">
                Tombol + / - jumlah pesanan, subtotal, dan info diskon partai besar
              </div>
            </div>
          </div>

          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={value.showQuantity}
              onChange={(e) => patch("showQuantity", e.target.checked)}
              className="peer sr-only"
            />
            <div className="h-6 w-11 rounded-full bg-[#CBD5E1] transition peer-checked:bg-[#163826] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          </label>
        </div>

        {value.showQuantity && (
          <div className="grid grid-cols-1 gap-3 border-t border-dashed border-[#E5DDD0] pt-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Satuan (set / unit)
              </label>
              <input
                className="input-field bg-white text-xs"
                value={value.unitLabel}
                onChange={(e) => patch("unitLabel", e.target.value)}
                placeholder="set"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Min. Harga Proyek (0 = sembunyikan)
              </label>
              <input
                type="number"
                min={0}
                className="input-field bg-white text-xs"
                value={value.wholesaleMinQty}
                onChange={(e) => patch("wholesaleMinQty", Math.max(0, Number(e.target.value) || 0))}
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Keterangan Harga Proyek
              </label>
              <input
                className="input-field bg-white text-xs"
                value={value.wholesaleNote}
                onChange={(e) => patch("wholesaleNote", e.target.value)}
                placeholder="Order ≥ 5 set dapat harga proyek"
              />
            </div>
          </div>
        )}
      </div>

      {/* C. Opsi Tambahan (Misal Sablon Logo) */}
      <div className="rounded-xl border border-[#E5DDD0] bg-[#FAF7F2]/70 p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#A66E38] shadow-2xs">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-bold text-[#163826]">
                Opsi Tambahan (Sablon Logo / Custom)
              </div>
              <div className="text-[11px] text-[#5C665E]">
                Kotak centang tambahan di bawah jumlah pesanan (bisa dimatikan untuk Gazebo, dll.)
              </div>
            </div>
          </div>

          <label className="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              checked={value.showAddon}
              onChange={(e) => patch("showAddon", e.target.checked)}
              className="peer sr-only"
            />
            <div className="h-6 w-11 rounded-full bg-[#CBD5E1] transition peer-checked:bg-[#163826] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
          </label>
        </div>

        {value.showAddon && (
          <div className="space-y-2.5 border-t border-dashed border-[#E5DDD0] pt-3">
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Judul Opsi Tambahan
              </label>
              <input
                className="input-field bg-white text-xs"
                value={value.addonTitle}
                onChange={(e) => patch("addonTitle", e.target.value)}
                placeholder="Contoh: Tambah Sablon Logo Kafe / Brand"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold text-[#163826]">
                Deskripsi Singkat
              </label>
              <input
                className="input-field bg-white text-xs"
                value={value.addonDescription}
                onChange={(e) => patch("addonDescription", e.target.value)}
                placeholder="Contoh: Cocok untuk kafe, restoran, dan resort..."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
