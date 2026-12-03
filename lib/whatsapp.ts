import { Product } from "@/types";
import { formatPrice } from "./utils";

export function buildWALink(
  product: Product,
  waNumber: string,
  template: string,
  productUrl: string
): string {
  const message = template
    .replace("{name}", product.name)
    .replace("{price}", formatPrice(product.discountPrice ?? product.price))
    .replace("{url}", productUrl);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCustomWALink(waNumber: string, message: string): string {
  const cleanNumber = waNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_TEMPLATE = `Halo Admin PayungJati Jepara, saya tertarik dengan produk:
Produk : *{name}*
Harga  : {price}
Link   : {url}

Apakah produk ini tersedia? Terima kasih!`;
