export const runtime = 'edge';
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts } from "@/lib/dummy-data";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find(b => b.slug === slug);
  if (!post) return { title: "Artikel Tidak Ditemukan" };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find(b => b.slug === slug && b.isPublished);
  if (!post) notFound();

  const readTime = Math.ceil((post.content?.split(" ").length || 500) / 200);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: "380px", overflow: "hidden" }}>
        <img src={post.coverImage} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(26,26,46,0.72)" }} />
        <div className="section-container" style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 24px 48px" }}>
          <span style={{ display: "inline-block", color: "var(--color-accent)", fontSize: "12px", fontWeight: "600", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "16px" }}>Artikel</span>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(24px, 4vw, 40px)", fontWeight: "600", color: "white", lineHeight: "1.2", maxWidth: "800px" }}>
            {post.title}
          </h1>
          <div style={{ display: "flex", gap: "20px", marginTop: "16px", flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(255,255,255,0.65)", fontSize: "13px" }}>
              <Calendar size={13} />
              {new Date(post.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "rgba(255,255,255,0.65)", fontSize: "13px" }}>
              <Clock size={13} />
              {readTime} menit baca
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-container" style={{ padding: "56px 24px", maxWidth: "800px" }}>
        <p style={{ fontSize: "18px", color: "var(--color-text-muted)", lineHeight: "1.8", marginBottom: "32px", fontStyle: "italic", borderLeft: "3px solid var(--color-accent)", paddingLeft: "20px" }}>
          {post.excerpt}
        </p>
        <div style={{ fontSize: "15px", color: "var(--color-text)", lineHeight: "1.8" }}>
          <p style={{ marginBottom: "20px" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "var(--color-primary)", margin: "36px 0 16px" }}>Mengapa Penting?</h2>
          <p style={{ marginBottom: "20px" }}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <p style={{ marginBottom: "20px" }}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "24px", color: "var(--color-primary)", margin: "36px 0 16px" }}>Tips Praktis</h2>
          <p>
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.
          </p>
        </div>

        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--color-border)" }}>
          <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--color-accent)", fontWeight: "600", fontSize: "14px", textDecoration: "none" }}>
            <ArrowLeft size={16} /> Kembali ke Blog
          </Link>
        </div>
      </div>
    </div>
  );
}