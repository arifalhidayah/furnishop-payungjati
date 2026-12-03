"use client";
import { useState, useEffect, FormEvent } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  ChevronRight,
  MessageCircle,
  Navigation,
  ExternalLink,
} from "lucide-react";
import toast from "react-hot-toast";
import { siteSettings, getStoredSettings } from "@/lib/settings";
import { SiteSettings } from "@/types";
import { buildCustomWALink } from "@/lib/whatsapp";
import MarketplaceBadges from "@/components/common/MarketplaceBadges";
import SocialBadges from "@/components/common/SocialBadges";

export default function ContactPage() {
  const [settings, setSettings] = useState<SiteSettings>(siteSettings);
  const [name, setName] = useState("");
  const [projectType, setProjectType] = useState("Kafe / Restoran");
  const [qty, setQty] = useState("1 - 4 Set");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    setSettings(getStoredSettings());
    const onUpdate = () => setSettings(getStoredSettings());
    window.addEventListener("payungjati_settings_updated", onUpdate);
    return () => window.removeEventListener("payungjati_settings_updated", onUpdate);
  }, []);

  const mapsUrl = settings.mapsUrl || "https://maps.app.goo.gl/PnYopdQhNznJbDs79";
  const mapsEmbedUrl =
    settings.mapsEmbedUrl ||
    "https://maps.google.com/maps?q=-6.5223506,110.7147133&hl=id&z=16&output=embed";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Mohon isi nama Anda terlebih dahulu.");
      return;
    }

    const msg = [
      "Halo Admin PayungJati Jepara, saya ingin konsultasi pemesanan:",
      "",
      `Nama           : ${name.trim()}`,
      `Kebutuhan      : ${projectType}`,
      `Estimasi Jumlah: ${qty}`,
      `Kota Tujuan    : ${city.trim() || "-"}`,
      `Catatan        : ${notes.trim() || "Mohon info katalog dan estimasi harga terbaik."}`,
    ].join("\n");

    const url = buildCustomWALink(settings.waNumber, msg);
    toast.success("Membuka WhatsApp dengan detail konsultasi Anda...");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const quickWaHref = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin konsultasi mengenai meja payung / furniture outdoor."
  );

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Page Header */}
      <div className="bg-[#163826] py-12 text-white lg:py-16">
        <div className="section-container">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-1.5 text-xs text-white/70"
          >
            <Link href="/" className="hover:text-white">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-semibold text-white">Kontak &amp; Workshop</span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6B980]">
            Hubungi Kami
          </span>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Konsultasi Proyek &amp; Kunjungan Workshop Jepara
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Tim kami siap membantu menghitung kebutuhan set meja payung, warna kain, sablon logo,
            hingga estimasi ongkir kargo ke kota Anda.
          </p>
        </div>
      </div>

      {/* Main 2-Col Section */}
      <div className="section-container space-y-10 py-10 lg:py-14">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Info + Direct WA + Maps CTA + Social/Marketplace */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
              <h2 className="text-xl font-bold text-[#163826]">Informasi Workshop</h2>
              <p className="mt-1 text-xs font-semibold text-[#A66E38]">
                {settings.mapsPlaceName || "Meja Kursi Jati Furni (Workshop PayungJati Jepara)"}
              </p>

              <div className="mt-5 space-y-4 text-sm">
                {[
                  { icon: MapPin, label: "Alamat Lengkap", value: settings.address },
                  { icon: Phone, label: "WhatsApp / Telepon", value: settings.phone },
                  { icon: Mail, label: "Email Resmi", value: settings.email },
                  {
                    icon: Clock,
                    label: "Jam Operasional",
                    value: "Senin – Sabtu: 08.00 – 17.00 WIB",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#5C665E]">
                        {label}
                      </div>
                      <div className="mt-0.5 font-semibold text-[#163826]">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={quickWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full py-3.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat Langsung via WhatsApp</span>
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#163826]/20 bg-[#FAF7F2] px-5 py-3 text-xs font-bold text-[#163826] transition-colors hover:border-[#163826] hover:bg-[#163826] hover:text-white"
                >
                  <Navigation className="h-4 w-4 text-[#A66E38]" />
                  <span>Buka Lokasi di Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <MarketplaceBadges variant="contact" />
            <SocialBadges variant="contact" />
          </div>

          {/* Right: Form + Embedded Google Maps */}
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs sm:p-8">
              <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#163826]">
                Respon Cepat via WhatsApp
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#163826] sm:text-3xl">
                Kirim Permintaan Penawaran / Konsultasi
              </h2>
              <p className="mt-2 text-sm text-[#5C665E]">
                Isi detail kebutuhan Anda di bawah ini. Saat tombol ditekan, pesan terformat rapi
                akan langsung terbuka di WhatsApp admin PayungJati.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                      Nama Lengkap / Nama Usaha *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi — Kopi Senja Bandung"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                      Kota Tujuan Pengiriman
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Contoh: Jakarta Selatan / Bali / Surabaya"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                      Jenis Kebutuhan
                    </label>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="input-field"
                    >
                      <option value="Kafe / Restoran">Kafe / Restoran Outdoor</option>
                      <option value="Taman / Teras Rumah">Taman / Teras Rumah Pribadi</option>
                      <option value="Kolam Renang / Villa / Hotel">
                        Kolam Renang / Villa / Hotel
                      </option>
                      <option value="Custom Ukuran / Sablon Logo">
                        Custom Ukuran / Sablon Logo
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                      Estimasi Jumlah Pesanan
                    </label>
                    <select
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                      className="input-field"
                    >
                      <option value="1 - 4 Set">1 – 4 Set (Satuan)</option>
                      <option value="5 - 15 Set">5 – 15 Set (Paket Kafe)</option>
                      <option value="> 15 Set">&gt; 15 Set (Proyek Besar / Hotel)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                    Detail Pesanan / Pertanyaan
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tuliskan model yang diminati (misal: Set Meja Magic, Sunbed Kolam, warna kain hijau/putih, atau sablon logo)..."
                    className="input-field resize-y"
                  />
                </div>

                <button type="submit" className="btn-whatsapp w-full py-3.5 text-sm">
                  <Send className="h-4 w-4" />
                  <span>Kirim &amp; Lanjutkan ke WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Interactive Google Maps Card */}
            <div className="overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DE] px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#A66E38]" />
                  <span className="font-sans text-sm font-bold text-[#163826]">
                    Peta Lokasi Workshop — Srobyong, Mlonggo, Jepara
                  </span>
                </div>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#A66E38] hover:text-[#163826]"
                >
                  <span>Buka Aplikasi Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="h-72 w-full bg-[#EFE9DE] sm:h-80">
                <iframe
                  title="Peta Workshop PayungJati Jepara"
                  src={mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
