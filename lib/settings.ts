import { SiteSettings, MarketplaceAccount, SocialAccount, ProductOrderOptions } from "@/types";

export const defaultOrderOptions: ProductOrderOptions = {
  showColors: true,
  colorLabel: "Pilihan Warna Kain / Finishing",
  colors: [
    { label: "Hijau Daun", swatch: "#1E5631" },
    { label: "Putih Kanvas", swatch: "#F5F2EB" },
    { label: "Merah Maroon", swatch: "#8B1E24" },
    { label: "Cream Natural", swatch: "#DFC9A6" },
    { label: "Biru Navy", swatch: "#1E3A5F" },
    { label: "Custom Warna", swatch: "#A66E38" },
  ],
  showQuantity: true,
  unitLabel: "set",
  wholesaleMinQty: 5,
  wholesaleNote: "Order ≥ 5 set dapat harga proyek",
  showAddon: true,
  addonTitle: "Tambah Sablon Logo Kafe / Brand",
  addonDescription:
    "Cocok untuk kafe, restoran, dan resort agar merek terlihat jelas dari jauh.",
};

export const defaultMarketplaces: MarketplaceAccount[] = [
  { id: "shopee", name: "Shopee", url: "https://shopee.co.id/payungjati.official", isActive: true },
  { id: "tokopedia", name: "Tokopedia", url: "https://tokopedia.com/payungjati", isActive: true },
  { id: "tiktok", name: "TikTok Shop", url: "https://shop.tiktok.com/@payungjatijepara", isActive: true },
  { id: "lazada", name: "Lazada", url: "https://lazada.co.id/shop/payungjati", isActive: false },
  { id: "blibli", name: "Blibli", url: "https://blibli.com/merchant/payungjati", isActive: false },
];

export const defaultSocials: SocialAccount[] = [
  { id: "instagram", name: "Instagram", url: "https://instagram.com/payungjatijepara", isActive: true },
  { id: "facebook", name: "Facebook", url: "https://facebook.com/payungjatijepara", isActive: true },
  { id: "youtube", name: "YouTube", url: "https://youtube.com/@payungjati", isActive: true },
  { id: "tiktok", name: "TikTok", url: "https://tiktok.com/@payungjatijepara", isActive: true },
  { id: "pinterest", name: "Pinterest", url: "https://pinterest.com/payungjati", isActive: false },
];

export const siteSettings: SiteSettings = {
  siteName: "PayungJati Jepara",
  tagline: "Produsen Meja Payung Kafe, Taman & Furniture Outdoor Jati Solid",
  waNumber: "6281325627074",
  waTemplate:
    "Halo Admin PayungJati Jepara, saya tertarik dengan produk ini:\n\nProduk : *{name}*\nHarga  : {price}\nLink   : {url}\n\nMohon info ketersediaan stok, pilihan warna kain, dan estimasi ongkir ke kota saya. Terima kasih!",
  address:
    "Jl. Jepara–Bangsri Km. 9, RT 05/RW 01, Srobyong, Kec. Mlonggo, Kab. Jepara, Jawa Tengah 59452",
  email: "order@payungjati.com",
  phone: "+62 813-2562-7074",
  logoUrl: "/logo-payungjati.png",
  heroBannerUrl: "/images/hero-alfresco.jpg",
  heroBannerAlt: "Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara",
  instagram: "payungjatijepara",
  facebook: "payungjatijepara",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://payungjati.com",
  mapsPlaceName: "Meja Kursi Jati Furni (Workshop PayungJati Jepara)",
  mapsUrl: "https://maps.app.goo.gl/PnYopdQhNznJbDs79",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-6.5223506,110.7147133&hl=id&z=16&output=embed",
  marketplaces: defaultMarketplaces,
  socials: defaultSocials,
  defaultOrderOptions,
};

export function mergeOrderOptions(
  base?: Partial<ProductOrderOptions> | null,
  override?: Partial<ProductOrderOptions> | null
): ProductOrderOptions {
  const b = { ...defaultOrderOptions, ...(base || {}) };
  const o = override || {};
  return {
    showColors: o.showColors !== undefined ? Boolean(o.showColors) : Boolean(b.showColors),
    colorLabel: o.colorLabel ?? b.colorLabel,
    colors:
      o.colors && Array.isArray(o.colors) && o.colors.length > 0
        ? o.colors
        : b.colors && Array.isArray(b.colors) && b.colors.length > 0
          ? b.colors
          : defaultOrderOptions.colors,
    showQuantity: o.showQuantity !== undefined ? Boolean(o.showQuantity) : Boolean(b.showQuantity),
    unitLabel: o.unitLabel ?? b.unitLabel,
    wholesaleMinQty:
      o.wholesaleMinQty !== undefined
        ? Math.max(0, Number(o.wholesaleMinQty) || 0)
        : Math.max(0, Number(b.wholesaleMinQty) || 0),
    wholesaleNote: o.wholesaleNote ?? b.wholesaleNote,
    showAddon: o.showAddon !== undefined ? Boolean(o.showAddon) : Boolean(b.showAddon),
    addonTitle: o.addonTitle ?? b.addonTitle,
    addonDescription: o.addonDescription ?? b.addonDescription,
  };
}

export function mergeSiteSettings(partial?: Partial<SiteSettings> | null): SiteSettings {
  if (!partial) return { ...siteSettings, defaultOrderOptions };
  const waNumber =
    partial.waNumber === "6281234567890" || !partial.waNumber
      ? siteSettings.waNumber
      : partial.waNumber;
  const phone =
    partial.phone === "+62 812-3456-7890" || !partial.phone
      ? siteSettings.phone
      : partial.phone;
  return {
    ...siteSettings,
    ...partial,
    waNumber,
    phone,
    logoUrl: partial.logoUrl || siteSettings.logoUrl,
    heroBannerUrl: partial.heroBannerUrl || siteSettings.heroBannerUrl,
    heroBannerAlt: partial.heroBannerAlt || siteSettings.heroBannerAlt,
    mapsUrl: partial.mapsUrl || siteSettings.mapsUrl,
    mapsEmbedUrl: partial.mapsEmbedUrl || siteSettings.mapsEmbedUrl,
    mapsPlaceName: partial.mapsPlaceName || siteSettings.mapsPlaceName,
    marketplaces:
      partial.marketplaces && Array.isArray(partial.marketplaces) && partial.marketplaces.length > 0
        ? partial.marketplaces
        : defaultMarketplaces,
    socials:
      partial.socials && Array.isArray(partial.socials) && partial.socials.length > 0
        ? partial.socials
        : defaultSocials,
    defaultOrderOptions: mergeOrderOptions(defaultOrderOptions, partial.defaultOrderOptions),
  };
}

const SETTINGS_STORAGE_KEY = "payungjati_site_settings_v4";

export function getStoredSettings(): SiteSettings {
  if (typeof window === "undefined") return siteSettings;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return siteSettings;
    return mergeSiteSettings(JSON.parse(raw));
  } catch {
    return siteSettings;
  }
}

export function saveStoredSettings(newSettings: SiteSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(newSettings));
    window.dispatchEvent(new Event("payungjati_settings_updated"));
  } catch (e) {
    console.error("Failed to save settings:", e);
  }
}
