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
  const isProductionRuntime = Boolean(env.DB) || process.env.NODE_ENV === "production";
  const token = parseCookieValue(request.headers.get("cookie"), ADMIN_SESSION_COOKIE);
  const { secret, isDedicatedSecret } = resolveSessionSecret(
    env.SESSION_SECRET,
    env.ADMIN_PASSWORD,
    { isProductionRuntime }
  );
  const authenticated = await verifySessionToken(token, secret);
  const { isConfigured, isDefault } = resolveAdminPassword(env.ADMIN_PASSWORD, {
    isProductionRuntime,
  });

  return NextResponse.json(
    {
      authenticated,
      hasD1: Boolean(env.DB),
      hasR2: Boolean(env.MEDIA_BUCKET),
      hasAdminPassword: isConfigured && !isDefault,
      hasDedicatedSessionSecret: isDedicatedSecret,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
