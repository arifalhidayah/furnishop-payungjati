"use client";
import { useState, useEffect } from "react";
import { Save, MessageCircle, Store, ShoppingBag, ExternalLink, Globe, Sparkles } from "lucide-react";
import { siteSettings, getStoredSettings, saveStoredSettings, defaultMarketplaces, defaultSocials } from "@/lib/settings";
import { MarketplaceAccount, MarketplacePlatform, SocialAccount, SocialPlatform } from "@/types";
import { MarketplaceIcon, MARKETPLACE_INFO, SocialIcon, SOCIAL_INFO } from "@/components/common/MarketplaceIcons";
import toast from "react-hot-toast";

export default function AdminSettings() {
  const [settings, setSettings] = useState(siteSettings);
  const [activeTab, setActiveTab] = useState<"marketplace" | "social">("marketplace");

  useEffect(() => {
    const current = getStoredSettings();
    setSettings(current);
  }, []);

  const update = (key: string, value: any) => setSettings(prev => ({ ...prev, [key]: value }));

  const updateMarketplace = (id: MarketplacePlatform, field: "isActive" | "url", val: any) => {
    setSettings(prev => {
      const currentList: MarketplaceAccount[] = prev.marketplaces && prev.marketplaces.length > 0
        ? [...prev.marketplaces]
        : [...defaultMarketplaces];
      
      const idx = currentList.findIndex(m => m.id === id);
      if (idx !== -1) {
        currentList[idx] = { ...currentList[idx], [field]: val };
      } else {
        const info = MARKETPLACE_INFO[id];
        currentList.push({
          id,
          name: info?.name || id,
          url: field === "url" ? val : "",
          isActive: field === "isActive" ? val : false,
        });
      }
      return { ...prev, marketplaces: currentList };
    });
  };

  const updateSocial = (id: SocialPlatform, field: "isActive" | "url", val: any) => {
    setSettings(prev => {
      const currentList: SocialAccount[] = prev.socials && prev.socials.length > 0
        ? [...prev.socials]
        : [...defaultSocials];
      
      const idx = currentList.findIndex(s => s.id === id);
      if (idx !== -1) {
        currentList[idx] = { ...currentList[idx], [field]: val };
      } else {
        const info = SOCIAL_INFO[id];
        currentList.push({
          id,
          name: info?.name || id,
          url: field === "url" ? val : "",
          isActive: field === "isActive" ? val : false,
        });
      }
      return { ...prev, socials: currentList };
    });
  };

  const save = () => {
    saveStoredSettings(settings);
    toast.success("Pengaturan, akun marketplace & media sosial berhasil disimpan!");
  };

  const sectionHeadStyle = {
    fontSize: "16px", fontWeight: "700" as const, color: "var(--color-primary)",
    marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px"
  };
  const iconBoxStyle = {
    width: "32px", height: "32px", borderRadius: "8px",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "rgba(201,169,110,0.12)", color: "var(--color-accent)", flexShrink: 0 as const
  };
  const cardStyle = {
    background: "white", borderRadius: "14px", padding: "28px",
    marginBottom: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)"
  };

  const marketplacePlatforms: MarketplacePlatform[] = ["shopee", "tokopedia", "tiktok", "lazada", "blibli"];
  const socialPlatforms: SocialPlatform[] = ["instagram", "facebook", "youtube", "tiktok", "pinterest"];

  const currentMarketplaces = settings.marketplaces || defaultMarketplaces;
  const currentSocials = settings.socials || defaultSocials;

  const activeMarketplaceCount = currentMarketplaces.filter(m => m.isActive && m.url).length;
  const activeSocialCount = currentSocials.filter(s => s.isActive && s.url).length;

  return (
    <div className="admin-page-container" style={{ maxWidth: "800px" }}>
      <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "26px", color: "var(--color-primary)", marginBottom: "4px" }}>
        Pengaturan Website
      </h1>
      <p style={{ color: "var(--color-text-muted)", fontSize: "14px", marginBottom: "32px" }}>
        Kelola informasi toko, WhatsApp, akun marketplace, dan media sosial resmi
      </p>

      {/* Marketplace & Social Media Channels Card */}
      <div style={cardStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
          <h2 style={{ ...sectionHeadStyle, marginBottom: 0 }}>
            <span style={iconBoxStyle}><ShoppingBag size={18} /></span>
            Kanal Marketplace & Media Sosial Kami
          </h2>
          <span style={{ fontSize: "12px", background: "rgba(201,169,110,0.15)", color: "var(--color-accent)", padding: "4px 10px", borderRadius: "100px", fontWeight: "600" }}>
            Multi-Channel Hub
          </span>
        </div>

        <p style={{ fontSize: "13px", color: "var(--color-text-muted)", marginBottom: "20px", lineHeight: "1.6" }}>
          Atur kanal penjualan marketplace dan media sosial resmi Anda. Akun yang aktif akan otomatis ditampilkan pada <strong>halaman produk</strong>, <strong>footer</strong>, dan <strong>halaman kontak</strong>.
        </p>

        {/* Tab Switcher */}
        <div style={{ display: "flex", gap: "8px", background: "var(--color-bg)", padding: "6px", borderRadius: "10px", marginBottom: "24px" }}>
          <button
            type="button"
            onClick={() => setActiveTab("marketplace")}
            style={{
              flex: 1,
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              background: activeTab === "marketplace" ? "white" : "transparent",
              color: activeTab === "marketplace" ? "var(--color-primary)" : "var(--color-text-muted)",
              fontWeight: "700",
              fontSize: "13px",
              cursor: "pointer",
              boxShadow: activeTab === "marketplace" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s ease",
            }}
          >
            <ShoppingBag size={16} style={{ color: activeTab === "marketplace" ? "var(--color-accent)" : "inherit" }} />
            Official Marketplace
            <span style={{ fontSize: "11px", background: activeTab === "marketplace" ? "var(--color-primary)" : "rgba(0,0,0,0.08)", color: activeTab === "marketplace" ? "white" : "inherit", padding: "1px 7px", borderRadius: "100px" }}>
              {activeMarketplaceCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("social")}
            style={{
              flex: 1,
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              background: activeTab === "social" ? "white" : "transparent",
              color: activeTab === "social" ? "var(--color-primary)" : "var(--color-text-muted)",
              fontWeight: "700",
              fontSize: "13px",
              cursor: "pointer",
              boxShadow: activeTab === "social" ? "0 2px 6px rgba(0,0,0,0.06)" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s ease",
            }}
          >
            <Sparkles size={16} style={{ color: activeTab === "social" ? "var(--color-accent)" : "inherit" }} />
            Media Sosial Resmi
            <span style={{ fontSize: "11px", background: activeTab === "social" ? "var(--color-primary)" : "rgba(0,0,0,0.08)", color: activeTab === "social" ? "white" : "inherit", padding: "1px 7px", borderRadius: "100px" }}>
              {activeSocialCount}
            </span>
          </button>
        </div>

        {/* TAB 1: MARKETPLACE */}
        {activeTab === "marketplace" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {marketplacePlatforms.map(platformId => {
              const info = MARKETPLACE_INFO[platformId];
              const item = currentMarketplaces.find(m => m.id === platformId) || {
                id: platformId,
                name: info.name,
                url: "",
                isActive: false,
              };

              return (
                <div
                  key={platformId}
                  style={{
                    border: `1.5px solid ${item.isActive ? "var(--color-border)" : "var(--color-bg-alt)"}`,
                    borderRadius: "12px",
                    padding: "18px 20px",
                    background: item.isActive ? "white" : "var(--color-bg-alt)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: item.isActive ? "14px" : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "38px", height: "38px", borderRadius: "10px",
                        background: info.bgLight, border: `1px solid ${info.borderColor}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <MarketplaceIcon platform={platformId} size={22} />
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontWeight: "700", fontSize: "15px", color: "var(--color-primary)" }}>{info.name}</span>
                          <span style={{ fontSize: "11px", color: "var(--color-text-muted)", background: "rgba(0,0,0,0.05)", padding: "2px 8px", borderRadius: "4px" }}>
                            {info.domain}
                          </span>
                        </div>
                        <span style={{ fontSize: "12px", color: item.isActive ? "#16A34A" : "var(--color-text-muted)", fontWeight: "500" }}>
                          {item.isActive ? "● Aktif & ditampilkan di web" : "○ Disembunyikan"}
                        </span>
                      </div>
                    </div>

                    {/* Toggle Switch */}
                    <label style={{ display: "inline-flex", alignItems: "center", cursor: "pointer", position: "relative" }}>
                      <input
                        type="checkbox"
                        checked={item.isActive}
                        onChange={e => updateMarketplace(platformId, "isActive", e.target.checked)}
                        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
                      />
                      <div
                        style={{
                          width: "48px",
                          height: "26px",
                          backgroundColor: item.isActive ? "var(--color-accent)" : "#CBD5E1",
                          borderRadius: "100px",
                          transition: "background-color 0.2s ease",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            backgroundColor: "white",
                            borderRadius: "50%",
                            position: "absolute",
                            top: "3px",
                            left: item.isActive ? "25px" : "3px",
                            transition: "left 0.2s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          }}
                        />
                      </div>
                    </label>
                  </div>

                  {item.isActive && (
                    <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px dashed var(--color-border)" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>
                        Tautan / URL Profil Toko Resmi:
                      </label>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <input
                          className="input-field"
                          value={item.url}
                          onChange={e => updateMarketplace(platformId, "url", e.target.value)}
                          placeholder={info.placeholder}
                          style={{ fontSize: "13px" }}
                        />
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Uji coba buka tautan"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "0 14px",
                              borderRadius: "var(--radius-sm)",
                              background: "var(--color-bg)",
                              border: "1.5px solid var(--color-border)",
                              color: "var(--color-primary)",
                              fontSize: "12px",
                              fontWeight: "600",
                              textDecoration: "none",
                              whiteSpace: "nowrap",
                              transition: "var(--transition)",
                            }}
                          >
                            <ExternalLink size={14} /> Tes Link
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: SOCIAL MEDIA */}
        {activeTab === "social" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {socialPlatforms.map(platformId => {
              const info = SOCIAL_INFO[platformId];
              const item = currentSocials.find(s => s.id === platformId) || {
                id: platformId,
                name: info.name,
                url: "",
                isActive: false,
              };

              return (
                <div
                  key={platformId}
                  style={{
                    border: `1.5px solid ${item.isActive ? "var(--color-border)" : "var(--color-bg-alt)"}`,
                    borderRadius: "12px",
                    padding: "18px 20px",
                    background: item.isActive ? "white" : "var(--color-bg-alt)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: item.isActive ? "14px" : 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "38px", height: "38px", borderRadius: "10px",
                        background: info.bgLight, border: `1px solid ${info.borderColor}`,
                        color: info.brandColor,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        <SocialIcon platform={platformId} size={20} />
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontWeight: "700", fontSize: "15px", color: "var(--color-primary)" }}>{info.name}</span>
                          <span style={{ fontSize: "11px", color: "var(--color-text-muted)", background: "rgba(0,0,0,0.05)", padding: "2px 8px", borderRadius: "4px" }}>
                            {info.handlePrefix}
                          </span>
                        </div>
                        <span style={{ fontSize: "12px", color: item.isActive ? "#16A34A" : "var(--color-text-muted)", fontWeight: "500" }}>
                          {item.isActive ? "● Aktif & ditampilkan di web" : "○ Disembunyikan"}
                        </span>
                      </div>
                    </div>

                    {/* Toggle Switch */}
                    <label style={{ display: "inline-flex", alignItems: "center", cursor: "pointer", position: "relative" }}>
                      <input
                        type="checkbox"
                        checked={item.isActive}
                        onChange={e => updateSocial(platformId, "isActive", e.target.checked)}
                        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
                      />
                      <div
                        style={{
                          width: "48px",
                          height: "26px",
                          backgroundColor: item.isActive ? "var(--color-accent)" : "#CBD5E1",
                          borderRadius: "100px",
                          transition: "background-color 0.2s ease",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            width: "20px",
                            height: "20px",
                            backgroundColor: "white",
                            borderRadius: "50%",
                            position: "absolute",
                            top: "3px",
                            left: item.isActive ? "25px" : "3px",
                            transition: "left 0.2s ease",
                            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                          }}
                        />
                      </div>
                    </label>
                  </div>

                  {item.isActive && (
                    <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px dashed var(--color-border)" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>
                        Tautan / URL Profil Akun Resmi:
                      </label>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <input
                          className="input-field"
                          value={item.url}
                          onChange={e => updateSocial(platformId, "url", e.target.value)}
                          placeholder={info.placeholder}
                          style={{ fontSize: "13px" }}
                        />
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Uji coba buka profil"
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "6px",
                              padding: "0 14px",
                              borderRadius: "var(--radius-sm)",
                              background: "var(--color-bg)",
                              border: "1.5px solid var(--color-border)",
                              color: "var(--color-primary)",
                              fontSize: "12px",
                              fontWeight: "600",
                              textDecoration: "none",
                              whiteSpace: "nowrap",
                              transition: "var(--transition)",
                            }}
                          >
                            <ExternalLink size={14} /> Tes Link
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* WhatsApp Settings */}
      <div style={cardStyle}>
        <h2 style={sectionHeadStyle}>
          <span style={iconBoxStyle}><MessageCircle size={18} /></span>
          Pengaturan WhatsApp
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Nomor WhatsApp</label>
            <input
              className="input-field"
              value={settings.waNumber}
              onChange={e => update("waNumber", e.target.value)}
              placeholder="628xxxxxxxxxx (tanpa +)"
            />
            <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "4px" }}>
              Format: 628123456789 (kode negara tanpa +)
            </p>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Template Pesan WA</label>
            <textarea
              className="input-field"
              value={settings.waTemplate}
              onChange={e => update("waTemplate", e.target.value)}
              rows={5}
              style={{ resize: "vertical", fontFamily: "monospace", fontSize: "13px" }}
            />
            <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "4px" }}>
              Variabel yang tersedia: <code>{"{name}"}</code>, <code>{"{price}"}</code>, <code>{"{url}"}</code>
            </p>
          </div>
          {/* Preview */}
          <div style={{ background: "var(--color-bg-alt)", borderRadius: "10px", padding: "16px" }}>
            <p style={{ fontSize: "12px", fontWeight: "600", color: "var(--color-text-muted)", marginBottom: "8px" }}>Preview Pesan:</p>
            <pre style={{ fontSize: "13px", color: "var(--color-text)", whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
              {settings.waTemplate
                .replace("{name}", "Set Meja Magic Payung Kafe 2")
                .replace("{price}", "Rp 1.282.500")
                .replace("{url}", "https://payungjati.com/products/set-meja-magic-payung-kafe-2")}
            </pre>
          </div>
        </div>
      </div>

      {/* Site Info */}
      <div style={cardStyle}>
        <h2 style={sectionHeadStyle}>
          <span style={iconBoxStyle}><Store size={18} /></span>
          Informasi Toko
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {[
            { key: "siteName", label: "Nama Website" },
            { key: "tagline", label: "Tagline" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Telepon" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>{label}</label>
              <input
                className="input-field"
                value={(settings as any)[key] ?? ""}
                onChange={e => update(key, e.target.value)}
              />
            </div>
          ))}
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Alamat Workshop / Showroom Lengkap</label>
          <textarea
            className="input-field"
            value={settings.address}
            onChange={e => update("address", e.target.value)}
            rows={2}
            style={{ resize: "vertical" }}
          />
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Link Google Maps Lokasi Workshop</label>
          <input
            className="input-field"
            value={(settings as any).mapsUrl ?? "https://maps.app.goo.gl/PnYopdQhNznJbDs79"}
            onChange={e => update("mapsUrl", e.target.value)}
            placeholder="https://maps.app.goo.gl/..."
          />
        </div>
      </div>

      {/* SEO Settings */}
      <div style={cardStyle}>
        <h2 style={sectionHeadStyle}>
          <span style={iconBoxStyle}><Globe size={18} /></span>
          URL Website
        </h2>
        <div>
          <label style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px" }}>Site URL (tanpa garis miring di akhir)</label>
          <input
            className="input-field"
            value={(settings as any).siteUrl ?? "https://payungjati.com"}
            onChange={e => update("siteUrl", e.target.value)}
            placeholder="https://domain-anda.com"
          />
          <p style={{ fontSize: "12px", color: "var(--color-text-muted)", marginTop: "4px" }}>
            Digunakan untuk generate link produk di pesan WhatsApp
          </p>
        </div>
      </div>

      <button onClick={save} className="btn-primary" style={{ fontSize: "15px", padding: "13px 32px" }}>
        <Save size={16} /> Simpan Pengaturan
      </button>
    </div>
  );
}