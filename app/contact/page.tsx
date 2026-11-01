"use client";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteSettings } from "@/lib/settings";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";
import SocialBadges from "@/components/common/SocialBadges";

export default function ContactPage() {
  const waLink = `https://wa.me/${siteSettings.waNumber}?text=Halo%20LuxiWood%2C%20saya%20ingin%20berkonsultasi%20mengenai%20furniture.`;
  
  const handleSubmit = () => {
    alert("Pesan terkirim! Kami akan segera menghubungi Anda.");
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={{ background: "var(--color-primary)", padding: "60px 0" }}>
        <div className="section-container" style={{ textAlign: "center" }}>
          <span style={{ color: "var(--color-accent)", fontSize: "12px", fontWeight: "600", letterSpacing: "3px", textTransform: "uppercase" }}>Hubungi Kami</span>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px,4vw,48px)", color: "white", marginTop: "12px", marginBottom: "12px" }}>Ada yang Bisa Kami Bantu?</h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px" }}>Tim kami siap membantu Anda menemukan furniture impian</p>
        </div>
      </div>
      <div className="section-container" style={{ paddingTop: "48px", paddingBottom: "64px" }}>
        <div className="responsive-two-col">
          <div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "28px", color: "var(--color-primary)", marginBottom: "32px" }}>Informasi Kontak</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px", marginBottom: "40px" }}>
              {[
                { icon: <MapPin size={20} />, label: "Alamat", value: siteSettings.address },
                { icon: <Phone size={20} />, label: "Telepon", value: siteSettings.phone },
                { icon: <Mail size={20} />, label: "Email", value: siteSettings.email },
                { icon: <Clock size={20} />, label: "Jam Operasional", value: "Senin-Sabtu: 08.00-20.00 WIB" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: "16px" }}>
                  <div style={{ width: "44px", height: "44px", background: "rgba(201,169,110,0.1)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-accent)", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", color: "var(--color-text-muted)", marginBottom: "4px" }}>{item.label}</div>
                    <div style={{ fontSize: "15px", color: "var(--color-primary)", fontWeight: "500" }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{ fontSize: "16px", padding: "16px 32px" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/></svg>
              Chat via WhatsApp
            </a>

            <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
              <MarketplaceBadges variant="contact" />
              <SocialBadges variant="contact" />
            </div>
          </div>

          <div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "28px", color: "var(--color-primary)", marginBottom: "32px" }}>Kirim Pesan</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "16px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>Nama</label>
                  <input className="input-field" placeholder="Nama Anda" />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>Nomor HP</label>
                  <input className="input-field" placeholder="08xxxxxxxxxx" />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>Email</label>
                <input type="email" className="input-field" placeholder="email@example.com" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: "600", color: "var(--color-text)", marginBottom: "6px" }}>Pesan</label>
                <textarea className="input-field" rows={5} placeholder="Ceritakan kebutuhan furniture Anda..." style={{ resize: "vertical" }} />
              </div>
              <p style={{ fontSize: "13px", color: "var(--color-text-muted)" }}>
                * Untuk respon lebih cepat, langsung chat via tombol WhatsApp di samping.
              </p>
              <button onClick={handleSubmit} className="btn-primary" style={{ fontSize: "15px", padding: "14px" }}>
                Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}