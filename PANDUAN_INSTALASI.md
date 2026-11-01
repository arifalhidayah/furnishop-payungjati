# PANDUAN INSTALASI - FurniShop Pro
# Panduan Lengkap Setup Website Furniture E-Commerce
================================================================
Versi: 1.0 | Dibuat untuk: Client FurniShop Pro
================================================================

Selamat datang! Panduan ini akan membantu Anda menjalankan website
FurniShop Pro dari awal hingga bisa diakses secara online.
Ikuti setiap langkah dengan urut dan teliti.


================================================================
DAFTAR ISI
================================================================

  BAGIAN A - Persiapan (wajib dilakukan sekali)
    A1. Install Node.js
    A2. Install Git
    A3. Daftar Akun Supabase (database)
    A4. Daftar Akun Cloudflare (hosting + penyimpanan foto)
    A5. Daftar Akun GitHub (tempat menyimpan kode)

  BAGIAN B - Setup Project di Komputer
    B1. Download / Clone source code
    B2. Install semua dependensi
    B3. Buat file konfigurasi (.env.local)
    B4. Jalankan website di komputer (mode lokal)

  BAGIAN C - Setup Database Supabase
    C1. Buat project baru di Supabase
    C2. Catat URL dan API Key

  BAGIAN D - Setup Penyimpanan Foto (Cloudflare R2)
    D1. Aktifkan R2 di Cloudflare
    D2. Buat bucket penyimpanan
    D3. Buat API token

  BAGIAN E - Deploy ke Internet (Cloudflare Pages)
    E1. Upload kode ke GitHub
    E2. Hubungkan ke Cloudflare Pages
    E3. Isi variabel konfigurasi
    E4. Deploy dan cek hasilnya

  BAGIAN F - Pasang Domain Sendiri (opsional)
    F1. Tambahkan domain custom di Cloudflare Pages

  BAGIAN G - Troubleshooting (jika ada masalah)


================================================================
BAGIAN A - PERSIAPAN
================================================================

--------------------------------------------------------------
A1. Install Node.js
--------------------------------------------------------------

Node.js adalah software yang dibutuhkan untuk menjalankan website
ini di komputer Anda.

Langkah-langkah:
  1. Buka browser, kunjungi: https://nodejs.org
  2. Klik tombol besar bertuliskan "LTS" (versi stabil)
  3. Download file installer (.msi untuk Windows)
  4. Jalankan file yang sudah didownload, klik Next terus sampai selesai
  5. Setelah selesai, buka Command Prompt (tekan Win+R, ketik cmd, Enter)
  6. Ketik perintah berikut dan tekan Enter:

     node --version

  7. Jika muncul angka seperti "v20.x.x" maka Node.js berhasil dipasang

CATATAN: Jika belum muncul angka, coba restart komputer dulu.


--------------------------------------------------------------
A2. Install Git
--------------------------------------------------------------

Git digunakan untuk download dan mengelola kode website.

Langkah-langkah:
  1. Buka browser, kunjungi: https://git-scm.com/downloads
  2. Klik "Windows" untuk download
  3. Jalankan installer, klik Next terus (pilihan default sudah cukup)
  4. Setelah selesai, buka Command Prompt baru
  5. Ketik:

     git --version

  6. Jika muncul angka versi, Git berhasil dipasang


--------------------------------------------------------------
A3. Daftar Akun Supabase (GRATIS)
--------------------------------------------------------------

Supabase adalah layanan database online gratis yang digunakan
untuk menyimpan data produk, kategori, blog, dll.

Batas gratis Supabase:
  - Penyimpanan database: 500 MB (cukup untuk ribuan produk)
  - Bandwidth: 5 GB/bulan
  - PERHATIAN: Project akan "tidur" jika tidak ada aktivitas
    selama 7 hari. Solusi: aktifkan kembali atau upgrade ke
    paket Pro ($25/bulan)

Langkah-langkah daftar:
  1. Buka: https://supabase.com
  2. Klik "Start your project" atau "Sign Up"
  3. Daftar menggunakan email atau akun GitHub
  4. Verifikasi email jika diminta
  5. Selesai! Anda sudah punya akun Supabase


--------------------------------------------------------------
A4. Daftar Akun Cloudflare (GRATIS)
--------------------------------------------------------------

Cloudflare digunakan untuk DUA hal:
  - Cloudflare Pages: hosting website (gratis, boleh komersial)
  - Cloudflare R2: penyimpanan foto produk (gratis 10GB/bulan)

Langkah-langkah daftar:
  1. Buka: https://cloudflare.com
  2. Klik "Sign Up" di pojok kanan atas
  3. Isi email dan password, lalu klik "Create Account"
  4. Verifikasi email
  5. Selesai!


--------------------------------------------------------------
A5. Daftar Akun GitHub (GRATIS)
--------------------------------------------------------------

GitHub digunakan untuk menyimpan dan mengelola kode website.
Ini juga yang menghubungkan kode ke Cloudflare Pages.

Langkah-langkah daftar:
  1. Buka: https://github.com
  2. Klik "Sign up"
  3. Isi username, email, dan password
  4. Verifikasi dengan menjawab puzzle yang muncul
  5. Cek email dan klik link verifikasi
  6. Selesai!


================================================================
BAGIAN B - SETUP PROJECT DI KOMPUTER
================================================================

--------------------------------------------------------------
B1. Download / Clone Source Code
--------------------------------------------------------------

Anda akan menyalin semua file website ke komputer Anda.

Cara 1 - Jika mendapat file ZIP:
  1. Ekstrak file ZIP ke folder yang mudah ditemukan
     Contoh: C:\Projects\furnishop
  2. Lanjut ke langkah B2

Cara 2 - Jika mendapat link GitHub repository:
  1. Buka Command Prompt
  2. Navigasi ke folder tempat Anda ingin menyimpan project:

     cd C:\Projects

  3. Jalankan perintah (ganti URL dengan yang diberikan):

     git clone https://github.com/username/furnishop.git

  4. Masuk ke folder project:

     cd furnishop


--------------------------------------------------------------
B2. Install Semua Dependensi
--------------------------------------------------------------

Dependensi adalah library/plugin yang dibutuhkan website.
Proses ini hanya perlu dilakukan SEKALI.

Langkah-langkah:
  1. Buka Command Prompt
  2. Masuk ke folder project (sesuaikan dengan lokasi Anda):

     cd C:\Projects\furnishop

  3. Jalankan perintah install:

     npm install

  4. Tunggu hingga selesai (bisa 2-5 menit tergantung kecepatan internet)
  5. Jika muncul pesan "added XXX packages" maka berhasil

CATATAN: Jika ada pesan error merah, coba jalankan lagi.
Jika masih error, hubungi support kami.


--------------------------------------------------------------
B3. Buat File Konfigurasi (.env.local)
--------------------------------------------------------------

File ini berisi "kata sandi" dan pengaturan rahasia website Anda.
File ini TIDAK boleh dibagikan ke siapapun.

Langkah-langkah:
  1. Di folder project, cari file bernama ".env.example"
  2. Salin (copy) file tersebut
  3. Ganti nama salinannya menjadi ".env.local"
     (perhatikan: ada titik di depan nama file)
  4. Buka file .env.local dengan Notepad atau VS Code
  5. Isi setiap baris sesuai panduan di Bagian C dan D

  Contoh isi file .env.local yang sudah diisi:

     NEXT_PUBLIC_SUPABASE_URL=https://abcdefgh.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...panjang...
     CLOUDFLARE_ACCOUNT_ID=abc123def456
     CLOUDFLARE_R2_ACCESS_KEY=your-access-key
     CLOUDFLARE_R2_SECRET_KEY=your-secret-key
     CLOUDFLARE_R2_BUCKET_NAME=furnishop-assets
     NEXT_PUBLIC_R2_PUBLIC_URL=https://pub-xxx.r2.dev
     NEXT_PUBLIC_SITE_URL=https://namadomain-anda.com

  6. Simpan file setelah diisi


--------------------------------------------------------------
B4. Jalankan Website di Komputer (Mode Lokal)
--------------------------------------------------------------

Ini untuk melihat tampilan website sebelum dipublish ke internet.

Langkah-langkah:
  1. Buka Command Prompt
  2. Masuk ke folder project:

     cd C:\Projects\furnishop

  3. Jalankan perintah:

     npm run dev

  4. Tunggu hingga muncul pesan:
     "Ready in Xs" atau "Local: http://localhost:3000"

  5. Buka browser dan kunjungi: http://localhost:3000

  6. Website Anda sudah bisa dilihat di komputer!

Untuk menghentikan server: tekan Ctrl+C di Command Prompt


================================================================
BAGIAN C - SETUP DATABASE SUPABASE
================================================================

--------------------------------------------------------------
C1. Buat Project Baru di Supabase
--------------------------------------------------------------

  1. Login ke https://supabase.com
  2. Klik tombol "New Project"
  3. Pilih organisasi Anda (biasanya nama akun Anda)
  4. Isi form:
     - Name: furnishop (atau nama toko Anda)
     - Database Password: buat password yang kuat, SIMPAN baik-baik!
     - Region: pilih "Southeast Asia (Singapore)" untuk performa terbaik
  5. Klik "Create new project"
  6. Tunggu 1-2 menit sampai project selesai dibuat


--------------------------------------------------------------
C2. Catat URL dan API Key
--------------------------------------------------------------

  1. Di dashboard project Supabase, klik "Settings" (ikon roda gigi)
  2. Klik "API" di menu kiri
  3. Catat dua informasi berikut:

     Project URL:
     Contoh: https://abcdefghijkl.supabase.co
     >> Isi ke: NEXT_PUBLIC_SUPABASE_URL di file .env.local

     Project API Keys - anon (public):
     Contoh: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     >> Isi ke: NEXT_PUBLIC_SUPABASE_ANON_KEY di file .env.local

  PENTING: Jangan bagikan "service_role" key ke siapapun!
  Yang dipakai hanya "anon" key.


================================================================
BAGIAN D - SETUP PENYIMPANAN FOTO (CLOUDFLARE R2)
================================================================

--------------------------------------------------------------
D1. Aktifkan R2 di Cloudflare
--------------------------------------------------------------

  1. Login ke https://dash.cloudflare.com
  2. Di menu kiri, cari dan klik "R2 Object Storage"
  3. Jika belum aktif, klik "Purchase R2 Plan" (tetap gratis sampai 10GB)
  4. Masukkan informasi kartu kredit untuk verifikasi
     (TIDAK akan ditagih selama masih dalam batas gratis)


--------------------------------------------------------------
D2. Buat Bucket Penyimpanan
--------------------------------------------------------------

  1. Di halaman R2, klik "Create bucket"
  2. Isi nama bucket: furnishop-assets (atau nama pilihan Anda)
  3. Pilih Region: Automatic
  4. Klik "Create bucket"
  5. Setelah bucket dibuat, klik bucket tersebut
  6. Klik tab "Settings"
  7. Di bagian "Public Access", klik "Allow Access"
     (ini agar foto produk bisa dilihat pengunjung website)
  8. Catat "Public Bucket URL" yang muncul
     Contoh: https://pub-abc123.r2.dev
     >> Isi ke: NEXT_PUBLIC_R2_PUBLIC_URL di file .env.local


--------------------------------------------------------------
D3. Buat API Token untuk R2
--------------------------------------------------------------

  1. Di dashboard Cloudflare, buka menu kiri dan klik "Storage & databases" > "Object Storage" (Halaman R2)
  2. Di halaman R2, cari dan klik tulisan "Manage R2 API Tokens" (di kanan atas)
  3. Klik tombol "Create API token"
  4. Isi Token name: FurniShop R2
  5. Di bagian Permissions, pilih "Object Read & Write"
  6. Scroll ke bawah dan klik "Create API Token"
  8. Akan muncul 2 kunci rahasia (hanya ditampilkan SEKALI!):
     - "Access Key ID" >> Isi ke: CLOUDFLARE_R2_ACCESS_KEY di .env.local
     - "Secret Access Key" >> Isi ke: CLOUDFLARE_R2_SECRET_KEY di .env.local

  Untuk mendapatkan Account ID:
  1. Kembali ke dashboard Cloudflare
  2. Cara termudah: lihat URL browser Anda. Account ID adalah kode acak 32 karakter setelah dash.cloudflare.com/
     >> Isi ke: CLOUDFLARE_ACCOUNT_ID di file .env.local


================================================================
BAGIAN E - DEPLOY KE INTERNET (CLOUDFLARE PAGES)
================================================================

--------------------------------------------------------------
E1. Upload Kode ke GitHub
--------------------------------------------------------------

  Cara membuat repository baru di GitHub:
  1. Login ke https://github.com
  2. Klik tanda "+" di pojok kanan atas > "New repository"
  3. Isi:
     - Repository name: furnishop
     - Pilih "Private" (kode tidak bisa dilihat orang lain)
  4. Klik "Create repository"

  Upload kode ke GitHub (lewat Command Prompt):
  1. Buka Command Prompt, masuk ke folder project
  2. Jalankan perintah-perintah berikut satu per satu:

     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/USERNAME/furnishop.git
     git push -u origin main

     (Ganti USERNAME dengan username GitHub Anda)

  3. Masukkan username dan password GitHub jika diminta


--------------------------------------------------------------
E2. Hubungkan ke Cloudflare Pages
--------------------------------------------------------------

  1. Login ke https://dash.cloudflare.com
  2. Di menu kiri, klik "Workers & Pages"
  3. Klik "Create application"
  4. Pilih tab "Pages"
  5. Klik "Connect to Git"
  6. Pilih "GitHub" dan authorize Cloudflare untuk akses GitHub
  7. Cari dan pilih repository "furnishop"
  8. Klik "Begin setup"


--------------------------------------------------------------
E3. Isi Konfigurasi Build
--------------------------------------------------------------

  Di halaman konfigurasi build, isi:
  - Project name: furnishop (atau nama toko Anda)
  - Production branch: main
  - Framework preset: Next.js
  - Build command: npx @cloudflare/next-on-pages@1
  - Build output directory: .vercel/output/static

  Scroll ke bagian "Environment variables":
  Klik "Add variable" untuk setiap baris berikut:

  +----------------------------------+---------------------------+
  | Variable name                    | Value                     |
  +----------------------------------+---------------------------+
  | NEXT_PUBLIC_SUPABASE_URL         | (dari Supabase)           |
  | NEXT_PUBLIC_SUPABASE_ANON_KEY    | (dari Supabase)           |
  | CLOUDFLARE_ACCOUNT_ID            | (dari Cloudflare)         |
  | CLOUDFLARE_R2_ACCESS_KEY         | (dari R2 API Token)       |
  | CLOUDFLARE_R2_SECRET_KEY         | (dari R2 API Token)       |
  | CLOUDFLARE_R2_BUCKET_NAME        | furnishop-assets          |
  | NEXT_PUBLIC_R2_PUBLIC_URL        | https://pub-xxx.r2.dev    |
  | NEXT_PUBLIC_SITE_URL             | https://namadomain.com    |
  +----------------------------------+---------------------------+

  Setelah semua terisi, klik "Save and Deploy"


--------------------------------------------------------------
E4. Deploy dan Cek Hasilnya
--------------------------------------------------------------

  1. Cloudflare akan mulai proses build (3-10 menit)
  2. Anda bisa melihat progress di halaman deployment
  3. Jika berhasil, muncul tanda centang hijau "Success"
  4. Klik "Visit site" untuk melihat website Anda online
  5. URL default: https://furnishop.pages.dev
     (bisa diubah ke domain sendiri - lihat Bagian F)

  Jika gagal (tanda merah):
  - Klik "View build log" untuk melihat pesan error
  - Foto/copy pesan error dan hubungi support kami


================================================================
BAGIAN F - PASANG DOMAIN SENDIRI (OPSIONAL)
================================================================

Jika Anda punya domain sendiri (contoh: tokofurniture.com),
ikuti langkah berikut:

  1. Di Cloudflare Pages, buka project Anda
  2. Klik tab "Custom domains"
  3. Klik "Set up a custom domain"
  4. Masukkan domain Anda: tokofurniture.com
  5. Klik "Continue"
  6. Ikuti instruksi untuk mengubah DNS domain Anda
     - Jika domain sudah di Cloudflare: otomatis terhubung
     - Jika domain di tempat lain (Niagahoster, Rumahweb, dll):
       tambahkan CNAME record yang ditunjukkan Cloudflare
  7. Tunggu 5-30 menit untuk DNS aktif
  8. Website Anda sekarang bisa diakses via domain sendiri!

Cara beli domain murah di Indonesia:
  - Niagahoster: https://niagahoster.co.id (mulai Rp 14.000/tahun)
  - Rumahweb: https://rumahweb.com
  - Domainesia: https://domainesia.com


================================================================
BAGIAN G - TROUBLESHOOTING
================================================================

--------------------------------------------------------------
Masalah: "npm install" error
--------------------------------------------------------------
  Solusi:
  1. Coba hapus folder "node_modules" jika ada
  2. Jalankan lagi: npm install
  3. Jika masih error, coba: npm install --legacy-peer-deps

--------------------------------------------------------------
Masalah: Website tidak mau jalan di lokal
--------------------------------------------------------------
  Solusi:
  1. Pastikan Node.js sudah terinstall: node --version
  2. Pastikan sudah di folder project yang benar
  3. Cek apakah port 3000 sudah dipakai aplikasi lain
  4. Coba jalankan di port berbeda: npm run dev -- -p 3001
  5. Buka http://localhost:3001 di browser

--------------------------------------------------------------
Masalah: Build di Cloudflare Pages gagal
--------------------------------------------------------------
  Solusi:
  1. Buka log error, cari baris yang diawali "Error:"
  2. Pastikan semua environment variables sudah diisi dengan benar
  3. Pastikan tidak ada spasi di awal/akhir nilai variabel
  4. Coba trigger ulang deployment dengan klik "Retry deployment"

--------------------------------------------------------------
Masalah: Foto produk tidak muncul
--------------------------------------------------------------
  Solusi:
  1. Cek apakah NEXT_PUBLIC_R2_PUBLIC_URL sudah benar
  2. Cek apakah bucket R2 sudah diset "Allow Access" (Public)
  3. Coba akses URL foto langsung di browser

--------------------------------------------------------------
Masalah: Database tidak terhubung
--------------------------------------------------------------
  Solusi:
  1. Login ke Supabase, cek apakah project masih aktif
     (project gratis bisa "tidur" setelah 7 hari tidak aktif)
  2. Klik "Restore project" jika project dalam status paused
  3. Cek kembali NEXT_PUBLIC_SUPABASE_URL dan ANON_KEY

--------------------------------------------------------------
Masih bermasalah?
--------------------------------------------------------------
  Hubungi support kami:
  - Kirim screenshot error yang muncul
  - Sebutkan di bagian mana Anda mengalami masalah
  - Kami siap membantu!


================================================================
SELAMAT! Website Anda sudah siap digunakan.
================================================================

Langkah selanjutnya setelah website online:
  1. Buka /admin di browser Anda untuk masuk ke panel admin
  2. Ubah nomor WhatsApp dan template pesan di Pengaturan
  3. Hapus produk dummy dan tambahkan produk Anda sendiri
  4. Ganti nama toko dan informasi di Pengaturan
  5. Baca PANDUAN_PENGATURAN.md untuk detail lebih lanjut

Terima kasih telah menggunakan FurniShop Pro!
