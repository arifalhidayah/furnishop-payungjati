"use client";
import { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, ExternalLink, ToggleLeft, ToggleRight, Plus } from "lucide-react";
import { blogPosts as initialPosts } from "@/lib/dummy-data";
import toast from "react-hot-toast";

export default function AdminBlog() {
  const [posts, setPosts] = useState(initialPosts);

  const togglePublish = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublished: !p.isPublished } : p))
    );
    toast.success("Status publikasi artikel diperbarui");
  };

  return (
    <div className="admin-page-container mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-[#163826] sm:text-3xl">
            Tips Outdoor &amp; Artikel SEO
          </h1>
          <p className="mt-1 text-sm text-[#5C665E]">
            {posts.filter((p) => p.isPublished).length} dari {posts.length} artikel aktif tayang di
            halaman Tips Outdoor
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            toast("Editor artikel penuh akan tersimpan otomatis saat Cloudflare D1 aktif")
          }
          className="btn-accent self-start text-xs sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Tulis Artikel Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {posts.map((post) => (
          <div
            key={post.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs"
          >
            <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#F0EAE0] bg-[#EFE9DE]">
              <img
                src={post.coverImage}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2.5 text-xs text-[#5C665E]">
                  <span className="rounded-full bg-[#EFE9DE] px-2.5 py-0.5 text-[11px] font-bold text-[#875628]">
                    {post.category || "Tips Outdoor"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(post.publishedAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime || "4 menit baca"}
                  </span>
                </div>
                <h2 className="font-sans text-base font-bold leading-snug text-[#163826]">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5C665E]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#F0EAE0] pt-3.5">
                <button
                  type="button"
                  onClick={() => togglePublish(post.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    post.isPublished
                      ? "bg-[#1FAF53]/12 text-[#146C35]"
                      : "bg-[#F4EFE6] text-[#5C665E]"
                  }`}
                >
                  {post.isPublished ? (
                    <ToggleRight className="h-4 w-4" />
                  ) : (
                    <ToggleLeft className="h-4 w-4" />
                  )}
                  <span>{post.isPublished ? "Published" : "Draft"}</span>
                </button>

                <Link
                  href={`/blog/${post.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#163826] hover:text-[#A66E38]"
                >
                  <span>Baca Artikel</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
