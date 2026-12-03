import Link from "next/link";
import {
  Package,
  Tag,
  FileText,
  Eye,
  TrendingUp,
  Plus,
  Settings,
  ExternalLink,
  MessageSquare,
  Cloud,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { products, categories, blogPosts } from "@/lib/dummy-data";
import { siteSettings } from "@/lib/settings";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboard() {
  const activeProducts = products.filter((p) => p.isActive).length;
  const featuredProducts = products.filter((p) => p.isFeatured).length;
  const totalViews = products.reduce((sum, p) => sum + (p.views || 0), 0);
  const publishedPosts = blogPosts.filter((b) => b.isPublished).length;

  const stats = [
    {
      icon: Package,
      label: "Total Produk",
      value: products.length,
      sub: `${activeProducts} aktif • ${featuredProducts} unggulan`,
      tone: "bg-[#163826]/10 text-[#163826]",
    },
    {
      icon: Tag,
      label: "Kategori Outdoor",
      value: categories.length,
      sub: "Semua kategori aktif",
      tone: "bg-[#A66E38]/12 text-[#875628]",
    },
    {
      icon: FileText,
      label: "Artikel Tips Outdoor",
      value: blogPosts.length,
      sub: `${publishedPosts} dipublikasikan`,
      tone: "bg-[#1FAF53]/12 text-[#146C35]",
    },
    {
      icon: Eye,
      label: "Total Tayangan",
      value: `${(totalViews / 1000).toFixed(1)}K`,
      sub: "Akumulasi semua katalog",
      tone: "bg-[#EFE9DE] text-[#163826]",
    },
  ];

  const topProducts = [...products]
    .filter((p) => p.isActive)
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-8">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#163826]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
            Panel Pengelola Toko
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#163826] sm:text-3xl">
            Dashboard PayungJati Jepara
          </h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Kelola katalog 20 produk outdoor, kategori, artikel tips, lokasi Google Maps, dan kanal
            marketplace resmi Anda.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/admin/products/new" className="btn-accent text-xs">
            <Plus className="h-4 w-4" />
            <span>Tambah Produk</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DDD0] bg-white px-4 py-2.5 text-xs font-bold text-[#163826] transition hover:border-[#163826]"
          >
            <span>Lihat Toko</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, sub, tone }) => (
          <div
            key={label}
            className="flex items-start gap-4 rounded-2xl border border-[#E5DDD0] bg-white p-5 shadow-2xs"
          >
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-2xl font-extrabold leading-none text-[#163826]">{value}</div>
              <div className="mt-1.5 text-xs font-bold text-[#181C19]">{label}</div>
              <div className="mt-0.5 text-[11px] text-[#5C665E]">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main 2-Col Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Top Products */}
        <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs lg:col-span-7">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-sans text-base font-bold text-[#163826]">
              <TrendingUp className="h-4 w-4 text-[#A66E38]" />
              <span>5 Produk Paling Banyak Dilihat</span>
            </h2>
            <Link
              href="/admin/products"
              className="text-xs font-bold text-[#A66E38] hover:text-[#163826]"
            >
              Kelola Semua →
            </Link>
          </div>

          <div className="divide-y divide-[#F0EAE0]">
            {topProducts.map((p, idx) => (
              <div key={p.id} className="flex items-center gap-3.5 py-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAF7F2] text-xs font-bold text-[#A66E38]">
                  {idx + 1}
                </span>
                <img
                  src={p.images[0]?.url}
                  alt={p.name}
                  className="h-11 w-14 shrink-0 rounded-lg border border-[#E5DDD0] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${p.slug}`}
                    target="_blank"
                    className="block truncate text-sm font-bold text-[#163826] hover:text-[#A66E38]"
                  >
                    {p.name}
                  </Link>
                  <div className="mt-0.5 flex items-center gap-2 text-[11.5px] text-[#5C665E]">
                    <span>{p.categoryName}</span>
                    <span>•</span>
                    <span>{p.views} views</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-sm font-extrabold text-[#163826]">
                    {formatPrice(p.discountPrice ?? p.price)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Quick Actions + Cloudflare Readiness */}
        <div className="space-y-6 lg:col-span-5">
          {/* Quick Actions */}
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="mb-4 font-sans text-base font-bold text-[#163826]">Aksi Cepat</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { label: "Tambah Produk Outdoor", href: "/admin/products/new", icon: Plus },
                { label: "Kelola 7 Kategori", href: "/admin/categories", icon: Tag },
                { label: "Pantau Inquiry WhatsApp", href: "/admin/orders", icon: MessageSquare },
                { label: "Atur Lokasi Maps & Sosmed", href: "/admin/settings", icon: Settings },
              ].map(({ label, href, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-4 py-3 text-xs font-bold text-[#163826] transition hover:border-[#A66E38] hover:bg-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#A66E38] shadow-2xs">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Cloudflare Stack & Workshop Status Card */}
          <div className="rounded-2xl bg-[#163826] p-6 text-white shadow-sm">
            <div className="flex items-center gap-2.5">
              <Cloud className="h-5 w-5 text-[#E6B980]" />
              <h2 className="font-sans text-sm font-bold text-white">
                Status Arsitektur Full Cloudflare
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              Skema database D1, seed 20 produk, dan script migrasi foto R2 sudah siap di repositori.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-white/85">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#5EE88E]" />
                <span>Skema D1 (`cloudflare/d1/schema.sql`) siap</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#5EE88E]" />
                <span>Seed 20 produk (`cloudflare/d1/seed.sql`) siap</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#5EE88E]" />
                <span>Migrasi foto R2 (`scripts/migrate-images-to-r2.mjs`) siap</span>
              </li>
            </ul>
            <a
              href={siteSettings.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#E6B980] hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Cek Pin Workshop di Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
