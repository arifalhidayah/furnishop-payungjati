import { NextResponse } from "next/server";
import { getAppCloudflareEnv } from "@/lib/cloudflare";
import {
  resolveAdminPassword,
  resolveSessionSecret,
  createSessionToken,
  buildSessionCookieHeader,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const submitted = (body.password || "").trim();
    const env = await getAppCloudflareEnv();
    const { password: expected, isDefault } = resolveAdminPassword(env.ADMIN_PASSWORD);

    if (!submitted || submitted !== expected) {
      return NextResponse.json(
        { error: "Password admin salah. Silakan periksa kembali." },
        { status: 401 }
      );
    }

    const secret = resolveSessionSecret(env.SESSION_SECRET, env.ADMIN_PASSWORD);
    const token = await createSessionToken(secret);
    const isHttps = request.url.startsWith("https://");

    const res = NextResponse.json({ ok: true, usingDefaultPassword: isDefault });
    res.headers.set("Set-Cookie", buildSessionCookieHeader(token, isHttps));
    return res;
  } catch (e) {
    console.error("[Auth Login] Error:", e);
    return NextResponse.json({ error: "Terjadi kesalahan saat login." }, { status: 500 });
  }
}
