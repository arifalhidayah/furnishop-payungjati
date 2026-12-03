import { SiteSettings, MarketplaceAccount, SocialAccount } from "@/types";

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
  address: "Sentral Industri Mebel & Payung Jati, RT 02/RW 03, Kec. Tahunan, Jepara, Jawa Tengah",
  email: "order@payungjati.com",
  phone: "+62 813-2562-7074",
  logoUrl: "/logo.png",
  instagram: "payungjatijepara",
  facebook: "payungjatijepara",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://payungjati.com",
  marketplaces: defaultMarketplaces,
  socials: defaultSocials,
};

const SETTINGS_STORAGE_KEY = "payungjati_site_settings_v2";

export function getStoredSettings(): SiteSettings {
  if (typeof window === "undefined") return siteSettings;
  try {
    const raw =
      localStorage.getItem(SETTINGS_STORAGE_KEY) ||
      localStorage.getItem("payungjati_site_settings_v1");
    if (!raw) return siteSettings;
    const parsed = JSON.parse(raw);
    const waNumber =
      parsed.waNumber === "6281234567890" || !parsed.waNumber
        ? siteSettings.waNumber
        : parsed.waNumber;
    const phone =
      parsed.phone === "+62 812-3456-7890" || !parsed.phone
        ? siteSettings.phone
        : parsed.phone;
    return {
      ...siteSettings,
      ...parsed,
      waNumber,
      phone,
      marketplaces:
        parsed.marketplaces && Array.isArray(parsed.marketplaces) && parsed.marketplaces.length > 0
          ? parsed.marketplaces
          : defaultMarketplaces,
      socials:
        parsed.socials && Array.isArray(parsed.socials) && parsed.socials.length > 0
          ? parsed.socials
          : defaultSocials,
    };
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
    console.error("Failed to save settings to localStorage:", e);
  }
}
