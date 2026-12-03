"use client";
import { useEffect, useState } from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { MarketplaceAccount } from "@/types";
import { getStoredSettings, defaultMarketplaces } from "@/lib/settings";
import { MarketplaceIcon, MARKETPLACE_INFO } from "./MarketplaceIcons";

interface MarketplaceBadgesProps {
  variant?: "product" | "footer" | "contact";
  className?: string;
}

export default function MarketplaceBadges({
  variant = "product",
  className = "",
}: MarketplaceBadgesProps) {
  const [marketplaces, setMarketplaces] = useState<MarketplaceAccount[]>(
    defaultMarketplaces.filter((m) => m.isActive && m.url)
  );

  useEffect(() => {
    const updateMarketplaces = () => {
      const settings = getStoredSettings();
      setMarketplaces(
        (settings.marketplaces || defaultMarketplaces).filter((m) => m.isActive && m.url)
      );
    };
    updateMarketplaces();
    window.addEventListener("payungjati_settings_updated", updateMarketplaces);
    window.addEventListener("storage", updateMarketplaces);
    return () => {
      window.removeEventListener("payungjati_settings_updated", updateMarketplaces);
      window.removeEventListener("storage", updateMarketplaces);
    };
  }, []);

  if (marketplaces.length === 0) return null;

  if (variant === "footer") {
    return (
      <div className={className}>
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#E6B980]">
          Official Marketplace
        </p>
        <div className="flex flex-wrap gap-2">
          {marketplaces.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Toko resmi PayungJati Jepara di ${item.name}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#E6B980] hover:bg-white/20"
            >
              <MarketplaceIcon platform={item.id} size={15} />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "product") {
    return (
      <div className={`mt-6 ${className}`}>
        <div className="mb-3 flex items-center gap-2.5">
          <div className="h-px flex-1 bg-[#E5DDD0]" />
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C665E]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#A66E38]" />
            Atau Beli via Official Store
          </span>
          <div className="h-px flex-1 bg-[#E5DDD0]" />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {marketplaces.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#E5DDD0] bg-white px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-[#A66E38] hover:shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <MarketplaceIcon platform={item.id} size={20} />
                <div>
                  <div className="text-xs font-bold text-[#163826]">{item.name}</div>
                  <div className="text-[10px] text-[#5C665E]">Official Store</div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-[#8C968E]" />
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-xs ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-sans text-base font-bold text-[#163826]">Official Marketplace</h3>
          <p className="text-xs text-[#5C665E]">
            Tersedia di toko resmi terverifikasi dengan opsi cicilan &amp; proteksi transaksi
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {marketplaces.map((item) => {
          const meta = MARKETPLACE_INFO[item.id];
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-[#A66E38] hover:bg-white"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-2xs"
                  style={{ borderColor: meta.borderColor }}
                >
                  <MarketplaceIcon platform={item.id} size={20} />
                </span>
                <div>
                  <div className="text-sm font-bold text-[#163826]">{item.name}</div>
                  <div className="text-[11px] text-[#5C665E]">Buka Toko Resmi</div>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[#8C968E]" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
