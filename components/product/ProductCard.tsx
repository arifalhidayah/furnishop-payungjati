"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Eye, Shield, Umbrella } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, discountPercent } from "@/lib/utils";
import { buildWALink } from "@/lib/whatsapp";
import { siteSettings } from "@/lib/settings";

interface Props { product: Product; }

const WA_ICON = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
  </svg>
);

export default function ProductCard({ product }: Props) {
  const primaryImage = product.images.find(i => i.isPrimary) ?? product.images[0];
  const discount = product.discountPrice ? discountPercent(product.price, product.discountPrice) : 0;

  const baseUrl = (siteSettings as any).siteUrl ?? "https://payungjati.com";
  const staticProductUrl = `${baseUrl}/products/${product.slug}`;
  const [waLink, setWaLink] = useState(
    buildWALink(product, siteSettings.waNumber, siteSettings.waTemplate, staticProductUrl)
  );

  useEffect(() => {
    const clientUrl = `${window.location.origin}/products/${product.slug}`;
    setWaLink(buildWALink(product, siteSettings.waNumber, siteSettings.waTemplate, clientUrl));
  }, [product]);

  return (
    <div className="tropica-card overflow-hidden flex flex-col justify-between group">
      <div>
        {/* Image Wrap */}
        <div className="relative aspect-[4/3] w-full bg-[#EAE4D9] overflow-hidden">
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            {discount > 0 && (
              <span className="bg-[#D87D38] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                Hemat {discount}%
              </span>
            )}
            {product.isFeatured && (
              <span className="bg-[#1F422F] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                <Umbrella size={12} /> Terpopuler
              </span>
            )}
          </div>

          <Link href={`/products/${product.slug}`}>
            <img
              src={primaryImage?.url ?? "https://payungjati.com/wp-content/uploads/2021/06/UD004-scaled.jpg"}
              alt={primaryImage?.alt ?? product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="bg-white/95 text-[#1F422F] text-xs font-semibold px-4 py-2 rounded-full shadow-md flex items-center gap-1.5">
                <Eye size={14} /> Lihat Detail Produk
              </span>
            </div>
          </Link>
        </div>

        {/* Content */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#9E6C3B] uppercase tracking-wider">
            <span>{product.categoryName}</span>
            <span className="text-[#6B756D] font-normal lowercase">{product.specs.dimensions ? product.specs.dimensions.split(',')[0] : 'Jati Solid'}</span>
          </div>

          <Link href={`/products/${product.slug}`} className="block">
            <h3 className="font-bold text-base text-[#1A1D1A] group-hover:text-[#1F422F] transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          {/* Quick specs pill */}
          <div className="pt-1 flex items-center gap-2 text-xs text-[#6B756D]">
            <span className="inline-flex items-center gap-1 bg-[#F5EFE6] text-[#6B5038] px-2 py-0.5 rounded font-medium text-[11px]">
              <Shield size={11} /> Kayu Jati Tahan Cuaca
            </span>
          </div>
        </div>
      </div>

      {/* Price & Action */}
      <div className="p-4 pt-0 space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-[#1F422F]">
            {formatPrice(product.discountPrice ?? product.price)}
          </span>
          {product.discountPrice && (
            <span className="text-xs text-[#9CA3AF] line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-3 bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all hover:shadow"
        >
          {WA_ICON}
          <span>Pesan / Tanya via WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
