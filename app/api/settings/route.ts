import { NextResponse } from "next/server";
import { getLiveSiteSettings } from "@/lib/repositories/store";

export async function GET() {
  const settings = await getLiveSiteSettings();
  return NextResponse.json(settings, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
