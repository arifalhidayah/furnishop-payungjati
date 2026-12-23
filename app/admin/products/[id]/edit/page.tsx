import { notFound } from "next/navigation";
import { getLiveProductById, getLiveCategories } from "@/lib/repositories/store";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getLiveProductById(id),
    getLiveCategories(),
  ]);

  if (!product) notFound();

  return <ProductForm mode="edit" categories={categories} initialProduct={product} />;
}
