import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User, PhoneCall, ChevronRight, CheckCircle2 } from "lucide-react";
import { blogPosts, getBlogPostBySlug } from "@/lib/dummy-data";
import { siteSettings } from "@/lib/settings";
import { buildCustomWALink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.filter((b) => b.isPublished).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.metaTitle || `${post.title} | PayungJati Jepara`,
    description: post.metaDescription || post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((b) => b.isPublished && b.slug !== post.slug).slice(0, 3);
  const waHref = buildCustomWALink(
    siteSettings.waNumber,
    `Halo Admin PayungJati Jepara, saya baru membaca artikel "${post.title}" dan ingin konsultasi kebutuhan furniture outdoor.`
  );

  return (
    <div className="min-h-screen bg-[#F9F6F0]">
      {/* Breadcrumb */}
      <div className="border-b border-[#E5DDD0] bg-white">
        <div className="section-container py-3.5">
          <nav className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-xs text-[#5C665E]">
            <Link href="/" className="hover:text-[#163826]">
              Beranda
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <Link href="/blog" className="hover:text-[#163826]">
              Tips Outdoor
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-semibold text-[#163826]">{post.title}</span>
          </nav>
        </div>
      </div>

      {/* Article Header */}
      <article className="section-container py-10 lg:py-14">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-[#5C665E]">
            <span className="rounded-full bg-[#EFE9DE] px-3 py-1 font-bold uppercase tracking-wider text-[#875628]">
              {post.category || "Tips Outdoor"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime || "4 menit baca"}
            </span>
            {post.author && (
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" />
                {post.author}
              </span>
            )}
          </div>

          <h1 className="text-3xl font-bold leading-tight text-[#163826] sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 border-l-4 border-[#A66E38] pl-4 text-base leading-relaxed text-[#5C665E] italic">
            {post.excerpt}
          </p>

          {/* Cover Image */}
          <div className="mt-8 aspect-[16/10] overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#EFE9DE] shadow-sm">
            <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
          </div>

          {/* Body Content */}
          <div className="mt-8 space-y-6 rounded-2xl border border-[#E5DDD0] bg-white p-6 text-[15px] leading-relaxed text-[#2C332D] sm:p-10">
            <p>{post.content}</p>

            {post.sections?.map((sec) => (
              <section key={sec.heading} className="space-y-3 pt-2">
                <h2 className="text-xl font-bold text-[#163826] sm:text-2xl">{sec.heading}</h2>
                {sec.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="space-y-2 rounded-xl bg-[#FAF7F2] p-4 text-sm">
                    {sec.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163826]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Consultation Box */}
          <div className="mt-8 rounded-2xl bg-[#163826] p-6 text-white sm:p-8">
            <h3 className="text-xl font-bold text-white">
              Butuh Rekomendasi Meja Payung atau Mebel Outdoor yang Tepat?
            </h3>
            <p className="mt-2 text-sm text-white/80">
              Diskusikan luas area, konsep kafe/taman, dan anggaran Anda bersama tim pengrajin kami
              secara gratis.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Konsultasi Gratis via WhatsApp</span>
              </a>
              <Link
                href="/products"
                className="inline-flex items-center rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Lihat 20 Produk Pilihan
              </Link>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-8 border-t border-[#E5DDD0] pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#163826] hover:text-[#A66E38]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Daftar Tips Outdoor</span>
            </Link>
          </div>
        </div>

        {/* More Articles */}
        {otherPosts.length > 0 && (
          <div className="mt-16 border-t border-[#E5DDD0] pt-12">
            <h2 className="mb-6 text-2xl font-bold text-[#163826]">Artikel Lainnya</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {otherPosts.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition hover:-translate-y-1 hover:border-[#A66E38]"
                >
                  <div className="aspect-[16/10] bg-[#EFE9DE]">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#A66E38]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 line-clamp-2 font-sans text-sm font-bold text-[#163826] group-hover:text-[#A66E38]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
