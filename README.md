# FurniShop Pro -- Premium Furniture E-Commerce

Website e-commerce furniture modern dengan desain minimalis, admin dashboard, dan integrasi WhatsApp.

## Fitur Utama

- Katalog produk lengkap dengan filter & pencarian
- Mobile-first & responsive (bottom navigation)
- Tombol "Beli via WhatsApp" di setiap produk (template customizable)
- SEO-ready (sitemap.xml otomatis, robots.txt, schema JSON-LD, meta tags)
- Admin dashboard (manajemen produk, kategori, blog, pengaturan)
- Cloudflare Pages hosting (gratis & boleh komersial)
- Supabase database (gratis 500MB)

## Tech Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS v4
- Supabase (database & auth)
- Cloudflare R2 (penyimpanan foto)
- Cloudflare Pages (hosting)

## Quick Start

### 1. Clone & Install

    git clone <repo-url>
    cd furnishop
    npm install

### 2. Setup Environment

    cp .env.example .env.local
    # Isi variabel di .env.local dengan kredensial Anda

### 3. Jalankan Lokal

    npm run dev
    # Buka http://localhost:3000

## Deploy ke Cloudflare Pages (Gratis)

1. Push repository ke GitHub
2. Buka https://pages.cloudflare.com
3. Connect repo GitHub Anda
4. Set build command: npm run build
5. Set output directory: .next
6. Tambahkan environment variables dari .env.example
7. Deploy!

## Struktur Proyek

    furnishop/
    +-- app/                  # Halaman & routes (Next.js App Router)
    |   +-- products/         # Katalog & detail produk
    |   +-- category/         # Halaman per kategori
    |   +-- blog/             # Blog & artikel
    |   +-- about/            # Halaman tentang kami
    |   +-- contact/          # Halaman kontak
    |   +-- search/           # Halaman pencarian
    |   +-- admin/            # Admin dashboard
    +-- components/           # React components
    |   +-- layout/           # Header, Footer, BottomNav
    |   +-- product/          # ProductCard, ProductGallery
    |   +-- admin/            # AdminSidebar
    +-- lib/                  # Utilities & data
    |   +-- dummy-data.ts     # Data dummy (ganti dengan Supabase)
    |   +-- utils.ts          # Helper functions
    |   +-- whatsapp.ts       # WA link builder
    |   +-- settings.ts       # Konfigurasi toko
    +-- types/                # TypeScript types

## Kustomisasi

### Ganti Data Toko
Edit lib/settings.ts untuk mengubah nama toko, nomor WA, alamat, dll.

### Ganti Nomor & Template WhatsApp
Buka /admin/settings di browser, ubah nomor WA dan template pesan langsung dari UI.

### Ganti Produk
Edit lib/dummy-data.ts untuk data lokal, atau integrasikan dengan Supabase
untuk database produk yang sesungguhnya.

### Ganti Warna Tema

Edit CSS variables di app/globals.css:

    :root {
      --color-primary: #1A1A2E;   /* warna utama (navy) */
      --color-accent:  #C9A96E;   /* warna aksen (gold) */
    }

## Environment Variables

Lihat file .env.example untuk daftar lengkap variabel yang dibutuhkan:

- NEXT_PUBLIC_SUPABASE_URL        -- URL project Supabase
- NEXT_PUBLIC_SUPABASE_ANON_KEY   -- Anon key Supabase
- CLOUDFLARE_ACCOUNT_ID           -- Account ID Cloudflare
- CLOUDFLARE_R2_ACCESS_KEY        -- Access key R2
- CLOUDFLARE_R2_SECRET_KEY        -- Secret key R2
- CLOUDFLARE_R2_BUCKET_NAME       -- Nama bucket R2
- NEXT_PUBLIC_R2_PUBLIC_URL       -- URL publik bucket R2
- NEXT_PUBLIC_SITE_URL            -- URL domain website

## Halaman & Routes

| Halaman            | URL                          |
|--------------------|------------------------------|
| Homepage           | /                            |
| Katalog Produk     | /products                    |
| Detail Produk      | /products/[slug]             |
| Kategori           | /category/[slug]             |
| Pencarian          | /search                      |
| Tentang Kami       | /about                       |
| Blog               | /blog                        |
| Detail Blog        | /blog/[slug]                 |
| Kontak             | /contact                     |
| Admin Dashboard    | /admin                       |
| Admin Produk       | /admin/products              |
| Tambah Produk      | /admin/products/new          |
| Admin Pengaturan   | /admin/settings              |

## Lisensi & Penggunaan

Source code ini bebas digunakan untuk keperluan komersial.
Dilarang menjual ulang kode ini tanpa modifikasi signifikan.

## Support

Hubungi kami melalui WhatsApp atau email untuk pertanyaan
tentang instalasi, kustomisasi, dan penggunaan.