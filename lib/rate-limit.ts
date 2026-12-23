import { D1DatabaseLike } from "@/lib/cloudflare";

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_SECONDS = 15 * 60; // 15 menit
const LOCKOUT_SECONDS = 15 * 60; // Kunci 15 menit setelah 5x gagal

let rateLimitTableReady = false;

async function ensureRateLimitTable(db: D1DatabaseLike): Promise<void> {
  if (rateLimitTableReady) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS login_attempts (
        ip TEXT PRIMARY KEY,
        failed_count INTEGER NOT NULL DEFAULT 0,
        first_failed_at INTEGER NOT NULL,
        locked_until INTEGER NOT NULL DEFAULT 0
      )`
    )
    .run();
  rateLimitTableReady = true;
}

export function getClientIp(request: Request): string {
  // CF-Connecting-IP is set directly by Cloudflare Edge and cannot be spoofed by clients
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp && cfIp.trim()) return cfIp.trim().slice(0, 64);

  const xff = request.headers.get("x-forwarded-for");
  if (xff && xff.trim()) return xff.split(",")[0].trim().slice(0, 64);

  return "unknown";
}

export interface RateLimitCheck {
  allowed: boolean;
  retryAfterSeconds: number;
  remainingAttempts: number;
}

export async function checkLoginRateLimit(
  db: D1DatabaseLike | undefined,
  ip: string
): Promise<RateLimitCheck> {
  if (!db) {
    return { allowed: true, retryAfterSeconds: 0, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }

  try {
    await ensureRateLimitTable(db);
    const now = Math.floor(Date.now() / 1000);
    const row = await db
      .prepare("SELECT failed_count, first_failed_at, locked_until FROM login_attempts WHERE ip = ?")
      .bind(ip)
      .first<{ failed_count: number; first_failed_at: number; locked_until: number }>();

    if (!row) {
      return { allowed: true, retryAfterSeconds: 0, remainingAttempts: MAX_FAILED_ATTEMPTS };
    }

    if (row.locked_until > now) {
      return {
        allowed: false,
        retryAfterSeconds: row.locked_until - now,
        remainingAttempts: 0,
      };
    }

    // Reset expired attempt window
    if (now - row.first_failed_at > WINDOW_SECONDS) {
      await db.prepare("DELETE FROM login_attempts WHERE ip = ?").bind(ip).run();
      return { allowed: true, retryAfterSeconds: 0, remainingAttempts: MAX_FAILED_ATTEMPTS };
    }

    return {
      allowed: true,
      retryAfterSeconds: 0,
      remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - Number(row.failed_count || 0)),
    };
  } catch (e) {
    console.warn("[RateLimit] D1 check warning:", e);
    return { allowed: true, retryAfterSeconds: 0, remainingAttempts: MAX_FAILED_ATTEMPTS };
  }
}

export async function recordFailedLogin(
  db: D1DatabaseLike | undefined,
  ip: string
): Promise<{ locked: boolean; retryAfterSeconds: number; remainingAttempts: number }> {
  if (!db) {
    return { locked: false, retryAfterSeconds: 0, remainingAttempts: MAX_FAILED_ATTEMPTS - 1 };
  }

  try {
    await ensureRateLimitTable(db);
    const now = Math.floor(Date.now() / 1000);
    const row = await db
      .prepare("SELECT failed_count, first_failed_at FROM login_attempts WHERE ip = ?")
      .bind(ip)
      .first<{ failed_count: number; first_failed_at: number }>();

    const expired = !row || now - Number(row.first_failed_at) > WINDOW_SECONDS;
    const nextCount = expired ? 1 : Number(row.failed_count || 0) + 1;
    const firstFailedAt = expired ? now : Number(row.first_failed_at);
    const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_SECONDS : 0;

    await db
      .prepare(
        `INSERT INTO login_attempts (ip, failed_count, first_failed_at, locked_until)
         VALUES (?, ?, ?, ?)
         ON CONFLICT(ip) DO UPDATE SET
           failed_count = excluded.failed_count,
           first_failed_at = excluded.first_failed_at,
           locked_until = excluded.locked_until`
      )
      .bind(ip, nextCount, firstFailedAt, lockedUntil)
      .run();

    return {
      locked: lockedUntil > now,
      retryAfterSeconds: lockedUntil > now ? LOCKOUT_SECONDS : 0,
      remainingAttempts: Math.max(0, MAX_FAILED_ATTEMPTS - nextCount),
    };
  } catch (e) {
    console.warn("[RateLimit] D1 record warning:", e);
    return { locked: false, retryAfterSeconds: 0, remainingAttempts: 1 };
  }
}

export async function clearFailedLogins(
  db: D1DatabaseLike | undefined,
  ip: string
): Promise<void> {
  if (!db) return;
  try {
    await ensureRateLimitTable(db);
    await db.prepare("DELETE FROM login_attempts WHERE ip = ?").bind(ip).run();
  } catch {
    // ignore cleanup error
  }
}
