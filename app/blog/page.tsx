import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, ChevronRight } from "lucide-react";
import { blogPosts } from "@/lib/dummy-data";

export const metadata: Metadata = {
  title: "Tips Outdoor & Perawatan Mebel Jati | PayungJati Jepara",
  description:
    "Artikel panduan menata kafe outdoor, memilih kain payung tahan air, merawat kayu jati luar ruangan, dan memilih sunbed kolam renang.",
};

export default function BlogPage() {
  const published = blogPosts.filter((b) => b.isPublished);
  const [featured, ...rest] = published;

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Header */}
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
            <span className="font-semibold text-white">Tips Outdoor</span>
          </nav>
          <span className="inline-flex items-center rounded-full bg-white/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E6B980]">
            Edukasi &amp; Inspirasi
          </span>
          <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">
            Tips Menata Ruang Outdoor &amp; Perawatan Jati
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/80 sm:text-base">
            Panduan praktis dari pengrajin Jepara untuk pemilik kafe, resto, villa, dan taman rumah.
          </p>
        </div>
      </div>

      <div className="section-container space-y-10 py-10 lg:py-14">
        {/* Featured Lead Article */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-xs transition-all hover:border-[#A66E38] hover:shadow-lg lg:grid-cols-12"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFE9DE] lg:col-span-6 lg:aspect-auto">
              <img
                src={featured.coverImage}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#5C665E]">
                <span className="rounded-full bg-[#EFE9DE] px-3 py-1 font-bold uppercase tracking-wider text-[#875628]">
                  {featured.category || "Artikel Pilihan"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {new Date(featured.publishedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {featured.readTime || "4 menit baca"}
                </span>
              </div>
              <h2 className="text-2xl font-bold leading-snug text-[#163826] transition-colors group-hover:text-[#A66E38] sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C665E]">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#163826] group-hover:text-[#A66E38]">
                <span>Baca Artikel Lengkap</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        )}

        {/* Rest Articles Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-all hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-md"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EFE9DE]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="mb-2.5 flex items-center gap-2.5 text-[11.5px] text-[#5C665E]">
                    <span className="font-bold uppercase tracking-wider text-[#A66E38]">
                      {post.category || "Tips Outdoor"}
                    </span>
                    <span>•</span>
                    <span>{post.readTime || "4 menit baca"}</span>
                  </div>
                  <h3 className="line-clamp-2 font-sans text-base font-bold leading-snug text-[#163826] transition-colors group-hover:text-[#A66E38]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5C665E]">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#F0EAE0] pt-3.5 text-xs">
                  <span className="text-[#5C665E]">
                    {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#A66E38]">
                    Baca <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
