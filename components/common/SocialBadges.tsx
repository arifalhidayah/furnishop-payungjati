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
  const [socials, setSocials] = useState<SocialAccount[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateSocials = () => {
      const settings = getStoredSettings();
      setSocials((settings.socials || defaultSocials).filter(s => s.isActive && s.url));
    };

    updateSocials();

    window.addEventListener("nordhavn_settings_updated", updateSocials);
    window.addEventListener("luxiwood_settings_updated", updateSocials);
    window.addEventListener("storage", updateSocials);
    return () => {
      window.removeEventListener("nordhavn_settings_updated", updateSocials);
      window.removeEventListener("luxiwood_settings_updated", updateSocials);
      window.removeEventListener("storage", updateSocials);
    };
  }, []);

  const activeList = mounted
    ? socials
    : (getStoredSettings().socials || defaultSocials).filter(s => s.isActive && s.url);

  if (activeList.length === 0) return null;

  // Variant: LIGHT (for Homepage, editorial sections, and light backgrounds)
  if (variant === "light") {
    return (
      <div className={className} style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", alignItems: "center" }}>
        {activeList.map(item => {
          const meta = SOCIAL_INFO[item.id];
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Ikuti ${meta.name} Resmi ${item.name}`}
              aria-label={meta.name}
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                background: "var(--color-surface, #FFFFFF)",
                border: "1.5px solid var(--color-border, #E6E6DE)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: meta.brandColor,
                textDecoration: "none",
                boxShadow: "0 2px 8px rgba(28, 43, 32, 0.05)",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = meta.brandColor;
                e.currentTarget.style.borderColor = meta.brandColor;
                e.currentTarget.style.color = "#FFFFFF";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 8px 20px ${meta.borderColor || 'rgba(0,0,0,0.15)'}`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "var(--color-surface, #FFFFFF)";
                e.currentTarget.style.borderColor = "var(--color-border, #E6E6DE)";
                e.currentTarget.style.color = meta.brandColor;
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(28, 43, 32, 0.05)";
              }}
            >
              <SocialIcon platform={item.id} size={20} />
            </a>
          );
        })}
      </div>
    );
  }

  // Variant: FOOTER (for dark backgrounds)
  if (variant === "footer") {
    return (
      <div className={className} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {activeList.map(item => {
          const meta = SOCIAL_INFO[item.id];
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              title={`Ikuti ${meta.name} Resmi ${item.name}`}
              aria-label={meta.name}
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                textDecoration: "none",
                transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = meta.brandColor;
                e.currentTarget.style.borderColor = meta.brandColor;
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow = `0 6px 16px ${meta.borderColor}`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <SocialIcon platform={item.id} size={18} />
            </a>
          );
        })}
      </div>
    );
  }

  // Variant: CONTACT PAGE
  if (variant === "contact") {
    return (
      <div
        className={className}
        style={{
          background: "white",
          borderRadius: "14px",
          padding: "24px",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
          <div
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              background: "rgba(201,169,110,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--color-accent)",
            }}
          >
            <Sparkles size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--color-primary)", margin: 0 }}>
              Media Sosial Resmi
            </h3>
            <p style={{ fontSize: "12px", color: "var(--color-text-muted)", margin: 0 }}>
              Dapatkan inspirasi desain furniture, tips interior, dan update promo harian
            </p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
          {activeList.map(item => {
            const meta = SOCIAL_INFO[item.id];
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  background: "var(--color-bg)",
                  border: "1px solid var(--color-border)",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = meta.brandColor;
                  e.currentTarget.style.background = meta.bgLight;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.background = "var(--color-bg)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "8px",
                      background: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: meta.brandColor,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                  >
                    <SocialIcon platform={item.id} size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--color-primary)" }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
                      Kunjungi Akun
                    </div>
                  </div>
                </div>
                <ExternalLink size={15} style={{ color: "var(--color-text-muted)" }} />
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  // Variant: COMPACT
  return (
    <div className={className} style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
      {activeList.map(item => {
        const meta = SOCIAL_INFO[item.id];
        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={meta.name}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "6px 12px",
              borderRadius: "100px",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              color: "var(--color-primary)",
              fontSize: "12px",
              fontWeight: "600",
              textDecoration: "none",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = meta.brandColor;
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <span style={{ color: meta.brandColor, display: "flex" }}>
              <SocialIcon platform={item.id} size={15} />
            </span>
            <span>{item.name}</span>
          </a>
        );
      })}
    </div>
  );
}
