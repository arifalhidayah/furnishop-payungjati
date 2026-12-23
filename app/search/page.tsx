import { getLiveProducts, getLiveCategories } from "@/lib/repositories/store";
import SearchClient from "@/components/product/SearchClient";

export const dynamic = "force-dynamic";

export default async function SearchPage() {
  const [products, categories] = await Promise.all([
    getLiveProducts({ includeInactive: false }),
    getLiveCategories(),
  ]);
  return <SearchClient products={products} categories={categories} />;
}
