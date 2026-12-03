import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Users,
  Trees,
  PhoneCall,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { siteSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";

export const metadata = {
  title: "Tentang Kami — PayungJati Jepara",
  description:
    "Mengenal PayungJati Jepara, produsen langsung meja payung kafe, meja payung taman, sunbed kolam renang, dan furniture outdoor kayu jati solid berkualitas ekspor.",
};

export default function AboutPage() {
  const waHref = buildCustomWALink(
    siteSettings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin mengenal workshop dan menanyakan kapasitas produksi."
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
            <span className="font-semibold text-white">Tentang Kami</span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6B980]">
            Cerita Workshop Jepara
          </span>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Dedikasi Pengrajin Jepara untuk Ruang Outdoor yang Tahan Puluhan Tahun
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Berawal dari sentral industri kayu jati Jepara, PayungJati dipercaya ribuan pemilik
            kafe, restoran outdoor, villa, hotel, hingga hunian pribadi di seluruh Nusantara.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="section-container space-y-16 py-12 lg:py-16">
        {/* Story Split Card */}
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#E5DDD0] bg-white p-6 shadow-xs sm:p-10 lg:grid-cols-12">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#EFE9DE] lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=85"
              alt="Produk outdoor kayu jati PayungJati Jepara"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-[#A66E38]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#875628]">
              Standar Material Outdoor
            </span>
            <h2 className="text-2xl font-bold text-[#163826] sm:text-3xl">
              Kayu Jati TPK Pilihan &amp; Konstruksi Presisi Tahan Cuaca
            </h2>
            <p className="text-sm leading-relaxed text-[#404A42]">
              Furnitur luar ruangan menghadapi tantangan yang jauh lebih berat dibanding furnitur
              dalam rumah—mulai dari terik matahari UV, hujan deras, hingga kelembapan tinggi di
              sekitar kolam renang dan pantai.
            </p>
            <p className="text-sm leading-relaxed text-[#404A42]">
              Karena itu setiap set meja payung, sunbed, dan ayunan PayungJati dibuat dari kayu
              jati solid yang dikeringkan optimal, dirakit dengan sistem sambungan purus-pasak
              kokoh, serta dipadukan kain parasut/kanvas water-repellent dan engsel anti-karat.
            </p>

            <ul className="space-y-2 pt-1 text-xs font-semibold text-[#163826] sm:text-sm">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1FAF53]" />
                <span>Harga langsung produsen tanpa perantara toko</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1FAF53]" />
                <span>Bisa custom ukuran meja, warna kain, &amp; sablon logo brand</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1FAF53]" />
                <span>Dokumentasi foto &amp; video QC sebelum pengiriman kargo</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Konsultasi dengan Tim Kami</span>
              </a>
              <Link href="/products" className="btn-primary">
                <span>Lihat Katalog</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <div>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-[#163826] sm:text-3xl">
              4 Pilar Kualitas PayungJati Jepara
            </h2>
            <p className="mt-2 text-sm text-[#5C665E]">
              Komitmen kami memastikan setiap pesanan awet dipakai bertahun-tahun.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Trees,
                title: "Kayu Jati Legal & Solid",
                desc: "Menggunakan kayu jati perhutani/rakyat tua berkualitas yang padat dan kaya minyak alami.",
              },
              {
                icon: ShieldCheck,
                title: "Finishing Outdoor Khusus",
                desc: "Lapisan Teak Oil & pelindung cuaca menjaga serat kayu tetap hangat dan bebas jamur.",
              },
              {
                icon: Award,
                title: "Standar Ekspor Jepara",
                desc: "Detail halusan amplas, sambungan kayu rapi, serta jari-jari payung tebal anti-patah.",
              },
              {
                icon: Users,
                title: "Berpengalaman di Proyek B2B",
                desc: "Siap melayani pengadaan kafe, restoran, resort pantai, taman kota, hingga villa.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFE9DE] text-[#A66E38]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-sans text-base font-bold text-[#163826]">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C665E]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
