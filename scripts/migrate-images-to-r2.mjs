#!/usr/bin/env node
/**
 * Script Migrasi Foto Produk PayungJati.com -> Cloudflare R2
 *
 * Cara pakai:
 *   1. Pastikan sudah login Wrangler: npx wrangler login
 *   2. Pastikan bucket R2 sudah dibuat: npx wrangler r2 bucket create payungjati-media
 *   3. Jalankan:
 *        R2_PUBLIC_URL=https://media.payungjati.com node scripts/migrate-images-to-r2.mjs
 *      Atau mode dry-run (download lokal saja tanpa upload ke R2):
 *        DRY_RUN=1 node scripts/migrate-images-to-r2.mjs
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const DUMMY_FILE = path.join(ROOT, "lib/dummy-data.ts");
const TMP_DIR = path.join(ROOT, ".tmp-r2-media");
const OUT_MAP = path.join(ROOT, "cloudflare/r2-image-map.json");
const OUT_SQL = path.join(ROOT, "cloudflare/d1/update-r2-urls.sql");

const BUCKET = process.env.R2_BUCKET || "payungjati-media";
const PUBLIC_BASE = (process.env.R2_PUBLIC_URL || "https://media.payungjati.com").replace(/\/$/, "");
const DRY_RUN = process.env.DRY_RUN === "1";

const content = fs.readFileSync(DUMMY_FILE, "utf8");
const urlRegex = /https:\/\/payungjati\.com\/wp-content\/uploads\/[^"'\s)]+/g;
const uniqueUrls = [...new Set(content.match(urlRegex) || [])];

console.log(`Ditemukan ${uniqueUrls.length} URL gambar unik dari payungjati.com.`);
fs.mkdirSync(TMP_DIR, { recursive: true });

const mapping = {};
const sqlLines = [
  "-- Auto-generated SQL untuk mengganti URL gambar WordPress lama ke Cloudflare R2",
];

for (const [idx, url] of uniqueUrls.entries()) {
  const filename = path.basename(new URL(url).pathname);
  const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const r2Key = `products/${safeName}`;
  const localFile = path.join(TMP_DIR, safeName);

  console.log(`[${idx + 1}/${uniqueUrls.length}] Downloading ${safeName}...`);
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`  ! Gagal download (${res.status}): ${url}`);
    continue;
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(localFile, buffer);

  const ext = path.extname(safeName).toLowerCase();
  const contentType =
    ext === ".png" ? "image/png" : ext === ".webp" ? "image/webp" : "image/jpeg";

  if (!DRY_RUN) {
    console.log(`  -> Uploading to R2: ${BUCKET}/${r2Key}`);
    execFileSync(
      "npx",
      [
        "wrangler",
        "r2",
        "object",
        "put",
        `${BUCKET}/${r2Key}`,
        "--file",
        localFile,
        "--content-type",
        contentType,
        "--remote",
      ],
      { stdio: "inherit" }
    );
  } else {
    console.log(`  -> [DRY_RUN] Disimpan lokal di ${localFile}`);
  }

  const newUrl = `${PUBLIC_BASE}/${r2Key}`;
  mapping[url] = newUrl;

  const escOld = url.replace(/'/g, "''");
  const escNew = newUrl.replace(/'/g, "''");
  sqlLines.push(
    `UPDATE products SET images_json = REPLACE(images_json, '${escOld}', '${escNew}');`,
    `UPDATE categories SET image = REPLACE(image, '${escOld}', '${escNew}');`,
    `UPDATE blog_posts SET cover_image = REPLACE(cover_image, '${escOld}', '${escNew}');`,
    `UPDATE banners SET image = REPLACE(image, '${escOld}', '${escNew}');`
  );
}

fs.mkdirSync(path.dirname(OUT_MAP), { recursive: true });
fs.writeFileSync(OUT_MAP, JSON.stringify(mapping, null, 2) + "\n");
fs.writeFileSync(OUT_SQL, sqlLines.join("\n") + "\n");

console.log("\nSelesai!");
console.log(`- Mapping JSON : ${OUT_MAP}`);
console.log(`- SQL Update   : ${OUT_SQL}`);
if (!DRY_RUN) {
  console.log("Jalankan update URL di D1:");
  console.log("  npx wrangler d1 execute payungjati-db --remote --file=./cloudflare/d1/update-r2-urls.sql");
}
