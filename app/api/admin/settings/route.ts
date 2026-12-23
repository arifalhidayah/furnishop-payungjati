import { NextResponse } from "next/server";
import { getLiveSiteSettings, saveLiveSiteSettings } from "@/lib/repositories/store";
import { SiteSettings } from "@/types";

export async function GET() {
  const settings = await getLiveSiteSettings();
  return NextResponse.json(settings, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const saved = await saveLiveSiteSettings(body);
    return NextResponse.json(saved);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gagal menyimpan pengaturan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
