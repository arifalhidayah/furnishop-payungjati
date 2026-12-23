import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  verifySessionToken,
  resolveSessionSecret,
} from "@/lib/auth";
import { getAppCloudflareEnv } from "@/lib/cloudflare";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith("/admin") && pathname !== "/admin/login";
  const isAdminApi = pathname.startsWith("/api/admin");

  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const env = await getAppCloudflareEnv();
  const isProductionRuntime = Boolean(env.DB) || process.env.NODE_ENV === "production";
  const { secret } = resolveSessionSecret(env.SESSION_SECRET, env.ADMIN_PASSWORD, {
    isProductionRuntime,
  });
  const valid = await verifySessionToken(token, secret);

  if (valid) {
    const res = NextResponse.next();
    // Never cache authenticated admin pages or API responses
    res.headers.set("Cache-Control", "no-store, private, max-age=0");
    return res;
  }

  if (isAdminApi) {
    return NextResponse.json(
      { error: "Sesi admin berakhir atau belum login. Silakan login kembali." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
