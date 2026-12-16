import Link from "next/link";
import {
  ShieldCheck,
  Umbrella,
  Truck,
  Award,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { products, categories, blogPosts } from "@/lib/dummy-data";
import { siteSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";
import HomeCatalogSection from "@/components/home/HomeCatalogSection";
import ConnectAndLocationSection from "@/components/home/ConnectAndLocationSection";
import CategoryIcon from "@/components/common/CategoryIcon";

export const metadata = {
  title: "PayungJati Jepara — Produsen Meja Payung Kafe & Furniture Outdoor Jati",
  description:
    "Produsen langsung meja payung kafe, meja payung taman, sunbed kolam renang, kursi pantai, ayunan, dan gazebo kayu jati solid Jepara. Tahan cuaca & kirim seluruh Indonesia.",
};

const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Model & Konsultasi",
    desc: "Tentukan model meja, diameter payung, warna kain, atau kebutuhan sablon logo via WhatsApp.",
  },
  {
    step: "02",
    title: "Produksi & Finishing Jepara",
    desc: "Dikerjakan pengrajin berpengalaman dengan kayu jati solid kering oven & kain tahan air.",
  },
  {
    step: "03",
    title: "QC & Kirim Foto Real Unit",
    desc: "Kami kirimkan dokumentasi foto & video unit pesanan Anda sebelum proses packing.",
  },
  {
    step: "04",
    title: "Kirim Kargo Se-Indonesia",
    desc: "Dikirim via ekspedisi truk kargo khusus mebel Jepara dengan packing aman sampai tujuan.",
  },
];

const HERO_TRUST = [
  { icon: ShieldCheck, label: "100% Kayu Jati Solid TPK" },
  { icon: Umbrella, label: "Kain Anti-Air & Anti-UV" },
  { icon: Award, label: "Harga Langsung Pengrajin" },
  { icon: Truck, label: "Kargo Mebel Se-Indonesia" },
];

const WA_ICON = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
  </svg>
);

export default function HomePage() {
  const activeProducts = products.filter((p) => p.isActive);
  const publishedPosts = blogPosts.filter((b) => b.isPublished).slice(0, 3);
  const waConsult = buildCustomWALink(
    siteSettings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin konsultasi pemesanan meja payung / furniture outdoor untuk kafe atau taman."
  );
  const waProject = buildCustomWALink(
    siteSettings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin meminta penawaran harga khusus proyek pengadaan furniture outdoor."
  );

  return (
    <div className="bg-[#F9F6F0]">
      {/* 1. FULL-BLEED BRIGHT ASYMMETRIC HERO ("Resort Terrace Pavilion") */}
      <section className="relative flex min-h-[600px] flex-col justify-between overflow-hidden lg:min-h-[670px]">
        {/* Bright Full-Bleed Background Photography */}
        <img
          src="/images/hero-alfresco.jpg"
          alt="Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Subtle natural daylight edge balance — keeps terrace & umbrellas vivid and bright */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F261A]/25 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0F261A]/35 via-transparent to-transparent" />

        {/* Main Asymmetric Content Row */}
        <div className="section-container relative z-10 flex flex-1 flex-col justify-center py-12 lg:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Frosted Warm-Linen Pavilion Card (~52% width, leaving right photo wide open!) */}
            <div className="lg:col-span-6">
              <div className="max-w-xl rounded-3xl border border-white/80 bg-[#FAF7F2]/88 p-6 shadow-[0_24px_60px_-12px_rgba(16,41,27,0.3)] backdrop-blur-xl sm:p-9 lg:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A66E38]/30 bg-[#EFE9DE]/95 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#875628]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A66E38]" />
                  <span>Produsen Langsung Jepara • Outdoor Teak</span>
                </div>

                <h1 className="mt-4 text-3xl font-bold leading-[1.12] text-[#163826] sm:text-4xl lg:text-[46px]">
                  Meja Payung &amp; Mebel Outdoor{" "}
                  <span className="italic text-[#A66E38]">Kayu Jati Solid</span>
                </h1>

                <p className="mt-4 text-sm leading-relaxed text-[#404A42] sm:text-[15.5px]">
                  Hadirkan suasana kafe alfresco, taman rumah, dan tepi kolam resort yang hangat.
                  Diproduksi langsung oleh pengrajin Jepara—tahan panas matahari tropis dan hujan
                  sepanjang tahun.
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#katalog-produk"
                    className="inline-flex items-center gap-2 rounded-full bg-[#163826] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#215238]"
                  >
                    <span>Jelajahi Katalog</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  <a
                    href={waConsult}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#163826]/15 bg-white px-6 py-3.5 text-sm font-bold text-[#163826] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1FAF53] hover:text-[#146C35]"
                  >
                    <span className="text-[#1FAF53]">{WA_ICON}</span>
                    <span>Konsultasi via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Bottom Floating Price Anchor (Desktop — points directly to the umbrellas in the photo) */}
            <div className="hidden justify-end lg:col-span-6 lg:flex">
              <Link
                href="/category/meja-payung-kafe"
                className="group inline-flex items-center gap-3.5 rounded-2xl border border-white/75 bg-white/90 px-4 py-3.5 shadow-xl backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#163826] text-[#E6B980]">
                  <Umbrella className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#163826]">
                    Paket Meja Payung Kafe &amp; Taman
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[#5C665E]">
                    Mulai <strong className="text-[#163826]">Rp 950.000</strong> • Opsi Sablon Logo
                  </div>
                </div>
                <span className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#EFE9DE] text-[#163826] transition-colors group-hover:bg-[#163826] group-hover:text-white">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Floating Frosted Glass Trust Strip (integrated cleanly into Hero) */}
        <div className="section-container relative z-10 pb-6 lg:pb-8">
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/75 bg-white/90 px-4 py-3.5 shadow-lg backdrop-blur-md lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E5DDD0] lg:rounded-full lg:px-6">
            {HERO_TRUST.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center justify-start gap-2.5 lg:justify-center lg:px-4"
              >
                <Icon className="h-4 w-4 shrink-0 text-[#A66E38]" />
                <span className="text-xs font-bold text-[#163826]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. KATEGORI PRODUK OUTDOOR (Clean Architectural Icon Grid — Symmetrical 4x2) */}
      <section className="border-b border-[#E5DDD0] bg-[#F4EFE6]/70 py-14 lg:py-18">
        <div className="section-container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#163826]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
                7 Kategori Outdoor
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-[#163826] sm:text-3xl">
                Pilih Furnitur Sesuai Kebutuhan Ruang Terbuka Anda
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5C665E]">
              Dari meja payung kafe, taman rumah, sunbed tepi kolam, hingga saung gazebo jati.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-white p-4 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-md sm:p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] text-[#163826] transition-colors duration-300 group-hover:border-[#163826] group-hover:bg-[#163826] group-hover:text-[#E6B980]">
                      <CategoryIcon slug={cat.slug} className="h-5 w-5" />
                    </div>
                    <span className="shrink-0 rounded-full bg-[#EFE9DE] px-2.5 py-1 text-[10.5px] font-bold text-[#875628]">
                      {cat.productCount} Produk
                    </span>
                  </div>

                  <h3 className="mt-4 font-sans text-sm font-bold leading-snug text-[#163826] transition-colors group-hover:text-[#A66E38] sm:text-[15.5px]">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C665E]">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 border-t border-[#F0EAE0] pt-3 text-xs font-bold text-[#163826]/80 transition-colors group-hover:text-[#A66E38]">
                  <span>Lihat koleksi</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}

            {/* 8th Balancing Action Card — Keeps 4x2 Desktop & 2x4 Mobile/Tablet Symmetrical */}
            <Link
              href="/products"
              className="group flex flex-col justify-between rounded-2xl border border-[#163826] bg-[#163826] p-4 text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#1E4A33] hover:shadow-lg sm:p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#E6B980] transition-transform duration-300 group-hover:scale-105">
                    <LayoutGrid className="h-5 w-5" />
                  </div>
                  <span className="shrink-0 rounded-full bg-white/12 px-2.5 py-1 text-[10.5px] font-bold text-[#E6B980]">
                    {activeProducts.length} Total
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-sm font-bold leading-snug text-white sm:text-[15.5px]">
                  Semua Koleksi Outdoor
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/75">
                  Filter lengkap berdasarkan harga, ukuran meja, atau cari model custom proyek Anda.
                </p>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 border-t border-white/15 pt-3 text-xs font-bold text-[#E6B980]">
                <span>Buka Katalog</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. KATALOG PRODUK PILIHAN (8 Produk Default + Filter Kategori + Tombol Lihat Semua 20) */}
      <HomeCatalogSection products={activeProducts} categories={categories} />

      {/* 4. 4 LANGKAH PEMESANAN & PENGIRIMAN KARGO */}
      <section className="border-t border-[#E5DDD0] bg-white py-14 lg:py-18">
        <div className="section-container">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
              Alur Pemesanan Transparan
            </span>
            <h2 className="mt-2.5 text-2xl font-bold text-[#163826] sm:text-3xl">
              Dari Workshop Jepara Langsung ke Lokasi Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-5 sm:p-6"
              >
                <span className="font-editorial text-2xl font-bold text-[#A66E38] sm:text-3xl">
                  {item.step}
                </span>
                <h3 className="mt-2.5 font-sans text-sm font-bold text-[#163826] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5C665E]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BANNER PROYEK KOMERSIAL B2B */}
      <section className="py-14 lg:py-18">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-3xl bg-[#163826] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6B980]">
                Proyek Komersial &amp; Pengadaan Kafe
              </span>
              <h2 className="text-2xl font-bold leading-tight text-white sm:text-4xl">
                Buka Kafe, Resto, Villa, atau Hotel? Dapatkan Harga Khusus Proyek!
              </h2>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                Kami siap menyuplai kebutuhan furniture outdoor skala besar dengan harga pabrik
                Jepara, opsi sablon logo brand pada kain payung, serta penjadwalan kargo tepat waktu.
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#E6B980]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Diskon Partai ≥ 5 Set
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Gratis Konsultasi Layout
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4" /> Bisa Faktur &amp; Invoice Proyek
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={waProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#A66E38] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#875628]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Minta Penawaran Proyek (WA)</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>Kunjungi Workshop Jepara</span>
                </Link>
              </div>
            </div>

            <div className="pointer-events-none absolute -right-12 -bottom-12 hidden opacity-10 lg:block">
              <Umbrella className="h-80 w-80 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. LOKASI WORKSHOP, SOSIAL MEDIA & OFFICIAL MARKETPLACE */}
      <ConnectAndLocationSection />

      {/* 7. BLOG / TIPS OUTDOOR */}
      <section className="border-t border-[#E5DDD0] py-14 lg:py-20">
        <div className="section-container">
          <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
                Edukasi &amp; Tips Outdoor
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-[#163826] sm:text-3xl">
                Panduan Menata &amp; Merawat Mebel Jati
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#163826] transition-colors hover:text-[#A66E38]"
            >
              <span>Lihat Semua Artikel</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {publishedPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DE]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 flex items-center gap-2.5 text-[11.5px] text-[#5C665E]">
                      <span className="font-bold uppercase tracking-wider text-[#A66E38]">
                        {post.category || "Tips Outdoor"}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime || "4 menit baca"}
                      </span>
                    </div>
                    <h3 className="line-clamp-2 font-sans text-base font-bold leading-snug text-[#163826] transition-colors group-hover:text-[#A66E38]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C665E]">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#F0EAE0] pt-3 text-xs font-bold text-[#163826]">
                    <span className="inline-flex items-center gap-1 font-medium text-[#5C665E]">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#A66E38]">
                      Baca <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
