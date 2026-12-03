"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductImage } from "@/types";

export default function ProductGallery({
  images,
  productName,
}: {
  images: ProductImage[];
  productName: string;
}) {
  const [active, setActive] = useState(0);
  if (!images.length) return null;

  const prev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-3.5">
      {/* Main Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E5DDD0] bg-[#EFE9DE] shadow-sm">
        <img
          src={images[active].url}
          alt={images[active].alt || productName}
          className="h-full w-full object-cover transition-opacity duration-300"
        />

        {/* Image Counter */}
        <div className="absolute top-3.5 right-3.5 rounded-full bg-[#163826]/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          {active + 1} / {images.length}
        </div>

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Foto sebelumnya"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#163826] shadow-md transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Foto berikutnya"
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#163826] shadow-md transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Tampilkan foto ${i + 1}`}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                i === active
                  ? "border-[#A66E38] ring-2 ring-[#A66E38]/25"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={img.url}
                alt={img.alt || `${productName} ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
