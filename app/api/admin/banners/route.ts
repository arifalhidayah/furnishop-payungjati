import { NextResponse } from "next/server";
import {
  getLiveBanners,
  getLiveSiteSettings,
  saveLiveSiteSettings,
  updateLiveBanner,
} from "@/lib/repositories/store";
import { getAppCloudflareEnv, extractR2KeyFromUrl } from "@/lib/cloudflare";

export async function GET() {
  const [banners, settings] = await Promise.all([getLiveBanners(), getLiveSiteSettings()]);
  return NextResponse.json(
    {
      heroBannerUrl: settings.heroBannerUrl || "/images/hero-alfresco.jpg",
      heroBannerAlt:
        settings.heroBannerAlt ||
        "Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara",
      banners,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as {
      type?: "hero" | "promo";
      heroBannerUrl?: string;
      heroBannerAlt?: string;
      id?: string;
      title?: string;
      subtitle?: string;
      image?: string;
      linkUrl?: string;
      ctaText?: string;
      isActive?: boolean;
    };

    if (body.type === "hero") {
      const current = await getLiveSiteSettings();
      const oldUrl = current.heroBannerUrl;
      const saved = await saveLiveSiteSettings({
        heroBannerUrl: body.heroBannerUrl || "/images/hero-alfresco.jpg",
        heroBannerAlt:
          body.heroBannerAlt ||
          "Teras kafe outdoor dengan set meja payung kayu jati PayungJati Jepara",
      });

      // Clean up previous uploaded hero banner in R2 if replaced
      if (oldUrl && oldUrl !== saved.heroBannerUrl) {
        const env = await getAppCloudflareEnv();
        const oldKey = extractR2KeyFromUrl(oldUrl, env);
        if (oldKey && env.MEDIA_BUCKET) {
          try {
            await env.MEDIA_BUCKET.delete(oldKey);
          } catch {
            // ignore cleanup failure
          }
        }
      }

      return NextResponse.json({
        heroBannerUrl: saved.heroBannerUrl,
        heroBannerAlt: saved.heroBannerAlt,
      });
    }

    if (body.id) {
      const banners = await updateLiveBanner(body.id, {
        title: body.title,
        subtitle: body.subtitle,
        image: body.image,
        linkUrl: body.linkUrl,
        ctaText: body.ctaText,
        isActive: body.isActive,
      });
      return NextResponse.json({ banners });
    }

    return NextResponse.json({ error: "Payload banner tidak valid." }, { status: 400 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Gagal memperbarui banner.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
