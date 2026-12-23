import { getLiveCategories } from "@/lib/repositories/store";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProductPage() {
  const categories = await getLiveCategories();
  return <ProductForm mode="create" categories={categories} />;
}
