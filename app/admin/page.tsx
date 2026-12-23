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
  Image as ImageIcon,
  Cloud,
  CheckCircle2,
  AlertTriangle,
  MapPin,
} from "lucide-react";
import {
  getLiveProducts,
  getLiveCategories,
  getLiveBlogPosts,
  getLiveSiteSettings,
} from "@/lib/repositories/store";
import { getAppCloudflareEnv } from "@/lib/cloudflare";
import { resolveAdminPassword, resolveSessionSecret } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [products, categories, blogPosts, settings, env] = await Promise.all([
    getLiveProducts({ includeInactive: true }),
    getLiveCategories(),
    getLiveBlogPosts(),
    getLiveSiteSettings(),
    getAppCloudflareEnv(),
  ]);

  const hasD1 = Boolean(env.DB);
  const hasR2 = Boolean(env.MEDIA_BUCKET);
  const isProductionRuntime = hasD1 || process.env.NODE_ENV === "production";
  const { isConfigured, isDefault } = resolveAdminPassword(env.ADMIN_PASSWORD, {
    isProductionRuntime,
  });
  const { isDedicatedSecret } = resolveSessionSecret(env.SESSION_SECRET, env.ADMIN_PASSWORD, {
    isProductionRuntime,
  });
  const hasStrongAuth = isConfigured && !isDefault && isDedicatedSecret;

  const activeProducts = products.filter((p) => p.isActive).length;
  const featuredProducts = products.filter((p) => p.isFeatured).length;
  const totalViews = products.reduce((sum, p) => sum + (p.views || 0), 0);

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
      sub: "Semua dipublikasikan",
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#163826]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#163826]">
            Panel Pengelola Toko
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#163826] sm:text-3xl">
            Dashboard PayungJati Jepara
          </h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            Kelola katalog produk, foto &amp; video, gambar Hero Banner, lokasi Maps, dan kanal
            resmi yang sinkron di semua perangkat.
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

      {!hasStrongAuth && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <strong className="font-bold">Rekomendasi Keamanan:</strong> Pastikan Anda menambahkan
            Secret{" "}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">ADMIN_PASSWORD</code>{" "}
            dan{" "}
            <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">SESSION_SECRET</code>{" "}
            di <strong>Cloudflare Dashboard → Workers → Settings → Variables and Secrets</strong>.
          </div>
        </div>
      )}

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
                  src={p.images[0]?.url || "/images/hero-alfresco.jpg"}
                  alt={p.name}
                  className="h-11 w-14 shrink-0 rounded-lg border border-[#E5DDD0] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/products/${p.id}/edit`}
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

        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="mb-4 font-sans text-base font-bold text-[#163826]">Aksi Cepat</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { label: "Tambah Produk + Foto/Video", href: "/admin/products/new", icon: Plus },
                { label: "Ganti Gambar Hero Banner", href: "/admin/banners", icon: ImageIcon },
                { label: "Edit Sosmed, Maps & Marketplace", href: "/admin/settings", icon: Settings },
                { label: "Kelola 7 Kategori Outdoor", href: "/admin/categories", icon: Tag },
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

          <div className="rounded-2xl bg-[#163826] p-6 text-white shadow-sm">
            <div className="flex items-center gap-2.5">
              <Cloud className="h-5 w-5 text-[#E6B980]" />
              <h2 className="font-sans text-sm font-bold text-white">
                Status Koneksi Full Cloudflare
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-white/90">
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={`h-4 w-4 ${hasD1 ? "text-[#5EE88E]" : "text-amber-300"}`}
                />
                <span>
                  Database D1 (<code>payungjati-db</code>):{" "}
                  <strong>{hasD1 ? "Terhubung Aktif" : "Mode Lokal (Fallback)"}</strong>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={`h-4 w-4 ${hasR2 ? "text-[#5EE88E]" : "text-amber-300"}`}
                />
                <span>
                  Storage R2 (<code>payungjati-media</code>):{" "}
                  <strong>{hasR2 ? "Terhubung Aktif" : "Menunggu Bucket R2"}</strong>
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2
                  className={`h-4 w-4 ${hasStrongAuth ? "text-[#5EE88E]" : "text-amber-300"}`}
                />
                <span>
                  Keamanan Login + Anti Brute-Force:{" "}
                  <strong>{hasStrongAuth ? "Aktif Penuh (Secrets)" : "Perlu Set Secrets"}</strong>
                </span>
              </li>
            </ul>
            <a
              href={settings.mapsUrl}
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
