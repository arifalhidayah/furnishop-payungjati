"use client";
import { useState } from "react";
import { ProductImage } from "@/types";

export default function ProductGallery({ images, productName }: { images: ProductImage[], productName: string }) {
  const [active, setActive] = useState(0);
  if (!images.length) return null;
  return (
    <div>
      {/* Main image */}
      <div style={{ borderRadius: "16px", overflow: "hidden", aspectRatio: "4/3", background: "var(--color-bg-alt)", marginBottom: "16px", boxShadow: "var(--shadow-md)", position: "relative" }}>
        <img src={images[active].url} alt={images[active].alt || productName} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "opacity 0.3s ease" }} />
        <div style={{ position: "absolute", top: "16px", right: "16px", background: "rgba(255,255,255,0.9)", borderRadius: "8px", padding: "6px 10px", fontSize: "12px", fontWeight: "600", color: "var(--color-text-muted)" }}>
          {active + 1} / {images.length}
        </div>
      </div>
      {/* Thumbnails */}
      {images.length > 1 && (
        <div style={{
          display: "flex",
          gap: "10px",
          overflowX: "auto",
          paddingBottom: "4px",
          WebkitOverflowScrolling: "touch",
          scrollbarWidth: "none",
        }}>
          {images.map((img, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              width: "72px", height: "72px", borderRadius: "10px", overflow: "hidden", border: `2px solid ${i === active ? "var(--color-accent)" : "transparent"}`, cursor: "pointer", padding: 0, flexShrink: 0, transition: "var(--transition)"
            }}>
              <img src={img.url} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}