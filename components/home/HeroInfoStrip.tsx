"use client";
import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Umbrella,
  Award,
  Truck,
  MapPin,
  Clock,
  ExternalLink,
  Store,
} from "lucide-react";
import {
  siteSettings,
  getStoredSettings,
  defaultMarketplaces,
} from "@/lib/settings";
import { SiteSettings } from "@/types";
import { buildCustomWALink } from "@/lib/whatsapp";
import { MarketplaceIcon } from "@/components/common/MarketplaceIcons";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "100% Kayu Jati Solid TPK",
    sub: "Kering oven & tahan cuaca",
  },
  {
    icon: Umbrella,
    title: "Kain Anti-Air & Anti-UV",
    sub: "Parasut, drill & sunproof",
  },
  {
    icon: Award,
    title: "Harga Langsung Pengrajin",
    sub: "Produksi workshop Jepara",
  },
  {
    icon: Truck,
    title: "Kargo Mebel Se-Indonesia",
    sub: "Pengiriman aman & terjaga",
  },
];

const WA_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
  </svg>
);

export default function HeroInfoStrip() {
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);

  useEffect(() => {
    setSettings(getStoredSettings());
    const onUpdate = () => setSettings(getStoredSettings());
    window.addEventListener("payungjati_settings_updated", onUpdate);
    window.addEventListener("storage", onUpdate);
    return () => {
      window.removeEventListener("payungjati_settings_updated", onUpdate);
      window.removeEventListener("storage", onUpdate);
    };
  }, []);

  const activeMarketplaces = (settings.marketplaces || defaultMarketplaces).filter(
    (m) => m.isActive && m.url
  );
  const waHref = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin konsultasi pemesanan meja payung / furniture outdoor."
  );
  const mapsUrl = settings.mapsUrl || "https://maps.app.goo.gl/PnYopdQhNznJbDs79";

  return (
    <section
      aria-label="Keunggulan, Kontak & Official Marketplace PayungJati"
      className="border-b border-[#E5DDD0] bg-white"
    >
      {/* Tier 1: 4 Core Outdoor Guarantees */}
      <div className="border-b border-[#EFE9DE]">
        <div className="section-container py-5 lg:py-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#EFE9DE]">
            {TRUST_ITEMS.map(({ icon: Icon, title, sub }) => (
              <div
                key={title}
                className="flex items-center gap-3 lg:justify-center lg:px-5 first:lg:justify-start first:lg:pl-0 last:lg:justify-end last:lg:pr-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-[#A66E38]">
                  <Icon className="h-[19px] w-[19px]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug text-[#163826] sm:text-[13px]">
                    {title}
                  </div>
                  <div className="hidden text-[11px] text-[#5C665E] sm:block">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tier 2: Direct Contact Info + Workshop Location + Official Marketplaces */}
      <div className="bg-[#FAF7F2]/85">
        <div className="section-container py-5 lg:py-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-8">
            {/* Left: Contact & Workshop Quick Details */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
              {/* WhatsApp Hotline */}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-2xl border border-[#1FAF53]/30 bg-white px-4 py-2.5 shadow-2xs transition-all hover:border-[#1FAF53] hover:bg-[#1FAF53] hover:text-white"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1FAF53]/12 text-[#146C35] transition-colors group-hover:bg-white/20 group-hover:text-white">
                  {WA_ICON}
                </span>
                <div className="leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#5C665E] group-hover:text-white/85">
                    Order &amp; Konsultasi WA
                  </span>
                  <span className="mt-0.5 block text-sm font-extrabold text-[#163826] group-hover:text-white">
                    {settings.phone}
                  </span>
                </div>
              </a>

              {/* Workshop Location + Google Maps */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-xs text-[#404A42] transition-colors hover:text-[#163826]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#A66E38] transition-colors group-hover:border-[#A66E38]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="leading-snug">
                  <span className="inline-flex items-center gap-1 font-bold text-[#163826] group-hover:text-[#A66E38]">
                    <span>Workshop Srobyong, Mlonggo, Jepara</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-[#5C665E]">
                    <Clock className="h-3 w-3" />
                    <span>Senin – Sabtu, 08.00 – 17.00 WIB</span>
                  </span>
                </div>
              </a>
            </div>

            {/* Divider on Desktop */}
            <div className="hidden h-9 w-px bg-[#E5DDD0] xl:block" />

            {/* Right: Official Marketplaces */}
            {activeMarketplaces.length > 0 && (
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C665E]">
                  <Store className="h-3.5 w-3.5 text-[#A66E38]" />
                  <span>Official Store:</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeMarketplaces.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Kunjungi Official Store PayungJati di ${item.name}`}
                      className="inline-flex items-center gap-2 rounded-full border border-[#E5DDD0] bg-white px-3.5 py-2 text-xs font-bold text-[#163826] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#A66E38] hover:shadow-xs"
                    >
                      <MarketplaceIcon platform={item.id} size={17} />
                      <span>{item.name}</span>
                      <ExternalLink className="h-3 w-3 text-[#8C968E]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
