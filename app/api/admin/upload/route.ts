import { NextResponse } from "next/server";
import {
  getAppCloudflareEnv,
  buildMediaPublicUrl,
  extractR2KeyFromUrl,
} from "@/lib/cloudflare";

const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
]);

const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 30 * 1024 * 1024; // 30 MB

function getExtension(filename: string, contentType: string): string {
  const fromName = filename.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (fromName && fromName.length <= 5) return fromName;
  if (contentType === "image/webp") return "webp";
  if (contentType === "image/png") return "png";
  if (contentType === "image/jpeg") return "jpg";
  if (contentType === "video/webm") return "webm";
  if (contentType === "video/quicktime") return "mov";
  return "mp4";
}

export async function POST(request: Request) {
  try {
    const env = await getAppCloudflareEnv();
    if (!env.MEDIA_BUCKET) {
      return NextResponse.json(
        {
          error:
            "Cloudflare R2 bucket (payungjati-media) belum aktif atau belum di-bind di Worker.",
        },
        { status: 503 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "products").toLowerCase();
    const folder = ["products", "videos", "banners"].includes(folderRaw) ? folderRaw : "products";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File tidak ditemukan dalam permintaan." }, { status: 400 });
    }

    const contentType = file.type || "application/octet-stream";
    const isImage = ALLOWED_IMAGE_TYPES.has(contentType);
    const isVideo = ALLOWED_VIDEO_TYPES.has(contentType);

    if (!isImage && !isVideo) {
      return NextResponse.json(
        {
          error:
            "Format file tidak didukung. Gunakan foto (JPG, PNG, WebP) atau video (MP4, WebM, MOV).",
        },
        { status: 400 }
      );
    }

    if (isImage && file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Ukuran foto maksimal 10 MB." },
        { status: 400 }
      );
    }

    if (isVideo && file.size > MAX_VIDEO_BYTES) {
      return NextResponse.json(
        {
          error:
            "Ukuran video upload langsung maksimal 30 MB. Untuk video lebih besar, unggah ke YouTube/Shorts lalu tempel link-nya.",
        },
        { status: 400 }
      );
    }

    const ext = getExtension(file.name, contentType);
    const uniqueId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const key = `${folder}/${uniqueId}.${ext}`;
    const arrayBuffer = await file.arrayBuffer();

    await env.MEDIA_BUCKET.put(key, arrayBuffer, {
      httpMetadata: {
        contentType,
        cacheControl: "public, max-age=31536000, immutable",
      },
      customMetadata: {
        originalName: file.name.slice(0, 120),
      },
    });

    const url = buildMediaPublicUrl(key, env);
    return NextResponse.json({
      url,
      key,
      mediaType: isVideo ? "video" : "image",
      size: file.size,
      contentType,
    });
  } catch (e) {
    console.error("[Upload API] Error:", e);
    const message = e instanceof Error ? e.message : "Gagal mengunggah media ke Cloudflare R2.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const env = await getAppCloudflareEnv();
    if (!env.MEDIA_BUCKET) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    const body = (await request.json()) as { url?: string; key?: string };
    const key = body.key || (body.url ? extractR2KeyFromUrl(body.url, env) : null);
    if (!key) {
      return NextResponse.json({ ok: true, skipped: true });
    }
    await env.MEDIA_BUCKET.delete(key);
    return NextResponse.json({ ok: true, deletedKey: key });
  } catch (e) {
    console.error("[Delete Media API] Error:", e);
    return NextResponse.json({ error: "Gagal menghapus file media." }, { status: 500 });
  }
}
