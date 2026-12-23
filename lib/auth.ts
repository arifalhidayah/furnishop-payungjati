export const ADMIN_SESSION_COOKIE = "pj_admin_session";
const LOCAL_DEV_FALLBACK_PASSWORD = "payungjati2026";
const LOCAL_DEV_FALLBACK_SECRET = "pj_local_dev_hmac_secret_do_not_use_in_prod";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

/**
 * Constant-time password comparison via SHA-256 digest so even password length
 * cannot be inferred via timing side-channel.
 */
export async function verifyPasswordConstantTime(
  submitted: string,
  expected: string
): Promise<boolean> {
  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(submitted)),
    crypto.subtle.digest("SHA-256", enc.encode(expected)),
  ]);
  return constantTimeEqual(toHex(hashA), toHex(hashB));
}

async function hmacSign(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return toHex(sig);
}

/**
 * Fail-closed in production:
 * - If ADMIN_PASSWORD secret is configured -> uses it.
 * - If running in production WITHOUT ADMIN_PASSWORD -> refuses login (fail-closed).
 * - Only in local development (`NODE_ENV !== "production"` without D1) -> allows local dev password.
 */
export function resolveAdminPassword(
  envPassword?: string,
  options?: { isProductionRuntime?: boolean }
): {
  password: string | null;
  isConfigured: boolean;
  isDefault: boolean;
} {
  const configured = (envPassword || process.env.ADMIN_PASSWORD || "").trim();
  if (configured.length > 0) {
    return { password: configured, isConfigured: true, isDefault: false };
  }

  const isProd = options?.isProductionRuntime ?? process.env.NODE_ENV === "production";
  if (isProd) {
    return { password: null, isConfigured: false, isDefault: false };
  }

  return { password: LOCAL_DEV_FALLBACK_PASSWORD, isConfigured: true, isDefault: true };
}

export function resolveSessionSecret(
  envSecret?: string,
  envPassword?: string,
  options?: { isProductionRuntime?: boolean }
): { secret: string | null; isDedicatedSecret: boolean } {
  const configured = (envSecret || process.env.SESSION_SECRET || "").trim();
  if (configured.length >= 16) {
    return { secret: configured, isDedicatedSecret: true };
  }

  const pwd = (envPassword || process.env.ADMIN_PASSWORD || "").trim();
  if (pwd.length > 0) {
    // Derive signing secret from configured ADMIN_PASSWORD if SESSION_SECRET not yet set
    return { secret: `pj_derived_session_v1:${pwd}`, isDedicatedSecret: false };
  }

  const isProd = options?.isProductionRuntime ?? process.env.NODE_ENV === "production";
  if (isProd) {
    return { secret: null, isDedicatedSecret: false };
  }

  return { secret: LOCAL_DEV_FALLBACK_SECRET, isDedicatedSecret: false };
}

export async function createSessionToken(secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin:${exp}`;
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined | null,
  secret: string | null
): Promise<boolean> {
  if (!token || !secret) return false;
  const dotIdx = token.lastIndexOf(".");
  if (dotIdx <= 0) return false;
  const payload = token.slice(0, dotIdx);
  const sig = token.slice(dotIdx + 1);

  const parts = payload.split(":");
  if (parts.length !== 2 || parts[0] !== "admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;

  const expected = await hmacSign(payload, secret);
  return constantTimeEqual(sig, expected);
}

export function parseCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const cookies = cookieHeader.split(";");
  for (const part of cookies) {
    const trimmed = part.trim();
    if (trimmed.startsWith(`${name}=`)) {
      return decodeURIComponent(trimmed.slice(name.length + 1));
    }
  }
  return null;
}

export function buildSessionCookieHeader(token: string, secure: boolean): string {
  const parts = [
    `${ADMIN_SESSION_COOKIE}=${encodeURIComponent(token)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function buildClearSessionCookieHeader(secure: boolean): string {
  const parts = [
    `${ADMIN_SESSION_COOKIE}=`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

export function resolveAdminUsername(envUsername?: string): {
  username: string;
  isCustom: boolean;
} {
  const configured = (envUsername || process.env.ADMIN_USERNAME || "").trim();
  if (configured.length > 0) {
    return { username: configured, isCustom: true };
  }
  return { username: "admin", isCustom: false };
}
