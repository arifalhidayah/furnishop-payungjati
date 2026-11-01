"use client";
import { useEffect, useState } from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { MarketplaceAccount } from "@/types";
import { getStoredSettings } from "@/lib/settings";
import { MarketplaceIcon, MARKETPLACE_INFO } from "./MarketplaceIcons";

interface MarketplaceBadgesProps {
  variant?: "product" | "footer" | "contact";
  className?: string;
}

export default function MarketplaceBadges({
  variant = "product",
  className = "",
}: MarketplaceBadgesProps) {
  const [marketplaces, setMarketplaces] = useState<MarketplaceAccount[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const updateMarketplaces = () => {
      const settings = getStoredSettings();
      setMarketplaces((settings.marketplaces || []).filter(m => m.isActive && m.url));
    };

    updateMarketplaces();

    window.addEventListener("luxiwood_settings_updated", updateMarketplaces);
    window.addEventListener("storage", updateMarketplaces);
    return () => {
      window.removeEventListener("luxiwood_settings_updated", updateMarketplaces);
      window.removeEventListener("storage", updateMarketplaces);
    };
  }, []);

  // During SSR, render from default settings to prevent layout shift
  const activeList = mounted
    ? marketplaces
    : (getStoredSettings().marketplaces || []).filter(m => m.isActive && m.url);

  if (activeList.length === 0) return null;

  // Variant: PRODUCT DETAIL PAGE
  if (variant === "product") {
    return (
      <div className={className} style={{ marginTop: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <div style={{ height: "1px", flex: 1, background: "var(--color-border)" }} />
          <span style={{ fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: "6px" }}>
            <ShieldCheck size={14} style={{ color: "var(--color-accent)" }} />
            Atau Beli di Official Store Kami
          </span>
          <div style={{ height: "1px", flex: 1, background: "var(--color-border)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: activeList.length === 1 ? "1fr" : "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px" }}>
          {activeList.map(item => {
            const meta = MARKETPLACE_INFO[item.id];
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
                  padding: "10px 14px",
                  borderRadius: "10px",
                  background: "var(--color-surface)",
                  border: "1.5px solid var(--color-border)",
                  textDecoration: "none",
                  transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.03)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = meta.brandColor;
                  e.currentTarget.style.background = meta.bgLight;
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.background = "var(--color-surface)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.03)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "26px", height: "26px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MarketplaceIcon platform={item.id} size={22} />
                  </div>
                  <div>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "var(--color-primary)", lineHeight: 1.2 }}>
                      {item.name}
                    </div>
                    <div style={{ fontSize: "10px", color: "var(--color-text-muted)", fontWeight: "500" }}>
                      Official Store
                    </div>
                  </div>
                </div>
                <ExternalLink size={14} style={{ color: "var(--color-text-muted)", flexShrink: 0 }} />
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  // Variant: FOOTER
  if (variant === "footer") {
    return (
      <div className={className} style={{ marginTop: "24px" }}>
        <h4
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: "600",
            fontSize: "13px",
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "var(--color-accent)",
            marginBottom: "14px",
          }}
        >
          Marketplace Resmi
        </h4>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {activeList.map(item => {
            const meta = MARKETPLACE_INFO[item.id];
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`Kunjungi toko resmi LuxiWood di ${item.name}`}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "6px 14px",
                  borderRadius: "100px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "white",
                  fontSize: "12px",
                  fontWeight: "600",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.18)";
                  e.currentTarget.style.borderColor = meta.brandColor;
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <MarketplaceIcon platform={item.id} size={16} />
                <span>{item.name}</span>
              </a>
            );
          })}
        </div>
      </div>
    );
  }

  // Variant: CONTACT PAGE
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
      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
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
          <ShieldCheck size={20} />
        </div>
        <div>
          <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--color-primary)", margin: 0 }}>
            Official Marketplace
          </h3>
          <p style={{ fontSize: "12px", color: "var(--color-text-muted)", margin: 0 }}>
            Toko resmi terverifikasi dengan garansi asli & promo marketplace
          </p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginTop: "16px" }}>
        {activeList.map(item => {
          const meta = MARKETPLACE_INFO[item.id];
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
                <MarketplaceIcon platform={item.id} size={24} />
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--color-primary)" }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--color-text-muted)" }}>
                    Kunjungi Toko
                  </div>
                </div>
              </div>
              <ExternalLink size={16} style={{ color: "var(--color-text-muted)" }} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
