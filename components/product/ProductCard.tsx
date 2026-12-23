"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, discountPercent } from "@/lib/utils";
import { buildWALink } from "@/lib/whatsapp";
import { useSiteSettings } from "@/components/providers/SiteSettingsProvider";

interface Props {
  product: Product;
}

const WA_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z" />
  </svg>
);

export default function ProductCard({ product }: Props) {
  const { settings } = useSiteSettings();
  const primaryImage = product.images.find((i) => i.isPrimary) ?? product.images[0];
  const hasVideo = Boolean(product.videos && product.videos.length > 0);
  const discount = product.discountPrice
    ? discountPercent(product.price, product.discountPrice)
    : 0;

  const [origin, setOrigin] = useState(settings.siteUrl ?? "https://payungjati.com");
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const waLink = buildWALink(
    product,
    settings.waNumber,
    settings.waTemplate,
    `${origin}/products/${product.slug}`
  );

  const shortDimension = product.specs.dimensions
    ? product.specs.dimensions.split(",")[0]
    : "Jati Solid";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#A66E38] hover:shadow-lg">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-[#F0EAE0] bg-[#EFE9DE]"
      >
        <img
          src={
            primaryImage?.url ??
            "https://payungjati.com/wp-content/uploads/2021/06/Image_1615294268059.png"
          }
          alt={primaryImage?.alt ?? product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {discount > 0 ? (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#C86428] px-2.5 py-1 text-[10.5px] font-bold tracking-wide text-white shadow-xs">
            Hemat {discount}%
          </span>
        ) : product.isFeatured ? (
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#163826]/90 px-2.5 py-1 text-[10.5px] font-semibold text-[#F9F6F0] backdrop-blur-xs">
            Terpopuler
          </span>
        ) : null}

        {hasVideo && (
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#163826]/85 px-2.5 py-1 text-[10.5px] font-bold text-white backdrop-blur-xs">
            <Play className="h-3 w-3 fill-white" />
            <span>Video</span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="truncate text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#A66E38]">
              {product.categoryName}
            </span>
            <span className="shrink-0 rounded-md bg-[#F9F6F0] px-2 py-0.5 text-[11px] font-medium text-[#5C665E]">
              {shortDimension}
            </span>
          </div>

          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="line-clamp-2 min-h-[2.65rem] font-sans text-[15px] font-bold leading-snug text-[#163826] transition-colors group-hover:text-[#A66E38]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-1 text-xs text-[#5C665E]">
            {product.shortDescription || product.specs.material}
          </p>
        </div>

        <div className="mt-4 border-t border-[#F0EAE0] pt-3.5">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-lg font-extrabold tracking-tight text-[#163826]">
              {formatPrice(product.discountPrice ?? product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-xs text-[#8C968E] line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#1FAF53]/30 bg-[#1FAF53]/10 px-3 py-2.5 text-xs font-bold text-[#146C35] transition-all hover:border-[#1FAF53] hover:bg-[#1FAF53] hover:text-white"
            >
              {WA_ICON}
              <span>Pesan via WA</span>
            </a>
            <Link
              href={`/products/${product.slug}`}
              aria-label={`Lihat detail ${product.name}`}
              title="Lihat Detail Produk"
              className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] text-[#163826] transition-colors hover:border-[#163826] hover:bg-[#163826] hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
