import Link from "next/link";
import {
  ShieldCheck,
  Umbrella,
  Truck,
  Award,
  ArrowRight,
  Coffee,
  TreePine,
  Waves,
  Home,
  PhoneCall,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { products, categories, blogPosts } from "@/lib/dummy-data";
import { siteSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";
import HomeCatalogSection from "@/components/home/HomeCatalogSection";
import ConnectAndLocationSection from "@/components/home/ConnectAndLocationSection";

export const metadata = {
  title: "PayungJati Jepara — Produsen Meja Payung Kafe & Furniture Outdoor Jati",
  description:
    "Produsen langsung meja payung kafe, meja payung taman, sunbed kolam renang, kursi pantai, ayunan, dan gazebo kayu jati solid Jepara. Tahan cuaca & kirim seluruh Indonesia.",
};

const SEGMENTS = [
  {
    title: "Kafe & Kedai Kopi",
    desc: "Set meja payung tahan panas & hujan, bisa custom sablon logo brand.",
    href: "/category/meja-payung-kafe",
    icon: Coffee,
  },
  {
    title: "Taman & Teras Rumah",
    desc: "Payung taman, meja bundar, dan kursi santai untuk halaman keluarga.",
    href: "/category/meja-payung-taman",
    icon: TreePine,
  },
  {
    title: "Kolam Renang & Resort",
    desc: "Sunbed & lounger jati multi-reclining dengan jok busa waterproof.",
    href: "/category/sunbed-lounger-kolam",
    icon: Waves,
  },
  {
    title: "Villa & Saung Gazebo",
    desc: "Ayunan jati atap kanvas serta gazebo 2x2m untuk lanskap properti.",
    href: "/category/gazebo-tenda-taman",
    icon: Home,
  },
];

const ORDER_STEPS = [
  {
    step: "01",
    title: "Pilih Produk & Konsultasi",
    desc: "Tentukan model meja, ukuran payung, warna kain, atau kebutuhan sablon logo via WhatsApp.",
  },
  {
    step: "02",
    title: "Produksi & Finishing Jepara",
    desc: "Dikerjakan pengrajin berpengalaman menggunakan kayu jati solid kering oven & kain tahan air.",
  },
  {
    step: "03",
    title: "Quality Control & Foto Bukti",
    desc: "Sebelum dikirim, kami kirimkan foto & video real unit pesanan Anda untuk pengecekan akhir.",
  },
  {
    step: "04",
    title: "Kirim Aman Se-Indonesia",
    desc: "Dikirim via ekspedisi truk kargo khusus mebel Jepara dengan packing aman sampai tujuan.",
  },
];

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
      {/* HERO SECTION: Clean Editorial Split Layout */}
      <section className="relative overflow-hidden border-b border-[#E5DDD0] bg-gradient-to-b from-[#F4EFE6] to-[#F9F6F0] py-12 lg:py-20">
        <div className="section-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A66E38]/30 bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-[#875628] shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-[#A66E38]" />
                <span>Produsen Langsung Jepara • Kayu Jati Tahan Cuaca</span>
              </div>

              <h1 className="text-4xl font-bold leading-[1.12] text-[#163826] sm:text-5xl lg:text-[54px]">
                Meja Payung Kafe &amp; Mebel Outdoor{" "}
                <span className="italic text-[#A66E38]">Kayu Jati Solid</span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#5C665E] sm:text-lg">
                Hadirkan suasana alfresco kafe, taman rumah, dan tepi kolam resort yang elegan.
                Diproduksi langsung oleh pengrajin ahli Jepara—kokoh menahan panas matahari tropis
                dan hujan sepanjang tahun.
              </p>

              {/* CTA Pair */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#katalog-produk"
                  className="inline-flex items-center gap-2 rounded-full bg-[#163826] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#215238]"
                >
                  <span>Jelajahi 20 Produk</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={waConsult}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1FAF53] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#178A41]"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Konsultasi via WhatsApp</span>
                </a>
              </div>

              {/* Micro Metrics */}
              <div className="grid grid-cols-3 gap-4 border-t border-[#E5DDD0] pt-6">
                <div>
                  <div className="font-editorial text-2xl font-bold text-[#163826] sm:text-3xl">
                    80+
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#5C665E]">
                    Model Outdoor Jati
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-2xl font-bold text-[#163826] sm:text-3xl">
                    100%
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#5C665E]">
                    Kayu Jati Asli TPK
                  </div>
                </div>
                <div>
                  <div className="font-editorial text-2xl font-bold text-[#163826] sm:text-3xl">
                    34+
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#5C665E]">
                    Provinsi Pengiriman
                  </div>
                </div>
              </div>
            </div>

            {/* Right Clean Visual Frame */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-xl lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#E5DDD0] bg-[#EFE9DE] shadow-xl">
                  <img
                    src="/images/hero-alfresco.jpg"
                    alt="Suasana area outdoor kafe dan taman dengan furniture kayu jati"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F261A]/65 via-transparent to-transparent" />

                  {/* Clean Floating Highlight Card */}
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-white/95 p-4 shadow-lg backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#163826] text-[#E6B980]">
                          <Umbrella className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#163826] sm:text-sm">
                            Paket Lengkap Meja Payung Kafe
                          </div>
                          <div className="text-[11.5px] text-[#5C665E]">
                            Mulai Rp 950.000 • Opsi Sablon Logo &amp; Custom Warna Kain
                          </div>
                        </div>
                      </div>
                      <Link
                        href="/category/meja-payung-kafe"
                        className="inline-flex items-center gap-1 rounded-full bg-[#EFE9DE] px-3.5 py-1.5 text-xs font-bold text-[#163826] transition-colors hover:bg-[#163826] hover:text-white"
                      >
                        <span>Lihat Paket</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST GUARANTEE BAR */}
      <section className="py-10 lg:py-12">
        <div className="section-container">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Kayu Jati Solid Pilihan",
                desc: "Konstruksi kering oven kokoh, anti-rayap, dan tahan cuaca ekstrem.",
              },
              {
                icon: Umbrella,
                title: "Kain Tahan Air & UV",
                desc: "Tersedia kain parasut, drill kanvas, hingga sunproof anti-pudar.",
              },
              {
                icon: Award,
                title: "Harga Langsung Pengrajin",
                desc: "Diproduksi di sentral mebel Jepara, hemat tanpa perantara showroom.",
              },
              {
                icon: Truck,
                title: "Kargo Mebel Se-Indonesia",
                desc: "Pengiriman aman menjangkau Jawa, Bali, Sumatra, Kalimantan & Sulawesi.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs transition-all hover:border-[#A66E38]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#163826]/8 text-[#163826]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-bold text-[#163826]">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C665E]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUICK SEGMENT SELECTOR */}
      <section className="py-10 lg:py-14">
        <div className="section-container">
          <div className="mb-8 max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
              Solusi Sesuai Kebutuhan Ruang
            </span>
            <h2 className="mt-3 text-2xl font-bold text-[#163826] sm:text-3xl">
              Dirancang Khusus untuk Area Terbuka Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEGMENTS.map(({ title, desc, href, icon: Icon }) => (
              <Link
                key={title}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs transition-all hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-md"
              >
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFE9DE] text-[#A66E38] transition-colors group-hover:bg-[#163826] group-hover:text-[#E6B980]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-[#163826]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C665E]">{desc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#A66E38] group-hover:text-[#163826]">
                  <span>Lihat Koleksi</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SHOWCASE (Clean Card Body Below Photo — No Text Over Watermark!) */}
      <section className="border-y border-[#E5DDD0] bg-[#F4EFE6]/70 py-16 lg:py-20">
        <div className="section-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#163826]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
                7 Kategori Outdoor
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
                Kategori Produk PayungJati
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#5C665E]">
              Telusuri kategori berdasarkan fungsi—mulai dari set meja payung kafe hingga saung
              gazebo taman.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFE9DE]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-sans text-base font-bold text-[#163826] transition-colors group-hover:text-[#A66E38]">
                        {cat.name}
                      </h3>
                      <span className="shrink-0 rounded-full bg-[#EFE9DE] px-2.5 py-0.5 text-[11px] font-bold text-[#875628]">
                        {cat.productCount}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C665E]">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 20 PRODUCTS CATALOG */}
      <HomeCatalogSection products={activeProducts} categories={categories} />

      {/* 4-STEP ORDERING PROCESS */}
      <section className="border-t border-[#E5DDD0] bg-white py-16 lg:py-20">
        <div className="section-container">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
              Cara Pemesanan Mudah
            </span>
            <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
              Dari Workshop Jepara Langsung ke Lokasi Anda
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ORDER_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-6"
              >
                <span className="font-editorial text-3xl font-bold text-[#A66E38]">
                  {item.step}
                </span>
                <h3 className="mt-3 font-sans text-base font-bold text-[#163826]">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C665E]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B COMMERCIAL CALLOUT BANNER */}
      <section className="py-14 lg:py-20">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-3xl bg-[#163826] px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6B980]">
                Proyek Komersial &amp; Pengadaan Kafe
              </span>
              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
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

      {/* LOKASI WORKSHOP, SOSIAL MEDIA & OFFICIAL MARKETPLACE */}
      <ConnectAndLocationSection />

      {/* BLOG / TIPS OUTDOOR */}
      <section className="border-t border-[#E5DDD0] py-16 lg:py-20">
        <div className="section-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#163826]/8 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
                Edukasi &amp; Tips Outdoor
              </span>
              <h2 className="mt-3 text-3xl font-bold text-[#163826] sm:text-4xl">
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
                    <div className="mb-2.5 flex items-center gap-3 text-[11.5px] text-[#5C665E]">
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
