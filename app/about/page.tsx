import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Award, Users, Trees, MessageCircle, ArrowRight } from "lucide-react";
import { siteSettings } from "@/lib/settings";

export const metadata = {
  title: "Tentang Kami - PayungJati Jepara",
  description: "Profil PayungJati Jepara, produsen mebel outdoor, meja payung kafe, meja payung taman, dan sunbed kolam renang berbahan kayu jati solid asli Jepara.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="tropica-pill tropica-pill-forest uppercase font-bold text-xs tracking-wider">
            Tentang PayungJati Jepara
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1A1D1A] tracking-tight">
            Dedikasi Menghadirkan Mebel Outdoor Jati Tahan Cuaca Sejak Puluhan Tahun
          </h1>
          <p className="text-base sm:text-lg text-[#6B756D] leading-relaxed">
            Berawal dari sentral industri kerajinan kayu jati Jepara, PayungJati telah menjadi rujukan utama pemilik kafe, restoran outdoor, hotel, resort pantai, serta pemilik hunian pribadi di seluruh Indonesia.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center tropica-card p-6 sm:p-10">
          <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-[#E8E2D8]">
            <Image
              src="https://payungjati.com/wp-content/uploads/2025/04/Screenshot_20250306_151341_WhatsApp.jpg"
              alt="Workshop PayungJati Jepara"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1F422F]">
              Kualitas Kayu Jati TPK Pilihan &amp; Rangka Kokoh
            </h2>
            <p className="text-sm text-[#404A42] leading-relaxed">
              Kami memahami bahwa furnitur luar ruangan menghadapi terpaan panas matahari tropis dan hujan lebat. Oleh karena itu, kami hanya menggunakan bahan kayu jati solid yang telah melalui proses pengeringan optimal.
            </p>
            <p className="text-sm text-[#404A42] leading-relaxed">
              Setiap payung dirakit dengan jari-jari kokoh dan engsel baja tahan karat, dipadukan dengan kain parasut tebal atau kanvas water-repellent yang tidak mudah sobek atau pudar.
            </p>
            <div className="pt-2">
              <a
                href={`https://wa.me/${siteSettings.waNumber}?text=Halo%20Admin%20PayungJati%2C%20saya%20ingin%20tanya%20tentang%20kapasitas%20produksi%20workshop.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tropica-teak text-xs font-bold"
              >
                <MessageCircle size={15} />
                <span>Konsultasi dengan Pengrajin Kami</span>
              </a>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="tropica-trust-card flex-col">
            <div className="tropica-trust-icon"><Trees className="w-6 h-6" /></div>
            <h3 className="font-bold text-base text-[#1A1D1A]">Kayu Jati Berkelanjutan</h3>
            <p className="text-xs text-[#6B756D]">Bahan baku resmi perhutani bersertifikasi legal dan ramah lingkungan.</p>
          </div>
          <div className="tropica-trust-card flex-col">
            <div className="tropica-trust-icon"><ShieldCheck className="w-6 h-6" /></div>
            <h3 className="font-bold text-base text-[#1A1D1A]">Finishing Outdoor Tahan Cuaca</h3>
            <p className="text-xs text-[#6B756D]">Lapisan Teak Oil dan Polyurethane khusus melindungi dari jamur dan air.</p>
          </div>
          <div className="tropica-trust-card flex-col">
            <div className="tropica-trust-icon"><Award className="w-6 h-6" /></div>
            <h3 className="font-bold text-base text-[#1A1D1A]">Kualitas Ekspor</h3>
            <p className="text-xs text-[#6B756D]">Presisi sambungan purus dan pasak yang kokoh bertahun-tahun.</p>
          </div>
          <div className="tropica-trust-card flex-col">
            <div className="tropica-trust-icon"><Users className="w-6 h-6" /></div>
            <h3 className="font-bold text-base text-[#1A1D1A]">Ribuan Mitra Kafe &amp; Resto</h3>
            <p className="text-xs text-[#6B756D]">Telah dipercaya berbagai brand kafe, hotel, dan villa ternama.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
