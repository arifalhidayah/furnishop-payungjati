import { NextResponse } from "next/server";
import {
  getLiveProductById,
  updateLiveProduct,
  deleteLiveProduct,
  ProductUpsertInput,
} from "@/lib/repositories/store";

type Props = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Props) {
  const { id } = await params;
  const product = await getLiveProductById(id);
  if (!product) {
    return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json({ product }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request, { params }: Props) {
  try {
    const { id } = await params;
    const body = (await request.json()) as Partial<ProductUpsertInput>;
    const updated = await updateLiveProduct(id, body);
    return NextResponse.json({ product: updated });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gagal memperbarui produk.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: Props) {
  try {
    const { id } = await params;
    await deleteLiveProduct(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gagal menghapus produk.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
