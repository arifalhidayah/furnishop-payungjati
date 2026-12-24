"use client";
import { useState, useEffect } from "react";
import {
  Save,
  MessageCircle,
  Store,
  ShoppingBag,
  ExternalLink,
  Globe,
  Sparkles,
  MapPin,
  Loader2,
  SlidersHorizontal,
} from "lucide-react";
import {
  siteSettings,
  defaultMarketplaces,
  defaultSocials,
  defaultOrderOptions,
  mergeSiteSettings,
} from "@/lib/settings";
import {
  SiteSettings,
  MarketplaceAccount,
  MarketplacePlatform,
  SocialAccount,
  SocialPlatform,
  ProductOrderOptions,
} from "@/types";
import {
  MarketplaceIcon,
  MARKETPLACE_INFO,
  SocialIcon,
  SOCIAL_INFO,
} from "@/components/common/MarketplaceIcons";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";
import OrderOptionsEditor from "@/components/admin/OrderOptionsEditor";
import toast from "react-hot-toast";

export default function AdminSettings() {
  const { setSettings: setGlobalSettings } = useSiteSettings();
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);
  const [activeTab, setActiveTab] = useState<"marketplace" | "social">("marketplace");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/admin/settings", { cache: "no-store" });
        if (res.ok) {
          const data = (await res.json()) as Partial<SiteSettings>;
          setSettings(mergeSiteSettings(data));
        }
      } catch {
        toast.error("Gagal memuat pengaturan toko.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const update = (key: keyof SiteSettings, value: string) =>
    setSettings((prev) => ({ ...prev, [key]: value }));

  const updateDefaultOrderOptions = (next: ProductOrderOptions) =>
    setSettings((prev) => ({ ...prev, defaultOrderOptions: next }));

  const updateMarketplace = (
    id: MarketplacePlatform,
    field: "isActive" | "url",
    val: boolean | string
  ) => {
    setSettings((prev) => {
      const currentList: MarketplaceAccount[] =
        prev.marketplaces && prev.marketplaces.length > 0
          ? [...prev.marketplaces]
          : [...defaultMarketplaces];
      const idx = currentList.findIndex((m) => m.id === id);
      if (idx !== -1) {
        currentList[idx] = { ...currentList[idx], [field]: val };
      } else {
        const info = MARKETPLACE_INFO[id];
        currentList.push({
          id,
          name: info?.name || id,
          url: field === "url" ? String(val) : "",
          isActive: field === "isActive" ? Boolean(val) : false,
        });
      }
      return { ...prev, marketplaces: currentList };
    });
  };

  const updateSocial = (
    id: SocialPlatform,
    field: "isActive" | "url",
    val: boolean | string
  ) => {
    setSettings((prev) => {
      const currentList: SocialAccount[] =
        prev.socials && prev.socials.length > 0 ? [...prev.socials] : [...defaultSocials];
      const idx = currentList.findIndex((s) => s.id === id);
      if (idx !== -1) {
        currentList[idx] = { ...currentList[idx], [field]: val };
      } else {
        const info = SOCIAL_INFO[id];
        currentList.push({
          id,
          name: info?.name || id,
          url: field === "url" ? String(val) : "",
          isActive: field === "isActive" ? Boolean(val) : false,
        });
      }
      return { ...prev, socials: currentList };
    });
  };

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = (await res.json()) as SiteSettings & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan pengaturan.");
      }
      const merged = mergeSiteSettings(data);
      setSettings(merged);
      setGlobalSettings(merged);
      window.dispatchEvent(new Event("payungjati_settings_updated"));
      toast.success("Semua pengaturan berhasil disimpan dan langsung aktif di website!");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal menyimpan pengaturan.");
    } finally {
      setSaving(false);
    }
  };

  const marketplacePlatforms: MarketplacePlatform[] = [
    "shopee",
    "tokopedia",
    "tiktok",
    "lazada",
    "blibli",
  ];
  const socialPlatforms: SocialPlatform[] = [
    "instagram",
    "facebook",
    "youtube",
    "tiktok",
    "pinterest",
  ];

  const currentMarketplaces = settings.marketplaces || defaultMarketplaces;
  const currentSocials = settings.socials || defaultSocials;
  const activeMarketplaceCount = currentMarketplaces.filter((m) => m.isActive && m.url).length;
  const activeSocialCount = currentSocials.filter((s) => s.isActive && s.url).length;

  if (loading) {
    return (
      <div className="admin-page-container mx-auto max-w-4xl py-20 text-center text-sm text-[#5C665E]">
        <Loader2 className="mx-auto mb-2 h-6 w-6 animate-spin text-[#A66E38]" />
        Memuat pengaturan toko...
      </div>
    );
  }

  return (
    <div className="admin-page-container mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">Pengaturan Website</h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Atur link marketplace, media sosial, nomor WhatsApp, opsi pemesanan produk, serta alamat
            workshop. Perubahan langsung tampil di semua perangkat pengunjung.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="btn-primary shrink-0 self-start px-6 py-2.5 text-xs disabled:opacity-60 sm:self-auto"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? "Menyimpan..." : "Simpan Pengaturan"}</span>
        </button>
      </div>

      {/* 1. Multi-Channel Hub Card */}
      <section className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
              <ShoppingBag className="h-4 w-4" />
            </span>
            <div>
              <h2 className="font-sans text-base font-bold text-[#163826]">
                Kanal Marketplace &amp; Media Sosial
              </h2>
              <p className="text-xs text-[#5C665E]">
                Otomatis tampil di bawah Banner Beranda, halaman Produk, Kontak, dan Footer.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F4EFE6] p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("marketplace")}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
              activeTab === "marketplace"
                ? "bg-white text-[#163826] shadow-2xs"
                : "text-[#5C665E] hover:text-[#163826]"
            }`}
          >
            <ShoppingBag className="h-4 w-4 text-[#A66E38]" />
            <span>Official Marketplace ({activeMarketplaceCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("social")}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold transition ${
              activeTab === "social"
                ? "bg-white text-[#163826] shadow-2xs"
                : "text-[#5C665E] hover:text-[#163826]"
            }`}
          >
            <Sparkles className="h-4 w-4 text-[#A66E38]" />
            <span>Media Sosial ({activeSocialCount})</span>
          </button>
        </div>

        {activeTab === "marketplace" ? (
          <div className="space-y-3">
            {marketplacePlatforms.map((platformId) => {
              const info = MARKETPLACE_INFO[platformId];
              const item = currentMarketplaces.find((m) => m.id === platformId) || {
                id: platformId,
                name: info.name,
                url: "",
                isActive: false,
              };
              return (
                <div
                  key={platformId}
                  className={`rounded-xl border p-4 transition ${
                    item.isActive ? "border-[#E5DDD0] bg-white" : "border-[#F0EAE0] bg-[#FAF7F2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white">
                        <MarketplaceIcon platform={platformId} size={22} />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#163826]">{info.name}</div>
                        <div
                          className={`text-xs font-medium ${
                            item.isActive ? "text-[#146C35]" : "text-[#8C968E]"
                          }`}
                        >
                          {item.isActive ? "● Aktif di website" : "○ Disembunyikan"}
                        </div>
                      </div>
                    </div>

                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        checked={item.isActive}
                        onChange={(e) =>
                          updateMarketplace(platformId, "isActive", e.target.checked)
                        }
                        className="peer sr-only"
                      />
                      <div className="h-6 w-11 rounded-full bg-[#CBD5E1] transition peer-checked:bg-[#163826] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
                    </label>
                  </div>

                  {item.isActive && (
                    <div className="mt-3 flex gap-2 border-t border-dashed border-[#E5DDD0] pt-3">
                      <input
                        className="input-field text-xs"
                        value={item.url}
                        onChange={(e) => updateMarketplace(platformId, "url", e.target.value)}
                        placeholder={info.placeholder}
                      />
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-3.5 text-xs font-bold text-[#163826] hover:border-[#163826]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Tes</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {socialPlatforms.map((platformId) => {
              const info = SOCIAL_INFO[platformId];
              const item = currentSocials.find((s) => s.id === platformId) || {
                id: platformId,
                name: info.name,
                url: "",
                isActive: false,
              };
              return (
                <div
                  key={platformId}
                  className={`rounded-xl border p-4 transition ${
                    item.isActive ? "border-[#E5DDD0] bg-white" : "border-[#F0EAE0] bg-[#FAF7F2]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white"
                        style={{ color: info.brandColor }}
                      >
                        <SocialIcon platform={platformId} size={20} />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#163826]">{info.name}</div>
                        <div
                          className={`text-xs font-medium ${
                            item.isActive ? "text-[#146C35]" : "text-[#8C968E]"
                          }`}
                        >
                          {item.isActive ? "● Aktif di website" : "○ Disembunyikan"}
                        </div>
                      </div>
                    </div>

                    <label className="relative inline-flex cursor-pointer items-center">
                      <input
                        type="checkbox"
                        checked={item.isActive}
                        onChange={(e) => updateSocial(platformId, "isActive", e.target.checked)}
                        className="peer sr-only"
                      />
                      <div className="h-6 w-11 rounded-full bg-[#CBD5E1] transition peer-checked:bg-[#163826] after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
                    </label>
                  </div>

                  {item.isActive && (
                    <div className="mt-3 flex gap-2 border-t border-dashed border-[#E5DDD0] pt-3">
                      <input
                        className="input-field text-xs"
                        value={item.url}
                        onChange={(e) => updateSocial(platformId, "url", e.target.value)}
                        placeholder={info.placeholder}
                      />
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-3.5 text-xs font-bold text-[#163826] hover:border-[#163826]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Tes</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 2. Default Opsi Kotak Pemesanan Produk */}
      <section className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
            <SlidersHorizontal className="h-4 w-4" />
          </span>
          <div>
            <h2 className="font-sans text-base font-bold text-[#163826]">
              Opsi Kotak Pemesanan Produk (Default Toko)
            </h2>
            <p className="text-xs text-[#5C665E]">
              Mengatur pilihan warna kain/finishing, jumlah pesanan, info harga proyek, dan opsi
              sablon logo di halaman detail produk. Bisa juga diatur berbeda pada masing-masing
              produk saat Edit Produk.
            </p>
          </div>
        </div>

        <OrderOptionsEditor
          value={settings.defaultOrderOptions || defaultOrderOptions}
          onChange={updateDefaultOrderOptions}
        />
      </section>

      {/* 3. WhatsApp Config */}
      <section className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1FAF53]/12 text-[#146C35]">
            <MessageCircle className="h-4 w-4" />
          </span>
          <h2 className="font-sans text-base font-bold text-[#163826]">Pengaturan WhatsApp</h2>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#163826]">
            Nomor WhatsApp Admin (format 628xxx tanpa +)
          </label>
          <input
            className="input-field"
            value={settings.waNumber}
            onChange={(e) => update("waNumber", e.target.value)}
            placeholder="6281325627074"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#163826]">
            Template Pesan Order WhatsApp
          </label>
          <textarea
            rows={5}
            className="input-field resize-y font-mono text-xs"
            value={settings.waTemplate}
            onChange={(e) => update("waTemplate", e.target.value)}
          />
          <p className="mt-1 text-[11.5px] text-[#5C665E]">
            Variabel otomatis: <code>{"{name}"}</code>, <code>{"{price}"}</code>,{" "}
            <code>{"{url}"}</code>
          </p>
        </div>

        <div className="rounded-xl bg-[#FAF7F2] p-4">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
            Preview Pesan
          </p>
          <pre className="whitespace-pre-wrap font-mono text-xs text-[#181C19]">
            {settings.waTemplate
              .replace("{name}", "Set Meja Magic Payung Kafe 2")
              .replace("{price}", "Rp 1.282.500")
              .replace(
                "{url}",
                `${settings.siteUrl || "https://payungjati.com"}/products/set-meja-magic-payung-kafe-2`
              )}
          </pre>
        </div>
      </section>

      {/* 4. Store & Google Maps Info */}
      <section className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
            <Store className="h-4 w-4" />
          </span>
          <h2 className="font-sans text-base font-bold text-[#163826]">
            Informasi Workshop &amp; Lokasi Google Maps
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">Nama Toko</label>
            <input
              className="input-field"
              value={settings.siteName}
              onChange={(e) => update("siteName", e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">Tagline</label>
            <input
              className="input-field"
              value={settings.tagline}
              onChange={(e) => update("tagline", e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">Email</label>
            <input
              className="input-field"
              value={settings.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">
              Telepon Tampilan
            </label>
            <input
              className="input-field"
              value={settings.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-[#163826]">
            Alamat Lengkap Workshop Jepara
          </label>
          <textarea
            rows={2}
            className="input-field resize-y"
            value={settings.address}
            onChange={(e) => update("address", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">
              Nama Lokasi di Google Maps
            </label>
            <input
              className="input-field"
              value={settings.mapsPlaceName || ""}
              onChange={(e) => update("mapsPlaceName", e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#163826]">
              Link Google Maps Resmi
            </label>
            <div className="flex gap-2">
              <input
                className="input-field"
                value={settings.mapsUrl || ""}
                onChange={(e) => update("mapsUrl", e.target.value)}
                placeholder="https://maps.app.goo.gl/..."
              />
              {settings.mapsUrl && (
                <a
                  href={settings.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-3 text-xs font-bold text-[#163826] hover:border-[#163826]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#A66E38]" />
                  <span>Cek</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#163826]">
            <Globe className="h-3.5 w-3.5 text-[#A66E38]" />
            <span>Domain Website</span>
          </label>
          <input
            className="input-field"
            value={settings.siteUrl || "https://payungjati.com"}
            onChange={(e) => update("siteUrl", e.target.value)}
            placeholder="https://payungjati.com"
          />
        </div>
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="btn-primary px-8 py-3.5 text-sm disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{saving ? "Menyimpan..." : "Simpan Semua Pengaturan"}</span>
        </button>
      </div>
    </div>
  );
}
