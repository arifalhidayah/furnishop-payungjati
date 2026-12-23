import { NextResponse } from "next/server";
import { getLiveProducts, getLiveCategories } from "@/lib/repositories/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") || undefined;
  const [products, categories] = await Promise.all([
    getLiveProducts({ includeInactive: false, categorySlugOrId: category }),
    getLiveCategories(),
  ]);
  return NextResponse.json(
    { products, categories },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
