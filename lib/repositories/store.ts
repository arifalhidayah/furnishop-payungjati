import { Product, Category, BlogPost, Banner, SiteSettings, ProductImage, ProductVideo, ProductSpecs, ProductOrderOverrides } from "@/types";
import {
  products as staticProducts,
  categories as staticCategories,
  blogPosts as staticBlogPosts,
  banners as staticBanners,
} from "@/lib/dummy-data";
import { siteSettings as defaultSiteSettings, mergeSiteSettings } from "@/lib/settings";
import { getAppCloudflareEnv, D1DatabaseLike, extractR2KeyFromUrl } from "@/lib/cloudflare";
import { LEGACY_WP_IMAGE_MAP } from "@/lib/legacy-image-map";

let schemaInitialized = false;

function parseJsonSafe<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback;
  if (typeof value !== "string") return value as T;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

async function ensureDatabaseReady(db: D1DatabaseLike): Promise<void> {
  if (schemaInitialized) return;

  // Create tables idempotently so first boot on a brand-new D1 database never crashes
  const ddlStatements = [
    `CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT '',
      product_count INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      original_id INTEGER,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL DEFAULT '',
      short_description TEXT NOT NULL DEFAULT '',
      price INTEGER NOT NULL DEFAULT 0,
      discount_price INTEGER,
      category_id TEXT NOT NULL,
      category_name TEXT NOT NULL DEFAULT '',
      images_json TEXT NOT NULL DEFAULT '[]',
      videos_json TEXT NOT NULL DEFAULT '[]',
      specs_json TEXT NOT NULL DEFAULT '{}',
      order_options_json TEXT NOT NULL DEFAULT '{}',
      tags_json TEXT NOT NULL DEFAULT '[]',
      is_active INTEGER NOT NULL DEFAULT 1,
      is_featured INTEGER NOT NULL DEFAULT 0,
      views INTEGER NOT NULL DEFAULT 0,
      meta_title TEXT,
      meta_description TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS blog_posts (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      sections_json TEXT NOT NULL DEFAULT '[]',
      cover_image TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Tips Outdoor',
      tags_json TEXT NOT NULL DEFAULT '[]',
      author TEXT NOT NULL DEFAULT 'Tim PayungJati',
      read_time TEXT NOT NULL DEFAULT '4 menit baca',
      is_published INTEGER NOT NULL DEFAULT 1,
      published_at TEXT NOT NULL DEFAULT (datetime('now')),
      meta_title TEXT,
      meta_description TEXT
    )`,
    `CREATE TABLE IF NOT EXISTS banners (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      image TEXT NOT NULL DEFAULT '',
      link_url TEXT NOT NULL DEFAULT '/products',
      cta_text TEXT NOT NULL DEFAULT 'Lihat Produk',
      is_active INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
    `CREATE TABLE IF NOT EXISTS wa_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id TEXT,
      product_name TEXT,
      customer_name TEXT,
      city TEXT,
      quantity INTEGER DEFAULT 1,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )`,
  ];

  for (const sql of ddlStatements) {
    await db.prepare(sql).run();
  }

  // Ensure newer JSON columns exist on existing D1 tables
  for (const colSql of [
    "ALTER TABLE products ADD COLUMN videos_json TEXT NOT NULL DEFAULT '[]'",
    "ALTER TABLE products ADD COLUMN order_options_json TEXT NOT NULL DEFAULT '{}'",
  ]) {
    try {
      await db.prepare(colSql).run();
    } catch {
      // Column already exists
    }
  }

  // Auto-seed initial catalog on brand-new empty D1 database
  const catCountRow = await db.prepare("SELECT COUNT(*) as cnt FROM categories").first<{ cnt: number }>();
  if (!catCountRow || Number(catCountRow.cnt) === 0) {
    for (const c of staticCategories) {
      await db
        .prepare(
          `INSERT OR IGNORE INTO categories (id, name, slug, description, image, icon, product_count, is_active)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(c.id, c.name, c.slug, c.description, c.image, c.icon, c.productCount, c.isActive ? 1 : 0)
        .run();
    }
  }

  const prodCountRow = await db.prepare("SELECT COUNT(*) as cnt FROM products").first<{ cnt: number }>();
  if (!prodCountRow || Number(prodCountRow.cnt) === 0) {
    for (const p of staticProducts) {
      await db
        .prepare(
          `INSERT OR IGNORE INTO products
            (id, original_id, name, slug, description, short_description, price, discount_price,
             category_id, category_name, images_json, videos_json, specs_json, tags_json,
             is_active, is_featured, views, meta_title, meta_description, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          p.id,
          p.originalId ?? null,
          p.name,
          p.slug,
          p.description,
          p.shortDescription,
          p.price,
          p.discountPrice ?? null,
          p.categoryId,
          p.categoryName,
          JSON.stringify(p.images || []),
          JSON.stringify(p.videos || []),
          JSON.stringify(p.specs || {}),
          JSON.stringify(p.tags || []),
          p.isActive ? 1 : 0,
          p.isFeatured ? 1 : 0,
          p.views || 0,
          p.metaTitle ?? null,
          p.metaDescription ?? null,
          p.createdAt || "2024-03-01"
        )
        .run();
    }
  }

  const bannerCountRow = await db.prepare("SELECT COUNT(*) as cnt FROM banners").first<{ cnt: number }>();
  if (!bannerCountRow || Number(bannerCountRow.cnt) === 0) {
    for (const b of staticBanners) {
      await db
        .prepare(
          `INSERT OR IGNORE INTO banners (id, title, subtitle, image, link_url, cta_text, is_active, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(b.id, b.title, b.subtitle, b.image, b.linkUrl, b.ctaText || "Lihat Produk", b.isActive ? 1 : 0, b.sortOrder)
        .run();
    }
  }

  const settingsRow = await db.prepare("SELECT key FROM site_settings WHERE key = 'main'").first();
  if (!settingsRow) {
    await db
      .prepare(`INSERT OR IGNORE INTO site_settings (key, value_json) VALUES ('main', ?)`)
      .bind(JSON.stringify(defaultSiteSettings))
      .run();
  }

  // Auto-migrate legacy WordPress image URLs in live D1 to permanent local WebP assets
  // Use INSTR() instead of LIKE because SQLite/D1 rejects long LIKE patterns containing '_' wildcards!
  try {
    const legacyRow = await db
      .prepare("SELECT id FROM products WHERE INSTR(images_json, 'payungjati.com/wp-content/uploads/') > 0 LIMIT 1")
      .first();
    if (legacyRow) {
      for (const [oldUrl, newUrl] of Object.entries(LEGACY_WP_IMAGE_MAP)) {
        await db
          .prepare("UPDATE products SET images_json = REPLACE(images_json, ?, ?) WHERE INSTR(images_json, ?) > 0")
          .bind(oldUrl, newUrl, oldUrl)
          .run();
        await db
          .prepare("UPDATE categories SET image = REPLACE(image, ?, ?) WHERE INSTR(image, ?) > 0")
          .bind(oldUrl, newUrl, oldUrl)
          .run();
        await db
          .prepare("UPDATE banners SET image = REPLACE(image, ?, ?) WHERE INSTR(image, ?) > 0")
          .bind(oldUrl, newUrl, oldUrl)
          .run();
      }
    }
  } catch (e) {
    console.warn("[Store] Legacy image URL migration warning:", e);
  }

  schemaInitialized = true;
}

function mapProductRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    originalId: row.original_id != null ? Number(row.original_id) : undefined,
    name: String(row.name),
    slug: String(row.slug),
    description: String(row.description ?? ""),
    shortDescription: String(row.short_description ?? ""),
    price: Number(row.price ?? 0),
    discountPrice: row.discount_price != null ? Number(row.discount_price) : null,
    categoryId: String(row.category_id),
    categoryName: String(row.category_name ?? ""),
    images: parseJsonSafe<ProductImage[]>(row.images_json, []),
    videos: parseJsonSafe<ProductVideo[]>(row.videos_json, []),
    specs: parseJsonSafe<ProductSpecs>(row.specs_json, {}),
    orderOptions: parseJsonSafe<ProductOrderOverrides>(row.order_options_json, { useGlobalDefaults: true }),
    tags: parseJsonSafe<string[]>(row.tags_json, []),
    isActive: Boolean(row.is_active),
    isFeatured: Boolean(row.is_featured),
    views: Number(row.views ?? 0),
    metaTitle: row.meta_title ? String(row.meta_title) : undefined,
    metaDescription: row.meta_description ? String(row.meta_description) : undefined,
    createdAt: String(row.created_at ?? "2024-03-01"),
  };
}

function mapCategoryRow(row: Record<string, unknown>): Category {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    description: String(row.description ?? ""),
    image: String(row.image ?? ""),
    icon: String(row.icon ?? ""),
    productCount: Number(row.product_count ?? 0),
    isActive: Boolean(row.is_active),
  };
}

async function recalculateCategoryCounts(db: D1DatabaseLike): Promise<void> {
  await db
    .prepare(
      `UPDATE categories
       SET product_count = (
         SELECT COUNT(*) FROM products WHERE products.category_id = categories.id AND products.is_active = 1
       )`
    )
    .run();
}

// ============================================================================
// SITE SETTINGS (D1-backed — instant sync across all devices)
// ============================================================================

export async function getLiveSiteSettings(): Promise<SiteSettings> {
  const env = await getAppCloudflareEnv();
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const row = await env.DB.prepare("SELECT value_json FROM site_settings WHERE key = 'main' LIMIT 1").first<{
        value_json: string;
      }>();
      if (row?.value_json) {
        return mergeSiteSettings(parseJsonSafe<Partial<SiteSettings>>(row.value_json, {}));
      }
    } catch (e) {
      console.error("[Store] getLiveSiteSettings D1 error:", e);
    }
  }
  return { ...defaultSiteSettings };
}

export async function saveLiveSiteSettings(nextSettings: Partial<SiteSettings>): Promise<SiteSettings> {
  const env = await getAppCloudflareEnv();
  const current = await getLiveSiteSettings();
  const merged = mergeSiteSettings({ ...current, ...nextSettings });

  if (!env.DB) {
    throw new Error("Database Cloudflare D1 (binding DB) belum terhubung.");
  }
  await ensureDatabaseReady(env.DB);
  await env.DB.prepare(
    `INSERT INTO site_settings (key, value_json, updated_at)
     VALUES ('main', ?, datetime('now'))
     ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')`
  )
    .bind(JSON.stringify(merged))
    .run();

  return merged;
}

// ============================================================================
// CATEGORIES
// ============================================================================

export async function getLiveCategories(): Promise<Category[]> {
  const env = await getAppCloudflareEnv();
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const { results } = await env.DB.prepare(
        `SELECT c.*,
           (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.is_active = 1) AS live_count
         FROM categories c
         WHERE c.is_active = 1
         ORDER BY CAST(c.id AS INTEGER) ASC, c.name ASC`
      ).all<Record<string, unknown>>();
      if (results.length > 0) {
        return results.map((r) => {
          const cat = mapCategoryRow(r);
          cat.productCount = Number(r.live_count ?? r.product_count ?? 0);
          return cat;
        });
      }
    } catch (e) {
      console.error("[Store] getLiveCategories D1 error:", e);
    }
  }
  return staticCategories.filter((c) => c.isActive);
}

export async function getLiveCategoryBySlug(slug: string): Promise<Category | undefined> {
  const cats = await getLiveCategories();
  return cats.find((c) => c.slug === slug);
}

// ============================================================================
// PRODUCTS CRUD
// ============================================================================

export async function getLiveProducts(options?: {
  includeInactive?: boolean;
  categorySlugOrId?: string;
}): Promise<Product[]> {
  const includeInactive = options?.includeInactive ?? false;
  const env = await getAppCloudflareEnv();

  let list: Product[] = staticProducts;
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const whereClause = includeInactive ? "" : "WHERE is_active = 1";
      const { results } = await env.DB.prepare(
        `SELECT * FROM products ${whereClause} ORDER BY created_at DESC, is_featured DESC, views DESC`
      ).all<Record<string, unknown>>();
      list = results.map(mapProductRow);
    } catch (e) {
      console.error("[Store] getLiveProducts D1 error:", e);
      list = includeInactive ? staticProducts : staticProducts.filter((p) => p.isActive);
    }
  } else {
    list = includeInactive ? staticProducts : staticProducts.filter((p) => p.isActive);
  }

  if (options?.categorySlugOrId) {
    const cats = await getLiveCategories();
    const cat = cats.find(
      (c) => c.slug === options.categorySlugOrId || c.id === options.categorySlugOrId
    );
    if (cat) {
      return list.filter((p) => p.categoryId === cat.id);
    }
    return list.filter((p) => p.categoryId === options.categorySlugOrId);
  }

  return list;
}

export async function getLiveProductBySlug(slug: string): Promise<Product | undefined> {
  const env = await getAppCloudflareEnv();
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const row = await env.DB.prepare(
        "SELECT * FROM products WHERE slug = ? AND is_active = 1 LIMIT 1"
      )
        .bind(slug)
        .first<Record<string, unknown>>();
      if (row) return mapProductRow(row);
      return undefined;
    } catch (e) {
      console.error("[Store] getLiveProductBySlug D1 error:", e);
    }
  }
  return staticProducts.find((p) => p.slug === slug && p.isActive);
}

export async function getLiveProductById(id: string): Promise<Product | undefined> {
  const env = await getAppCloudflareEnv();
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const row = await env.DB.prepare("SELECT * FROM products WHERE id = ? LIMIT 1")
        .bind(id)
        .first<Record<string, unknown>>();
      if (row) return mapProductRow(row);
      return undefined;
    } catch (e) {
      console.error("[Store] getLiveProductById D1 error:", e);
    }
  }
  return staticProducts.find((p) => p.id === id);
}

export async function getLiveRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const all = await getLiveProducts();
  const sameCat = all.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
  if (sameCat.length >= limit) return sameCat.slice(0, limit);
  const others = all.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId);
  return [...sameCat, ...others].slice(0, limit);
}

export interface ProductUpsertInput {
  name: string;
  slug?: string;
  description: string;
  shortDescription: string;
  price: number;
  discountPrice?: number | null;
  categoryId: string;
  images: ProductImage[];
  videos?: ProductVideo[];
  specs: ProductSpecs;
  orderOptions?: ProductOrderOverrides;
  tags?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
}

async function ensureUniqueSlug(db: D1DatabaseLike, baseSlug: string, excludeId?: string): Promise<string> {
  const clean = slugify(baseSlug) || `produk-${Date.now()}`;
  let candidate = clean;
  let counter = 2;
  while (counter < 50) {
    const existing = excludeId
      ? await db.prepare("SELECT id FROM products WHERE slug = ? AND id != ? LIMIT 1").bind(candidate, excludeId).first()
      : await db.prepare("SELECT id FROM products WHERE slug = ? LIMIT 1").bind(candidate).first();
    if (!existing) return candidate;
    candidate = `${clean}-${counter}`;
    counter++;
  }
  return `${clean}-${Date.now()}`;
}

export async function createLiveProduct(input: ProductUpsertInput): Promise<Product> {
  const env = await getAppCloudflareEnv();
  if (!env.DB) {
    throw new Error("Database Cloudflare D1 (binding DB) belum terhubung.");
  }
  await ensureDatabaseReady(env.DB);

  const cats = await getLiveCategories();
  const cat = cats.find((c) => c.id === input.categoryId) || cats[0];
  const id = `prod-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const slug = await ensureUniqueSlug(env.DB, input.slug?.trim() || input.name);

  const normalizedImages: ProductImage[] = (input.images || [])
    .filter((img) => img && img.url)
    .map((img, i) => ({
      url: img.url.trim(),
      alt: (img.alt || `${input.name} - PayungJati Jepara ${i + 1}`).trim(),
      isPrimary: Boolean(img.isPrimary),
    }));
  if (normalizedImages.length > 0 && !normalizedImages.some((img) => img.isPrimary)) {
    normalizedImages[0].isPrimary = true;
  }

  const normalizedVideos: ProductVideo[] = (input.videos || [])
    .filter((v) => v && v.url)
    .map((v) => ({
      url: v.url.trim(),
      type: v.type === "youtube" ? "youtube" : "upload",
      title: v.title?.trim() || "",
      poster: v.poster?.trim() || undefined,
    }));

  const createdAt = new Date().toISOString();
  const metaTitle = input.metaTitle?.trim() || `${input.name} - Mebel Outdoor Jati Jepara | PayungJati`;
  const metaDescription =
    input.metaDescription?.trim() ||
    input.shortDescription?.trim() ||
    `Beli ${input.name} langsung dari produsen mebel kayu jati Jepara.`;

  await env.DB.prepare(
    `INSERT INTO products
      (id, name, slug, description, short_description, price, discount_price,
       category_id, category_name, images_json, videos_json, specs_json, order_options_json, tags_json,
       is_active, is_featured, views, meta_title, meta_description, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`
  )
    .bind(
      id,
      input.name.trim(),
      slug,
      input.description.trim(),
      input.shortDescription.trim(),
      Math.max(0, Math.round(Number(input.price) || 0)),
      input.discountPrice != null && Number(input.discountPrice) > 0
        ? Math.round(Number(input.discountPrice))
        : null,
      cat?.id || input.categoryId,
      cat?.name || "Meja Payung Kafe",
      JSON.stringify(normalizedImages),
      JSON.stringify(normalizedVideos),
      JSON.stringify(input.specs || {}),
      JSON.stringify(input.orderOptions || { useGlobalDefaults: true }),
      JSON.stringify((input.tags || []).map((t) => t.trim()).filter(Boolean)),
      input.isActive !== false ? 1 : 0,
      input.isFeatured ? 1 : 0,
      metaTitle,
      metaDescription,
      createdAt,
      createdAt
    )
    .run();

  await recalculateCategoryCounts(env.DB);
  const created = await getLiveProductById(id);
  if (!created) throw new Error("Gagal membaca produk yang baru disimpan.");
  return created;
}

export async function updateLiveProduct(
  id: string,
  input: Partial<ProductUpsertInput>
): Promise<Product> {
  const env = await getAppCloudflareEnv();
  if (!env.DB) {
    throw new Error("Database Cloudflare D1 (binding DB) belum terhubung.");
  }
  await ensureDatabaseReady(env.DB);

  const existing = await getLiveProductById(id);
  if (!existing) {
    throw new Error("Produk tidak ditemukan.");
  }

  const cats = await getLiveCategories();
  const nextCategoryId = input.categoryId ?? existing.categoryId;
  const cat = cats.find((c) => c.id === nextCategoryId);

  const nextName = input.name !== undefined ? input.name.trim() : existing.name;
  const nextSlug =
    input.slug !== undefined && input.slug.trim() !== existing.slug
      ? await ensureUniqueSlug(env.DB, input.slug.trim(), id)
      : existing.slug;

  let nextImages = existing.images;
  if (input.images !== undefined) {
    nextImages = input.images
      .filter((img) => img && img.url)
      .map((img, i) => ({
        url: img.url.trim(),
        alt: (img.alt || `${nextName} - PayungJati Jepara ${i + 1}`).trim(),
        isPrimary: Boolean(img.isPrimary),
      }));
    if (nextImages.length > 0 && !nextImages.some((img) => img.isPrimary)) {
      nextImages[0].isPrimary = true;
    }
  }

  let nextVideos = existing.videos || [];
  if (input.videos !== undefined) {
    nextVideos = input.videos
      .filter((v) => v && v.url)
      .map((v) => ({
        url: v.url.trim(),
        type: v.type === "youtube" ? "youtube" : "upload",
        title: v.title?.trim() || "",
        poster: v.poster?.trim() || undefined,
      }));
  }

  const nextPrice =
    input.price !== undefined ? Math.max(0, Math.round(Number(input.price) || 0)) : existing.price;
  const nextDiscount =
    input.discountPrice !== undefined
      ? input.discountPrice != null && Number(input.discountPrice) > 0
        ? Math.round(Number(input.discountPrice))
        : null
      : existing.discountPrice ?? null;

  await env.DB.prepare(
    `UPDATE products SET
       name = ?,
       slug = ?,
       description = ?,
       short_description = ?,
       price = ?,
       discount_price = ?,
       category_id = ?,
       category_name = ?,
       images_json = ?,
       videos_json = ?,
       specs_json = ?,
       order_options_json = ?,
       tags_json = ?,
       is_active = ?,
       is_featured = ?,
       meta_title = ?,
       meta_description = ?,
       updated_at = datetime('now')
     WHERE id = ?`
  )
    .bind(
      nextName,
      nextSlug,
      input.description !== undefined ? input.description.trim() : existing.description,
      input.shortDescription !== undefined ? input.shortDescription.trim() : existing.shortDescription,
      nextPrice,
      nextDiscount,
      nextCategoryId,
      cat?.name || existing.categoryName,
      JSON.stringify(nextImages),
      JSON.stringify(nextVideos),
      JSON.stringify(input.specs !== undefined ? input.specs : existing.specs),
      JSON.stringify(input.orderOptions !== undefined ? input.orderOptions : (existing.orderOptions || { useGlobalDefaults: true })),
      JSON.stringify(
        input.tags !== undefined
          ? input.tags.map((t) => t.trim()).filter(Boolean)
          : existing.tags
      ),
      (input.isActive !== undefined ? input.isActive : existing.isActive) ? 1 : 0,
      (input.isFeatured !== undefined ? input.isFeatured : existing.isFeatured) ? 1 : 0,
      input.metaTitle !== undefined ? input.metaTitle.trim() : existing.metaTitle ?? null,
      input.metaDescription !== undefined
        ? input.metaDescription.trim()
        : existing.metaDescription ?? null,
      id
    )
    .run();

  await recalculateCategoryCounts(env.DB);
  const updated = await getLiveProductById(id);
  if (!updated) throw new Error("Gagal membaca produk yang diperbarui.");
  return updated;
}

export async function deleteLiveProduct(id: string): Promise<void> {
  const env = await getAppCloudflareEnv();
  if (!env.DB) {
    throw new Error("Database Cloudflare D1 (binding DB) belum terhubung.");
  }
  await ensureDatabaseReady(env.DB);

  const existing = await getLiveProductById(id);
  if (!existing) return;

  await env.DB.prepare("DELETE FROM products WHERE id = ?").bind(id).run();
  await recalculateCategoryCounts(env.DB);

  // Best-effort R2 cleanup of uploaded product images/videos to keep 10GB free tier clean
  if (env.MEDIA_BUCKET) {
    const keys: string[] = [];
    for (const img of existing.images || []) {
      const k = extractR2KeyFromUrl(img.url, env);
      if (k) keys.push(k);
    }
    for (const vid of existing.videos || []) {
      if (vid.type === "upload") {
        const k = extractR2KeyFromUrl(vid.url, env);
        if (k) keys.push(k);
      }
    }
    if (keys.length > 0) {
      try {
        await env.MEDIA_BUCKET.delete(keys);
      } catch (e) {
        console.warn("[Store] R2 cleanup warning:", e);
      }
    }
  }
}

// ============================================================================
// BANNERS & BLOG
// ============================================================================

export async function getLiveBanners(): Promise<Banner[]> {
  const env = await getAppCloudflareEnv();
  if (env.DB) {
    try {
      await ensureDatabaseReady(env.DB);
      const { results } = await env.DB.prepare(
        "SELECT * FROM banners ORDER BY sort_order ASC, id ASC"
      ).all<Record<string, unknown>>();
      if (results.length > 0) {
        return results.map((r) => ({
          id: String(r.id),
          title: String(r.title),
          subtitle: String(r.subtitle ?? ""),
          image: String(r.image ?? ""),
          linkUrl: String(r.link_url ?? "/products"),
          ctaText: r.cta_text ? String(r.cta_text) : "Lihat Produk",
          isActive: Boolean(r.is_active),
          sortOrder: Number(r.sort_order ?? 0),
        }));
      }
    } catch (e) {
      console.error("[Store] getLiveBanners D1 error:", e);
    }
  }
  return staticBanners;
}

export async function updateLiveBanner(
  id: string,
  patch: Partial<Pick<Banner, "title" | "subtitle" | "image" | "linkUrl" | "ctaText" | "isActive">>
): Promise<Banner[]> {
  const env = await getAppCloudflareEnv();
  if (!env.DB) {
    throw new Error("Database Cloudflare D1 (binding DB) belum terhubung.");
  }
  await ensureDatabaseReady(env.DB);

  const current = (await getLiveBanners()).find((b) => b.id === id);
  if (!current) throw new Error("Banner tidak ditemukan.");

  await env.DB.prepare(
    `UPDATE banners SET title = ?, subtitle = ?, image = ?, link_url = ?, cta_text = ?, is_active = ? WHERE id = ?`
  )
    .bind(
      patch.title ?? current.title,
      patch.subtitle ?? current.subtitle,
      patch.image ?? current.image,
      patch.linkUrl ?? current.linkUrl,
      patch.ctaText ?? current.ctaText ?? "Lihat Produk",
      (patch.isActive !== undefined ? patch.isActive : current.isActive) ? 1 : 0,
      id
    )
    .run();

  return getLiveBanners();
}

export async function getLiveBlogPosts(): Promise<BlogPost[]> {
  return staticBlogPosts.filter((b) => b.isPublished);
}
