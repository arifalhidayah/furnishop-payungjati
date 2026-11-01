import { Product } from "@/types";
import { formatPrice } from "./utils";

export function buildWALink(product: Product, waNumber: string, template: string, productUrl: string): string {
  const message = template
    .replace("{name}", product.name)
    .replace("{price}", formatPrice(product.discountPrice ?? product.price))
    .replace("{url}", productUrl);
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_TEMPLATE = `Halo, saya tertarik dengan produk:
Produk : *{name}*
Harga  : {price}
Link   : {url}

Apakah produk ini tersedia? Terima kasih!`;
