export const ADMIN_SESSION_COOKIE = "pj_admin_session";
const DEFAULT_FALLBACK_PASSWORD = "payungjati2026";
const DEFAULT_FALLBACK_SECRET = "pj_default_hmac_secret_change_in_cf_secrets_2026";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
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

export function resolveAdminPassword(envPassword?: string): {
  password: string;
  isDefault: boolean;
} {
  const configured = (envPassword || process.env.ADMIN_PASSWORD || "").trim();
  if (configured.length > 0) {
    return { password: configured, isDefault: false };
  }
  return { password: DEFAULT_FALLBACK_PASSWORD, isDefault: true };
}

export function resolveSessionSecret(envSecret?: string, envPassword?: string): string {
  const configured = (envSecret || process.env.SESSION_SECRET || "").trim();
  if (configured.length >= 16) return configured;
  const pwd = (envPassword || process.env.ADMIN_PASSWORD || "").trim();
  if (pwd) return `${DEFAULT_FALLBACK_SECRET}:${pwd}`;
  return DEFAULT_FALLBACK_SECRET;
}

export async function createSessionToken(secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin:${exp}`;
  const sig = await hmacSign(payload, secret);
  return `${payload}.${sig}`;
}

export async function verifySessionToken(
  token: string | undefined | null,
  secret: string
): Promise<boolean> {
  if (!token) return false;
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
