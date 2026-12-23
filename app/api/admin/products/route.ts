import { NextResponse } from "next/server";
import {
  getLiveProducts,
  getLiveCategories,
  createLiveProduct,
  ProductUpsertInput,
} from "@/lib/repositories/store";

export async function GET() {
  const [products, categories] = await Promise.all([
    getLiveProducts({ includeInactive: true }),
    getLiveCategories(),
  ]);
  return NextResponse.json(
    { products, categories },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ProductUpsertInput;
    if (!body.name?.trim()) {
      return NextResponse.json({ error: "Nama produk wajib diisi." }, { status: 400 });
    }
    if (!body.price || Number(body.price) <= 0) {
      return NextResponse.json({ error: "Harga normal wajib lebih dari 0." }, { status: 400 });
    }
    const created = await createLiveProduct(body);
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gagal menyimpan produk baru.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
