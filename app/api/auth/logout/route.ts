import { NextResponse } from "next/server";
import { buildClearSessionCookieHeader } from "@/lib/auth";

export async function POST(request: Request) {
  const isHttps = request.url.startsWith("https://");
  const res = NextResponse.json({ ok: true });
  res.headers.set("Set-Cookie", buildClearSessionCookieHeader(isHttps));
  return res;
}
