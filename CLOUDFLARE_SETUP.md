# Panduan Deploy Full Cloudflare — PayungJati Jepara

Website ini sudah dirancang menggunakan arsitektur **All-in-One Cloudflare**:
- **Cloudflare Workers (`@opennextjs/cloudflare`)**: Hosting Next.js 15 super cepat tanpa *cold sleep*.
- **Cloudflare D1 (SQLite Edge)**: Database katalog produk, kategori, artikel blog, banner, dan log inquiry WA (gratis 5 GB, tidak pernah auto-pause).
- **Cloudflare R2**: Penyimpanan foto produk dengan **biaya bandwidth (egress) Rp 0**.

---

## 1. Login ke Akun Cloudflare via Wrangler

```bash
npx wrangler login
```

---

## 2. Buat Database Cloudflare D1

```bash
npx wrangler d1 create payungjati-db
```

Salin `database_id` yang muncul di terminal, lalu tempelkan ke file `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "payungjati-db"
database_id = "PASTE-UUID-DARI-TERMINAL-DISINI"
```

### Inisialisasi Tabel & Import 20 Produk Awal

Untuk pengujian lokal:
```bash
npm run db:init:local
npm run db:seed:local
```

Untuk database produksi (remote):
```bash
npm run db:init:remote
npm run db:seed:remote
```

---

## 3. Buat Bucket Storage Foto di Cloudflare R2

```bash
npx wrangler r2 bucket create payungjati-media
```

1. Buka **Cloudflare Dashboard → R2 → `payungjati-media` → Settings**.
2. Sambungkan Custom Domain, misalnya `media.payungjati.com` (atau aktifkan Public `r2.dev` URL).
3. Jalankan script migrasi otomatis untuk memindahkan seluruh foto dari WordPress lama (`payungjati.com/wp-content/uploads/...`) ke Cloudflare R2 agar aman saat WordPress lama dimatikan:

```bash
R2_PUBLIC_URL=https://media.payungjati.com npm run media:migrate
```

4. Setelah upload selesai, perbarui URL foto di database D1:

```bash
npx wrangler d1 execute payungjati-db --remote --file=./cloudflare/d1/update-r2-urls.sql
```

---

## 4. Build & Deploy ke Cloudflare

Preview lokal di runtime Cloudflare:
```bash
npm run preview:cf
```

Deploy langsung ke produksi:
```bash
npm run deploy:cf
```

---

## Catatan Arsitektur (Decoupled Repository Pattern)

Seluruh akses data disiapkan melalui `lib/repositories/catalog.ts`:
- **Mode Demo / Dev Lokal**: Otomatis membaca 20 produk real dari `lib/dummy-data.ts` tanpa perlu kredensial apa pun.
- **Mode Produksi Cloudflare**: Saat binding `DB` aktif di Cloudflare Workers, repository otomatis mengambil data dari tabel **Cloudflare D1** dengan fallback aman.
