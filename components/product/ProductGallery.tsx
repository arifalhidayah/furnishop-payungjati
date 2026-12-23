"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Film } from "lucide-react";
import { ProductImage, ProductVideo } from "@/types";

type MediaSlide =
  | { kind: "image"; url: string; alt: string }
  | { kind: "video"; url: string; videoType: "upload" | "youtube"; title: string; poster?: string };

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const u = new URL(rawUrl);
    let id = "";
    if (u.hostname.includes("youtu.be")) {
      id = u.pathname.replace(/^\//, "").split("/")[0];
    } else if (u.pathname.startsWith("/shorts/")) {
      id = u.pathname.split("/")[2] || "";
    } else if (u.pathname.startsWith("/embed/")) {
      id = u.pathname.split("/")[2] || "";
    } else {
      id = u.searchParams.get("v") || "";
    }
    return id ? `https://www.youtube.com/embed/${id}?rel=0` : null;
  } catch {
    return null;
  }
}

export default function ProductGallery({
  images,
  videos = [],
  productName,
}: {
  images: ProductImage[];
  videos?: ProductVideo[];
  productName: string;
}) {
  const slides: MediaSlide[] = [
    ...(images || []).map((img, i) => ({
      kind: "image" as const,
      url: img.url,
      alt: img.alt || `${productName} ${i + 1}`,
    })),
    ...(videos || [])
      .filter((v) => v && v.url)
      .map((v, i) => ({
        kind: "video" as const,
        url: v.url,
        videoType: v.type === "youtube" ? ("youtube" as const) : ("upload" as const),
        title: v.title || `Video ${productName} ${i + 1}`,
        poster: v.poster || images[0]?.url,
      })),
  ];

  const [active, setActive] = useState(0);
  if (!slides.length) return null;

  const current = slides[Math.min(active, slides.length - 1)];
  const prev = () => setActive((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setActive((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-3.5">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#161B17] shadow-sm">
        {current.kind === "image" ? (
          <img
            src={current.url}
            alt={current.alt}
            className="h-full w-full bg-[#EFE9DE] object-cover transition-opacity duration-300"
          />
        ) : current.videoType === "youtube" ? (
          (() => {
            const embed = getYouTubeEmbedUrl(current.url);
            return embed ? (
              <iframe
                src={embed}
                title={current.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-center text-sm text-white/80">
                <a
                  href={current.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  Tonton Video Produk
                </a>
              </div>
            );
          })()
        ) : (
          <video
            key={current.url}
            src={current.url}
            poster={current.poster}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full bg-black object-contain"
          />
        )}

        <div className="pointer-events-none absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#163826]/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          {current.kind === "video" && <Film className="h-3.5 w-3.5 text-[#E6B980]" />}
          <span>
            {active + 1} / {slides.length}
          </span>
        </div>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Media sebelumnya"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#163826] shadow-md transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Media berikutnya"
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#163826] shadow-md transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {slides.map((slide, i) => (
            <button
              key={`${slide.kind}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={slide.kind === "video" ? `Putar video ${i + 1}` : `Tampilkan foto ${i + 1}`}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === active
                  ? "border-[#A66E38] ring-2 ring-[#A66E38]/25"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              {slide.kind === "image" ? (
                <img src={slide.url} alt={slide.alt} className="h-full w-full object-cover" />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center bg-[#163826] text-white">
                  {slide.poster && (
                    <img
                      src={slide.poster}
                      alt={slide.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-45"
                    />
                  )}
                  <div className="relative z-10 flex flex-col items-center gap-0.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A66E38] text-white shadow-sm">
                      <Play className="h-3.5 w-3.5 fill-white" />
                    </span>
                    <span className="text-[10px] font-bold tracking-wide text-white">Video</span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
