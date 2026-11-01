import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/dummy-data";

export const metadata: Metadata = {
  title: "Blog & Artikel | LuxiWood",
  description: "Tips desain interior, cara merawat furniture, dan inspirasi untuk rumah impian Anda.",
};

export default function BlogPage() {
  const published = blogPosts.filter(b => b.isPublished);
  return (
    <div style={{ minHeight: "100vh" }}>
      <div style={{ background: "var(--color-primary)", padding: "60px 0" }}>
        <div className="section-container" style={{ textAlign: "center" }}>
          <span style={{ color: "var(--color-accent)", fontSize: "12px", fontWeight: "600", letterSpacing: "3px", textTransform: "uppercase" }}>Blog</span>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 4vw, 48px)", color: "white", marginTop: "12px", marginBottom: "12px" }}>Inspirasi & Tips</h1>
          <p style={{ color: "rgba(255,255,255,0.65)", fontSize: "16px" }}>Panduan dan inspirasi untuk rumah impian Anda</p>
        </div>
      </div>
      <div className="section-container" style={{ padding: "64px 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "32px" }}>
          {published.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <article className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                <div style={{ height: "220px", overflow: "hidden" }}>
                  <img src={post.coverImage} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }} />
                </div>
                <div style={{ padding: "24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ fontSize: "12px", color: "var(--color-text-muted)", marginBottom: "12px" }}>
                    {new Date(post.publishedAt).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}
                  </div>
                  <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "20px", color: "var(--color-primary)", marginBottom: "12px", lineHeight: "1.35", flex: 1 }}>{post.title}</h2>
                  <p style={{ fontSize: "14px", color: "var(--color-text-muted)", lineHeight: "1.7", marginBottom: "20px" }}>{post.excerpt}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--color-accent)", fontSize: "13px", fontWeight: "700" }}>
                    Baca Selengkapnya <ArrowRight size={14} />
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}