import { getLiveProducts, getLiveCategories } from "@/lib/repositories/store";
import ProductsCatalogClient from "@/components/product/ProductsCatalogClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Katalog Produk Outdoor Kayu Jati",
  description:
    "Jelajahi seluruh koleksi meja payung kafe, meja payung taman, sunbed kolam renang, kursi malas, ayunan, dan gazebo kayu jati Jepara.",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getLiveProducts({ includeInactive: false }),
    getLiveCategories(),
  ]);
  return <ProductsCatalogClient products={products} categories={categories} />;
}
