import { Product, Category, BlogPost, SiteSettings } from "@/types";
import {
  products as staticProducts,
  categories as staticCategories,
  blogPosts as staticBlogPosts,
  getCategoryBySlug as staticGetCategoryBySlug,
  getProductBySlug as staticGetProductBySlug,
  getProductsByCategory as staticGetProductsByCategory,
  getRelatedProducts as staticGetRelatedProducts,
  getBlogPostBySlug as staticGetBlogPostBySlug,
} from "@/lib/dummy-data";
import { siteSettings as defaultSiteSettings } from "@/lib/settings";

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
  first<T = unknown>(): Promise<T | null>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatement;
}

export interface CloudflareEnvLike {
  DB?: D1DatabaseLike;
  R2_PUBLIC_URL?: string;
}

function parseJsonSafe<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string") return (value as T) ?? fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function mapProductRow(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    originalId: row.original_id ? Number(row.original_id) : undefined,
    name: String(row.name),
    slug: String(row.slug),
    description: String(row.description ?? ""),
    shortDescription: String(row.short_description ?? ""),
    price: Number(row.price ?? 0),
    discountPrice: row.discount_price != null ? Number(row.discount_price) : null,
    categoryId: String(row.category_id),
    categoryName: String(row.category_name ?? ""),
    images: parseJsonSafe(row.images_json, []),
    specs: parseJsonSafe(row.specs_json, {}),
    tags: parseJsonSafe(row.tags_json, []),
    isActive: Boolean(row.is_active),
    isFeatured: Boolean(row.is_featured),
    views: Number(row.views ?? 0),
    metaTitle: row.meta_title ? String(row.meta_title) : undefined,
    metaDescription: row.meta_description ? String(row.meta_description) : undefined,
    createdAt: String(row.created_at ?? "2024-03-01"),
  };
}

/**
 * Decoupled Catalog Repository:
 * - Otomatis membaca dari Cloudflare D1 saat binding `env.DB` tersedia.
 * - Otomatis fallback ke data terkurasi lokal (dummy-data.ts) untuk dev / demo instan.
 */
export async function listProducts(env?: CloudflareEnvLike): Promise<Product[]> {
  if (env?.DB) {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM products WHERE is_active = 1 ORDER BY is_featured DESC, views DESC"
      ).all<Record<string, unknown>>();
      if (results.length > 0) return results.map(mapProductRow);
    } catch (e) {
      console.warn("[CatalogRepo] D1 fallback triggered for listProducts:", e);
    }
  }
  return staticProducts.filter((p) => p.isActive);
}

export async function findProductBySlug(
  slug: string,
  env?: CloudflareEnvLike
): Promise<Product | undefined> {
  if (env?.DB) {
    try {
      const row = await env.DB.prepare(
        "SELECT * FROM products WHERE slug = ? AND is_active = 1 LIMIT 1"
      )
        .bind(slug)
        .first<Record<string, unknown>>();
      if (row) return mapProductRow(row);
    } catch (e) {
      console.warn("[CatalogRepo] D1 fallback triggered for findProductBySlug:", e);
    }
  }
  return staticGetProductBySlug(slug);
}

export async function listCategories(env?: CloudflareEnvLike): Promise<Category[]> {
  if (env?.DB) {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM categories WHERE is_active = 1 ORDER BY id ASC"
      ).all<Record<string, unknown>>();
      if (results.length > 0) {
        return results.map((r) => ({
          id: String(r.id),
          name: String(r.name),
          slug: String(r.slug),
          description: String(r.description ?? ""),
          image: String(r.image ?? ""),
          icon: String(r.icon ?? ""),
          productCount: Number(r.product_count ?? 0),
          isActive: Boolean(r.is_active),
        }));
      }
    } catch (e) {
      console.warn("[CatalogRepo] D1 fallback triggered for listCategories:", e);
    }
  }
  return staticCategories.filter((c) => c.isActive);
}

export function findCategoryBySlug(slug: string): Category | undefined {
  return staticGetCategoryBySlug(slug);
}

export function listProductsByCategory(slugOrId: string): Product[] {
  return staticGetProductsByCategory(slugOrId);
}

export function listRelatedProducts(productOrId: Product | string, limit = 4): Product[] {
  return staticGetRelatedProducts(productOrId, limit);
}

export function listBlogPosts(): BlogPost[] {
  return staticBlogPosts.filter((b) => b.isPublished);
}

export function findBlogPostBySlug(slug: string): BlogPost | undefined {
  return staticGetBlogPostBySlug(slug);
}

export function getDefaultSiteSettings(): SiteSettings {
  return defaultSiteSettings;
}
