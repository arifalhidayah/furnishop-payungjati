import { NextResponse } from "next/server";
import { getAppCloudflareEnv } from "@/lib/cloudflare";
import {
  resolveAdminUsername,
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

    const { username: expectedUser } = resolveAdminUsername(env.ADMIN_USERNAME);
    const { password: expectedPass, isConfigured } = resolveAdminPassword(env.ADMIN_PASSWORD, {
      isProductionRuntime,
    });
    const { secret } = resolveSessionSecret(env.SESSION_SECRET, env.ADMIN_PASSWORD, {
      isProductionRuntime,
    });

    if (!isConfigured || !expectedPass || !secret) {
      return NextResponse.json(
        {
          error:
            "Akses login belum diaktifkan oleh administrator. Silakan hubungi pengelola website.",
        },
        { status: 503 }
      );
    }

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

    const body = (await request.json()) as { username?: string; password?: string };
    const submittedUser = (body.username || "").trim().toLowerCase();
    const submittedPass = (body.password || "").trim();

    const [userMatch, passMatch] = await Promise.all([
      verifyPasswordConstantTime(submittedUser, expectedUser.toLowerCase()),
      verifyPasswordConstantTime(submittedPass, expectedPass),
    ]);

    const valid = submittedUser.length > 0 && submittedPass.length > 0 && userMatch && passMatch;

    if (!valid) {
      const outcome = await recordFailedLogin(env.DB, ip);
      await new Promise((r) => setTimeout(r, 350));

      if (outcome.locked) {
        return NextResponse.json(
          {
            error:
              "Username atau password salah 5 kali berturut-turut. Coba lagi dalam 15 menit.",
          },
          {
            status: 429,
            headers: { "Retry-After": String(outcome.retryAfterSeconds) },
          }
        );
      }

      return NextResponse.json(
        {
          error: `Username atau password salah. Sisa percobaan: ${outcome.remainingAttempts} kali.`,
        },
        { status: 401 }
      );
    }

    await clearFailedLogins(env.DB, ip);
    const token = await createSessionToken(secret);
    const isHttps = request.url.startsWith("https://");

    const res = NextResponse.json({ ok: true });
    res.headers.set("Set-Cookie", buildSessionCookieHeader(token, isHttps));
    res.headers.set("Cache-Control", "no-store");
    return res;
  } catch (e) {
    console.error("[Auth Login] Error:", e);
    return NextResponse.json({ error: "Terjadi kesalahan saat masuk. Coba lagi." }, { status: 500 });
  }
}
