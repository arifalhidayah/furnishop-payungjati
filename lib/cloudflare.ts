import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ success: boolean; meta?: Record<string, unknown> }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatement;
  batch<T = unknown>(statements: D1PreparedStatement[]): Promise<T[]>;
  exec?(query: string): Promise<unknown>;
}

export interface R2ObjectBodyLike {
  body: ReadableStream;
  size: number;
  etag: string;
  httpEtag?: string;
  httpMetadata?: {
    contentType?: string;
    cacheControl?: string;
  };
  range?: { offset: number; length: number };
}

export interface R2BucketLike {
  put(
    key: string,
    value: ArrayBuffer | ReadableStream | string | Uint8Array,
    options?: {
      httpMetadata?: {
        contentType?: string;
        cacheControl?: string;
      };
      customMetadata?: Record<string, string>;
    }
  ): Promise<unknown>;
  get(
    key: string,
    options?: {
      range?: { offset: number; length?: number };
    }
  ): Promise<R2ObjectBodyLike | null>;
  delete(keys: string | string[]): Promise<void>;
}

export interface AppCloudflareEnv {
  DB?: D1DatabaseLike;
  MEDIA_BUCKET?: R2BucketLike;
  R2_PUBLIC_URL?: string;
  NEXT_PUBLIC_SITE_URL?: string;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  SESSION_SECRET?: string;
}

export async function getAppCloudflareEnv(): Promise<AppCloudflareEnv> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    return (ctx?.env as unknown as AppCloudflareEnv) ?? {};
  } catch {
    return {};
  }
}

export function buildMediaPublicUrl(key: string, env?: AppCloudflareEnv): string {
  const cleanKey = key.replace(/^\/+/, "");
  const publicBase = (env?.R2_PUBLIC_URL || process.env.R2_PUBLIC_URL || "").trim().replace(/\/+$/, "");
  if (publicBase) {
    return `${publicBase}/${cleanKey}`;
  }
  return `/api/media/${cleanKey}`;
}

export function extractR2KeyFromUrl(url: string, env?: AppCloudflareEnv): string | null {
  if (!url) return null;
  if (url.startsWith("/api/media/")) {
    return decodeURIComponent(url.slice("/api/media/".length));
  }
  const publicBase = (env?.R2_PUBLIC_URL || process.env.R2_PUBLIC_URL || "").trim().replace(/\/+$/, "");
  if (publicBase && url.startsWith(`${publicBase}/`)) {
    return decodeURIComponent(url.slice(publicBase.length + 1));
  }
  try {
    const parsed = new URL(url);
    if (parsed.hostname.endsWith(".r2.dev") || parsed.hostname.startsWith("media.")) {
      return decodeURIComponent(parsed.pathname.replace(/^\/+/, ""));
    }
  } catch {
    // ignore non-URL strings
  }
  return null;
}
