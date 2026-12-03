"use client";
import { useEffect, useState } from "react";
import { ExternalLink, Sparkles } from "lucide-react";
import { SocialAccount } from "@/types";
import { getStoredSettings, defaultSocials } from "@/lib/settings";
import { SocialIcon, SOCIAL_INFO } from "./MarketplaceIcons";

interface SocialBadgesProps {
  variant?: "footer" | "contact" | "compact" | "light";
  className?: string;
}

export default function SocialBadges({
  variant = "light",
  className = "",
}: SocialBadgesProps) {
  const [socials, setSocials] = useState<SocialAccount[]>(
    defaultSocials.filter((s) => s.isActive && s.url)
  );

  useEffect(() => {
    const updateSocials = () => {
      const settings = getStoredSettings();
      setSocials((settings.socials || defaultSocials).filter((s) => s.isActive && s.url));
    };
    updateSocials();
    window.addEventListener("payungjati_settings_updated", updateSocials);
    window.addEventListener("storage", updateSocials);
    return () => {
      window.removeEventListener("payungjati_settings_updated", updateSocials);
      window.removeEventListener("storage", updateSocials);
    };
  }, []);

  if (socials.length === 0) return null;

  if (variant === "footer") {
    return (
      <div className={`flex flex-wrap gap-2.5 ${className}`}>
        {socials.map((item) => {
          const meta = SOCIAL_INFO[item.id];
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Ikuti ${meta.name} PayungJati Jepara`}
              aria-label={meta.name}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-[#E6B980] hover:bg-[#A66E38]"
            >
              <SocialIcon platform={item.id} size={18} />
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div className={`rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-xs ${className}`}>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-sans text-base font-bold text-[#163826]">Media Sosial Resmi</h3>
            <p className="text-xs text-[#5C665E]">
              Lihat dokumentasi produksi workshop &amp; pengiriman proyek terbaru
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {socials.map((item) => {
            const meta = SOCIAL_INFO[item.id];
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
                    style={{ color: meta.brandColor }}
                  >
                    <SocialIcon platform={item.id} size={18} />
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#163826]">{item.name}</div>
                    <div className="text-[11px] text-[#5C665E]">Kunjungi Profil</div>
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

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {socials.map((item) => {
        const meta = SOCIAL_INFO[item.id];
        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={meta.name}
            aria-label={meta.name}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#A66E38]"
            style={{ color: meta.brandColor }}
          >
            <SocialIcon platform={item.id} size={20} />
          </a>
        );
      })}
    </div>
  );
}
