import Link from "next/link";
import {
  Umbrella,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Calendar,
  Clock,
  LayoutGrid,
} from "lucide-react";
import {
  getLiveProducts,
  getLiveCategories,
  getLiveBlogPosts,
  getLiveSiteSettings,
} from "@/lib/repositories/store";
import { buildCustomWALink } from "@/lib/whatsapp";
import HeroInfoStrip from "@/components/home/HeroInfoStrip";
import HomeCatalogSection from "@/components/home/HomeCatalogSection";
import ConnectAndLocationSection from "@/components/home/ConnectAndLocationSection";
import CategoryIcon from "@/components/common/CategoryIcon";

export const dynamic = "force-dynamic";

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

export default async function HomePage() {
  const [activeProducts, categories, allPosts, settings] = await Promise.all([
    getLiveProducts({ includeInactive: false }),
    getLiveCategories(),
    getLiveBlogPosts(),
    getLiveSiteSettings(),
  ]);

  const publishedPosts = allPosts.slice(0, 3);
  const heroImageUrl = settings.heroBannerUrl || "/images/hero-alfresco.jpg";
  const heroImageAlt =
    settings.heroBannerAlt ||
    "Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara";

  const waProject = buildCustomWALink(
    settings.waNumber,
    "Halo Admin PayungJati Jepara, saya ingin meminta penawaran harga khusus proyek pengadaan furniture outdoor."
  );

  return (
    <div className="bg-[#F9F6F0]">
      <h1 className="sr-only">
        PayungJati Jepara — Produsen Meja Payung Kafe, Meja Payung Taman &amp; Furniture Outdoor
        Kayu Jati Solid
      </h1>

      {/* 1. PURE CLEAN HERO BANNER (Dynamic from D1/R2 — Editable in /admin/banners) */}
      <section aria-label="Banner Utama PayungJati Jepara" className="w-full bg-[#EFE9DE]">
        <div className="relative aspect-[16/10] max-h-[600px] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
          <img
            src={heroImageUrl}
            alt={heroImageAlt}
            className="h-full w-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. TRUST GUARANTEES, DIRECT CONTACT & OFFICIAL MARKETPLACES */}
      <HeroInfoStrip />

      {/* 3. KATEGORI PRODUK OUTDOOR */}
      <section className="border-b border-[#E5DDD0] bg-[#F4EFE6]/70 py-14 lg:py-18">
        <div className="section-container">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#163826]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
                {categories.length} Kategori Outdoor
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

      {/* 4. KATALOG PRODUK PILIHAN */}
      <HomeCatalogSection products={activeProducts} categories={categories} />

      {/* 5. 4 LANGKAH PEMESANAN & PENGIRIMAN KARGO */}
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

      {/* 6. BANNER PROYEK KOMERSIAL B2B */}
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

      {/* 7. LOKASI WORKSHOP, SOSIAL MEDIA & OFFICIAL MARKETPLACE */}
      <ConnectAndLocationSection />

      {/* 8. BLOG / TIPS OUTDOOR */}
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
