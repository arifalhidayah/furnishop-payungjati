import { NextResponse } from "next/server";
import { getAppCloudflareEnv } from "@/lib/cloudflare";
import {
  resolveAdminPassword,
  resolveSessionSecret,
  verifyPasswordConstantTime,
  createSessionToken,
  buildSessionCookieHeader,
} from "@/lib/auth";
import {
  getClientIp,
  checkLoginRateLimit,
  recordFailedLogin,
  clearFailedLogins,
} from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const env = await getAppCloudflareEnv();
    const ip = getClientIp(request);
    const isProductionRuntime = Boolean(env.DB) || process.env.NODE_ENV === "production";

    // 1. Fail-closed check: refuse login if ADMIN_PASSWORD secret is missing in production
    const { password: expected, isConfigured } = resolveAdminPassword(env.ADMIN_PASSWORD, {
      isProductionRuntime,
    });
    const { secret, isDedicatedSecret } = resolveSessionSecret(
      env.SESSION_SECRET,
      env.ADMIN_PASSWORD,
      { isProductionRuntime }
    );

    if (!isConfigured || !expected || !secret) {
      return NextResponse.json(
        {
          error:
            "Login dinonaktifkan demi keamanan: Secret ADMIN_PASSWORD belum diatur di Cloudflare Workers → Settings → Variables and Secrets.",
        },
        { status: 503 }
      );
    }

    // 2. Brute-force protection (max 5 failed attempts / 15 min per IP in D1)
    const rateCheck = await checkLoginRateLimit(env.DB, ip);
    if (!rateCheck.allowed) {
      const waitMins = Math.max(1, Math.ceil(rateCheck.retryAfterSeconds / 60));
      return NextResponse.json(
        {
          error: `Terlalu banyak percobaan login gagal. Coba lagi dalam ${waitMins} menit.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(rateCheck.retryAfterSeconds) },
        }
      );
    }

    const body = (await request.json()) as { password?: string };
    const submitted = (body.password || "").trim();

    // 3. Constant-time password comparison (SHA-256)
    const valid = submitted.length > 0 && (await verifyPasswordConstantTime(submitted, expected));

    if (!valid) {
      const outcome = await recordFailedLogin(env.DB, ip);
      // Small uniform delay to slow down automated guessing
      await new Promise((r) => setTimeout(r, 350));

      if (outcome.locked) {
        return NextResponse.json(
          {
            error:
              "Password salah 5 kali berturut-turut. Akses login dikunci sementara selama 15 menit.",
          },
          {
            status: 429,
            headers: { "Retry-After": String(outcome.retryAfterSeconds) },
          }
        );
      }

      return NextResponse.json(
        {
          error: `Password admin salah. Sisa percobaan: ${outcome.remainingAttempts} kali.`,
        },
        { status: 401 }
      );
    }

    // 4. Success — clear failed counter & issue HttpOnly signed cookie
    await clearFailedLogins(env.DB, ip);
    const token = await createSessionToken(secret);
    const isHttps = request.url.startsWith("https://");

    const res = NextResponse.json({
      ok: true,
      hasDedicatedSessionSecret: isDedicatedSecret,
    });
    res.headers.set("Set-Cookie", buildSessionCookieHeader(token, isHttps));
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (e) {
    console.error("[Auth Login] Error:", e);
    return NextResponse.json({ error: "Terjadi kesalahan saat login." }, { status: 500 });
  }
}
