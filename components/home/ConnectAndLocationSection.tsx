"use client";
import { useEffect, useState } from "react";
import {
  MapPin,
  Navigation,
  ExternalLink,
  Clock,
  ShieldCheck,
  Sparkles,
  PhoneCall,
} from "lucide-react";
import {
  siteSettings,
  getStoredSettings,
  defaultMarketplaces,
  defaultSocials,
} from "@/lib/settings";
import { SiteSettings } from "@/types";
import { buildCustomWALink } from "@/lib/whatsapp";
import {
  MarketplaceIcon,
  SocialIcon,
  SOCIAL_INFO,
} from "@/components/common/MarketplaceIcons";

export default function ConnectAndLocationSection() {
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
  const activeSocials = (settings.socials || defaultSocials).filter(
    (s) => s.isActive && s.url
  );

  const mapsUrl = settings.mapsUrl || "https://maps.app.goo.gl/PnYopdQhNznJbDs79";
  const mapsEmbedUrl =
    settings.mapsEmbedUrl ||
    "https://maps.google.com/maps?q=-6.5223506,110.7147133&hl=id&z=16&output=embed";
  const placeName =
    settings.mapsPlaceName || "Meja Kursi Jati Furni (Workshop PayungJati Jepara)";

  const visitWaHref = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya berencana berkunjung ke workshop di Srobyong, Mlonggo, Jepara untuk melihat langsung produk meja payung."
  );

  return (
    <section
      id="lokasi-dan-kanal-resmi"
      className="border-t border-[#E5DDD0] bg-[#F4EFE6]/80 py-16 lg:py-24"
    >
      <div className="section-container">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#163826]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
              <MapPin className="h-3.5 w-3.5 text-[#A66E38]" />
              <span>Lokasi Workshop &amp; Kanal Resmi</span>
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
              Kunjungi Workshop Jepara &amp; Temukan Toko Resmi Kami
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C665E] sm:text-base">
              Cek langsung kualitas kayu jati di workshop kami, ikuti dokumentasi pengerjaan harian
              di media sosial, atau bertransaksi nyaman melalui Official Marketplace kami.
            </p>
          </div>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#163826]/20 bg-white px-5 py-2.5 text-xs font-bold text-[#163826] shadow-2xs transition-all hover:border-[#163826] hover:bg-[#163826] hover:text-white md:self-auto"
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Buka Rute Google Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Balanced 2-Column Hub Grid */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* LEFT (7 cols): Workshop Location & Interactive Google Maps Card */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-xs lg:col-span-7">
            {/* Map Embed */}
            <div className="relative h-64 w-full bg-[#EFE9DE] sm:h-72 lg:h-80">
              <iframe
                title="Lokasi Workshop PayungJati Jepara — Meja Kursi Jati Furni"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-full border border-[#E5DDD0] bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#163826] shadow-sm backdrop-blur-xs">
                <span className="h-2 w-2 rounded-full bg-[#1FAF53]" />
                <span>Workshop &amp; Showroom Resmi Jepara</span>
              </div>
            </div>

            {/* Address & Direct Maps CTA */}
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#163826]">{placeName}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5C665E]">
                      {settings.address}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#F0EAE0] pt-4 text-xs font-medium text-[#5C665E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#A66E38]" />
                    Senin – Sabtu, 08.00 – 17.00 WIB
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#163826]" />
                    Bisa Survey Produksi &amp; Pilih Bahan Langsung
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#163826] px-5 py-3 text-xs font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#215238] sm:flex-none"
                >
                  <Navigation className="h-4 w-4 text-[#E6B980]" />
                  <span>Buka di Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                </a>

                <a
                  href={visitWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#163826]/20 bg-[#FAF7F2] px-5 py-3 text-xs font-bold text-[#163826] transition-colors hover:border-[#163826] hover:bg-white sm:flex-none"
                >
                  <PhoneCall className="h-4 w-4 text-[#1FAF53]" />
                  <span>Janji Kunjungan (WA)</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT (5 cols): Stacked Official Marketplace + Social Media & Maps Hub */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Card 1: Official Marketplaces */}
            <div className="flex-1 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-bold text-[#163826]">
                    Official Marketplace
                  </h3>
                  <p className="text-xs text-[#5C665E]">
                    Belanja aman lewat toko resmi terverifikasi
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {activeMarketplaces.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[#A66E38] hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-2xs">
                        <MarketplaceIcon platform={item.id} size={22} />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#163826] group-hover:text-[#A66E38]">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-medium text-[#5C665E]">
                          PayungJati Official Store
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#163826] shadow-2xs transition-colors group-hover:bg-[#163826] group-hover:text-white">
                      <span>Kunjungi</span>
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Card 2: Social Media + Google Maps Quick Link */}
            <div className="flex-1 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#163826]/10 text-[#163826]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-base font-bold text-[#163826]">
                    Sosial Media &amp; Link Lokasi
                  </h3>
                  <p className="text-xs text-[#5C665E]">
                    Update produksi workshop, testimoni proyek &amp; peta lokasi
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {activeSocials.map((item) => {
                  const meta = SOCIAL_INFO[item.id];
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] px-3.5 py-3 transition-all hover:-translate-y-0.5 hover:border-[#A66E38] hover:bg-white hover:shadow-xs"
                    >
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white shadow-2xs"
                        style={{ color: meta.brandColor }}
                      >
                        <SocialIcon platform={item.id} size={18} />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#163826]">
                          {item.name}
                        </div>
                        <div className="truncate text-[10.5px] text-[#5C665E]">Ikuti Akun</div>
                      </div>
                    </a>
                  );
                })}

                {/* Dedicated Google Maps Location Link Tile inside Social & Location Hub */}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group col-span-2 flex items-center justify-between rounded-2xl border border-[#163826]/20 bg-[#163826]/5 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[#163826] hover:bg-[#163826] hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#163826] text-[#E6B980] transition-colors group-hover:bg-white group-hover:text-[#163826]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs font-bold text-[#163826] group-hover:text-white">
                        Google Maps — Lokasi Workshop Jepara
                      </div>
                      <div className="text-[11px] text-[#5C665E] group-hover:text-white/80">
                        Srobyong, Mlonggo, Jepara (Klik untuk arah peta)
                      </div>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#163826] group-hover:text-[#E6B980]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
