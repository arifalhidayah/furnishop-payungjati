import { NextResponse } from "next/server";
import { getAppCloudflareEnv } from "@/lib/cloudflare";
import {
  ADMIN_SESSION_COOKIE,
  parseCookieValue,
  verifySessionToken,
  resolveSessionSecret,
  resolveAdminPassword,
} from "@/lib/auth";

export async function GET(request: Request) {
  const env = await getAppCloudflareEnv();
  const token = parseCookieValue(request.headers.get("cookie"), ADMIN_SESSION_COOKIE);
  const secret = resolveSessionSecret(env.SESSION_SECRET, env.ADMIN_PASSWORD);
  const authenticated = await verifySessionToken(token, secret);
  const { isDefault } = resolveAdminPassword(env.ADMIN_PASSWORD);

  return NextResponse.json(
    {
      authenticated,
      hasD1: Boolean(env.DB),
      hasR2: Boolean(env.MEDIA_BUCKET),
      usingDefaultPassword: isDefault,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
