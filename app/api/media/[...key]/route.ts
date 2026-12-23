import { NextResponse } from "next/server";
import { getAppCloudflareEnv } from "@/lib/cloudflare";

type Props = { params: Promise<{ key: string[] }> };

export async function GET(request: Request, { params }: Props) {
  const { key: segments } = await params;
  const objectKey = segments.map((s) => decodeURIComponent(s)).join("/");

  if (!objectKey || objectKey.includes("..")) {
    return NextResponse.json({ error: "Invalid media key" }, { status: 400 });
  }

  const env = await getAppCloudflareEnv();
  if (!env.MEDIA_BUCKET) {
    return NextResponse.json({ error: "R2 MEDIA_BUCKET belum terhubung" }, { status: 503 });
  }

  const rangeHeader = request.headers.get("range");
  let rangeOpts: { offset: number; length?: number } | undefined;

  if (rangeHeader && rangeHeader.startsWith("bytes=")) {
    const [startStr, endStr] = rangeHeader.replace("bytes=", "").split("-");
    const start = Number(startStr);
    const end = endStr ? Number(endStr) : undefined;
    if (Number.isFinite(start) && start >= 0) {
      rangeOpts =
        end !== undefined && Number.isFinite(end) && end >= start
          ? { offset: start, length: end - start + 1 }
          : { offset: start };
    }
  }

  const obj = await env.MEDIA_BUCKET.get(objectKey, rangeOpts ? { range: rangeOpts } : undefined);
  if (!obj) {
    return NextResponse.json({ error: "Media tidak ditemukan" }, { status: 404 });
  }

  const headers = new Headers();
  headers.set("Content-Type", obj.httpMetadata?.contentType || "application/octet-stream");
  headers.set("Cache-Control", obj.httpMetadata?.cacheControl || "public, max-age=31536000, immutable");
  headers.set("Accept-Ranges", "bytes");
  if (obj.httpEtag || obj.etag) {
    headers.set("ETag", obj.httpEtag || obj.etag);
  }

  if (rangeOpts && obj.range) {
    const start = obj.range.offset;
    const end = start + obj.range.length - 1;
    headers.set("Content-Range", `bytes ${start}-${end}/${obj.size}`);
    headers.set("Content-Length", String(obj.range.length));
    return new NextResponse(obj.body, { status: 206, headers });
  }

  headers.set("Content-Length", String(obj.size));
  return new NextResponse(obj.body, { status: 200, headers });
}
