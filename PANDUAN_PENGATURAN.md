# PANDUAN PENGATURAN WEBSITE - FurniShop Pro
# Panduan Lengkap Mengelola dan Mengkustomisasi Website
================================================================
Versi: 1.0 | Dibuat untuk: Client FurniShop Pro
================================================================

Panduan ini menjelaskan cara mengatur tampilan website, mengelola
produk, mengatur WhatsApp, dan mengkustomisasi sesuai kebutuhan
toko Anda.


================================================================
DAFTAR ISI
================================================================

  BAGIAN 1 - Pengaturan Dasar Toko
    1.1 Ganti Nama Toko, Tagline, dan Info Kontak
    1.2 Ganti Nomor & Template Pesan WhatsApp
    1.3 Ganti Warna Tema Website

  BAGIAN 2 - Mengelola Produk (via Admin Panel)
    2.1 Cara Masuk ke Admin Panel
    2.2 Melihat Daftar Produk
    2.3 Menambah Produk Baru
    2.4 Mengubah/Edit Produk
    2.5 Menonaktifkan/Menghapus Produk
    2.6 Menyusun Produk Unggulan

  BAGIAN 3 - Mengelola Kategori

  BAGIAN 4 - Mengelola Blog & Artikel

  BAGIAN 5 - Mengatur Banner Homepage

  BAGIAN 6 - SEO (Optimasi Mesin Pencari)
    6.1 Pengertian SEO
    6.2 Cara Mengisi SEO untuk Setiap Produk
    6.3 Cara Submit ke Google Search Console

  BAGIAN 7 - Ganti Foto dan Gambar

  BAGIAN 8 - Kustomisasi Tampilan (Lanjutan)
    8.1 Ganti Font / Huruf
    8.2 Ganti Warna
    8.3 Ganti Logo

  BAGIAN 9 - Tips dan Praktik Terbaik


================================================================
BAGIAN 1 - PENGATURAN DASAR TOKO
================================================================

--------------------------------------------------------------
1.1 Ganti Nama Toko, Tagline, dan Info Kontak
--------------------------------------------------------------

Semua informasi dasar toko ada di satu file:
  File: lib/settings.ts

Buka file tersebut dengan VS Code atau Notepad++.
Anda akan melihat isi seperti ini:

  export const siteSettings = {
    siteName: "LuxiWood",            << Ganti dengan nama toko Anda
    tagline: "Crafted for Your Living Space",  << Slogan toko
    waNumber: "6285293382850",       << Nomor WhatsApp (lihat 1.2)
    waTemplate: "...",               << Template pesan WA (lihat 1.2)
    address: "Jl. Furniture No. 123, Jakarta",  << Alamat toko
    email: "hello@luxiwood.id",      << Email toko
    phone: "+62 852-9338-2850",      << Nomor telepon
    instagram: "luxiwood.id",        << Username Instagram (tanpa @)
    facebook: "luxiwood",            << Username Facebook
  };

CARA EDIT:
  1. Buka file lib/settings.ts
  2. Ganti nilai di antara tanda kutip " "
  3. Simpan file (Ctrl+S)
  4. Jika di lokal: refresh browser untuk melihat perubahan
  5. Jika sudah online: push ke GitHub, website otomatis update

CONTOH SETELAH DIUBAH:
  siteName: "Toko Mebel Jaya",
  tagline: "Furniture Berkualitas Harga Terjangkau",
  address: "Jl. Raya Furniture No. 45, Surabaya 60123",
  email: "info@tokomebelj aya.com",
  phone: "+62 813-9999-8888",
  instagram: "tokomebelj aya",


--------------------------------------------------------------
1.2 Ganti Nomor & Template Pesan WhatsApp
--------------------------------------------------------------

CARA LEBIH MUDAH: Melalui Admin Panel
  1. Buka website Anda, tambahkan /admin di URL
     Contoh: https://toko-anda.com/admin
  2. Klik "Pengaturan" di menu kiri
  3. Ubah nomor WA dan template pesan
  4. Klik "Simpan Pengaturan"

Format nomor WhatsApp yang benar:
  - Gunakan kode negara tanpa tanda +
  - Indonesia: awali dengan 62
  - Contoh benar:   628123456789
  - Contoh salah:   +628123456789  (ada tanda +)
  - Contoh salah:   08123456789    (awali 0)

Template pesan WhatsApp:
  Template adalah teks pesan yang otomatis terisi saat
  pembeli klik tombol "Beli via WhatsApp".

  Variabel yang bisa digunakan:
    {name}  = diganti otomatis dengan nama produk
    {price} = diganti otomatis dengan harga produk
    {url}   = diganti otomatis dengan link halaman produk

  Contoh template:
    Halo kak, saya tertarik dengan:
    Produk : {name}
    Harga  : {price}
    Link   : {url}

    Apakah masih tersedia? Terima kasih!

  Contoh hasil (yang diterima WhatsApp Anda):
    Halo kak, saya tertarik dengan:
    Produk : Sofa Oslo Minimalis 3-Seater
    Harga  : Rp 7.200.000
    Link   : https://toko-anda.com/products/sofa-oslo

    Apakah masih tersedia? Terima kasih!


--------------------------------------------------------------
1.3 Ganti Warna Tema Website
--------------------------------------------------------------

Warna website bisa diubah di:
  File: app/globals.css
  (Bagian paling atas file, di dalam ":root { ... }")

Warna utama yang bisa diubah:

  --color-primary: #1A1A2E;
    >> Warna utama (header, tombol utama, footer)
    >> Default: Navy gelap

  --color-accent: #C9A96E;
    >> Warna aksen (tombol highlight, label, garis)
    >> Default: Emas/Gold

  --color-bg: #F8F5F0;
    >> Warna latar belakang halaman
    >> Default: Krem hangat

  --color-whatsapp: #25D366;
    >> Warna tombol WhatsApp
    >> Disarankan tidak diubah (sudah sesuai branding WA)

Cara cari kode warna:
  Gunakan Google Color Picker:
  1. Buka Google
  2. Ketik "color picker"
  3. Pilih warna yang Anda inginkan
  4. Salin kode HEX (#xxxxxx) yang muncul

Contoh kombinasi warna populer:

  Elegan Hitam-Gold:
    --color-primary: #1C1C1C;
    --color-accent:  #D4AF37;
    --color-bg:      #F9F9F9;

  Modern Biru-Putih:
    --color-primary: #1E3A5F;
    --color-accent:  #4A90D9;
    --color-bg:      #F5F7FA;

  Natural Hijau-Kayu:
    --color-primary: #2D4A3E;
    --color-accent:  #8B6914;
    --color-bg:      #F5F0E8;


================================================================
BAGIAN 2 - MENGELOLA PRODUK (VIA ADMIN PANEL)
================================================================

--------------------------------------------------------------
2.1 Cara Masuk ke Admin Panel
--------------------------------------------------------------

  1. Buka website Anda di browser
  2. Tambahkan /admin di akhir URL
     Contoh: https://toko-anda.com/admin
  3. Anda akan melihat dashboard admin

  KEAMANAN PENTING:
  Saat ini admin panel belum memiliki login/password.
  Setelah integrasi Supabase aktif, fitur login akan tersedia.
  Sementara ini, pastikan URL /admin tidak dibagikan
  ke sembarang orang.


--------------------------------------------------------------
2.2 Melihat Daftar Produk
--------------------------------------------------------------

  1. Di admin panel, klik "Produk" di menu kiri
  2. Anda akan melihat tabel semua produk beserta:
     - Foto thumbnail
     - Nama produk
     - Kategori
     - Harga (dan harga diskon jika ada)
     - Jumlah views (berapa kali produk dilihat)
     - Status (Aktif / Nonaktif)
     - Tombol aksi (lihat, edit, hapus)

  Fitur pencarian:
  - Ketik nama atau kategori produk di kolom pencarian
  - Hasil akan difilter secara otomatis


--------------------------------------------------------------
2.3 Menambah Produk Baru
--------------------------------------------------------------

  1. Klik tombol "Tambah Produk" (pojok kanan atas halaman Produk)
  2. Isi form yang muncul:

  INFORMASI WAJIB:
  +------------------+------------------------------------------+
  | Field            | Penjelasan                               |
  +------------------+------------------------------------------+
  | Nama Produk      | Nama lengkap produk                      |
  |                  | Contoh: Sofa Oslo 3-Seater Minimalis     |
  +------------------+------------------------------------------+
  | Deskripsi        | Penjelasan singkat (tampil di kartu      |
  | Singkat          | produk di katalog)                       |
  |                  | Maks 1-2 kalimat                         |
  +------------------+------------------------------------------+
  | Deskripsi        | Penjelasan panjang dan detail (tampil    |
  | Lengkap          | di halaman detail produk)                |
  |                  | Jelaskan material, kelebihan, dll        |
  +------------------+------------------------------------------+
  | Harga Normal     | Harga asli (tanpa Rp, hanya angka)       |
  |                  | Contoh: 8500000                          |
  +------------------+------------------------------------------+
  | Harga Diskon     | Jika ada diskon, isi harga setelah       |
  |                  | diskon. Kosongkan jika tidak ada diskon  |
  |                  | Contoh: 7200000                          |
  +------------------+------------------------------------------+
  | Kategori         | Pilih dari daftar kategori yang ada      |
  +------------------+------------------------------------------+
  | Foto Produk      | Upload minimal 1 foto, disarankan 3-5   |
  |                  | Ukuran foto: min 800x600 pixel           |
  |                  | Format: JPG, PNG, atau WebP              |
  |                  | Ukuran file: maks 5MB per foto           |
  +------------------+------------------------------------------+

  PENGATURAN TAMBAHAN:
  +------------------+------------------------------------------+
  | Aktif            | Centang agar produk muncul di katalog   |
  | Produk Unggulan  | Centang agar muncul di homepage         |
  +------------------+------------------------------------------+

  TIPS NAMA PRODUK YANG BAIK:
  - Masukkan kata kunci yang dicari orang
  - Contoh kurang baik:  "Sofa Bagus"
  - Contoh lebih baik:   "Sofa Minimalis 3 Dudukan Kayu Jati"
  - Sertakan: material, ukuran/kapasitas, gaya desain

  TIPS FOTO PRODUK:
  - Foto background putih atau terang = terlihat profesional
  - Ambil dari berbagai sudut (depan, samping, detail)
  - Foto produk dalam setting ruangan = meningkatkan konversi
  - Kompres foto dulu di: https://squoosh.app (gratis)


--------------------------------------------------------------
2.4 Mengubah / Edit Produk
--------------------------------------------------------------

  1. Di halaman daftar produk, cari produk yang ingin diubah
  2. Klik ikon pensil (Edit) di kolom Aksi
  3. Ubah informasi yang ingin diubah
  4. Klik "Simpan Produk"

  Hal yang bisa diubah:
  - Nama, deskripsi, harga
  - Foto (tambah atau hapus foto)
  - Kategori
  - Status aktif/nonaktif
  - Status produk unggulan
  - Informasi SEO (judul, deskripsi untuk Google)


--------------------------------------------------------------
2.5 Menonaktifkan / Menghapus Produk
--------------------------------------------------------------

  MENONAKTIFKAN (disarankan):
  - Klik tombol toggle di kolom Status
  - Produk tidak akan muncul di katalog
  - Data produk tetap tersimpan
  - Bisa diaktifkan kembali kapanpun

  MENGHAPUS PERMANEN:
  - Klik ikon tong sampah (Hapus) di kolom Aksi
  - Konfirmasi penghapusan
  - Data produk terhapus permanen (tidak bisa dikembalikan)
  - PERHATIAN: Gunakan opsi nonaktif jika tidak yakin


--------------------------------------------------------------
2.6 Menyusun Produk Unggulan
--------------------------------------------------------------

  Produk unggulan ditampilkan di bagian "Produk Unggulan" homepage.
  Disarankan memilih 4-6 produk unggulan saja.

  Cara menandai produk sebagai unggulan:
  1. Edit produk yang ingin dijadikan unggulan
  2. Centang checkbox "Produk Unggulan"
  3. Simpan


================================================================
BAGIAN 3 - MENGELOLA KATEGORI
================================================================

  Kategori membantu pembeli menemukan produk lebih mudah.
  Contoh kategori: Sofa & Kursi, Meja, Lemari & Rak, dll.

  Cara menambah kategori baru:
  1. Di admin panel, klik "Kategori"
  2. Klik "Tambah Kategori"
  3. Isi:
     - Nama kategori: Contoh: "Rak Sepatu"
     - Deskripsi singkat kategori
     - Upload foto kategori (foto yang mewakili kategori)
     - Emoji/ikon (opsional): contoh 👟
  4. Simpan

  TIPS ORGANISASI KATEGORI:
  - Buat maksimal 8-10 kategori
  - Nama kategori harus jelas dan umum dimengerti
  - Setiap produk harus masuk ke salah satu kategori


================================================================
BAGIAN 4 - MENGELOLA BLOG & ARTIKEL
================================================================

  Blog berguna untuk:
  - Meningkatkan SEO (peringkat di Google)
  - Memberikan inspirasi kepada calon pembeli
  - Menunjukkan keahlian toko Anda

  Ide topik artikel yang bagus:
  - "5 Tips Memilih Sofa untuk Ruang Tamu Kecil"
  - "Cara Merawat Furniture Kayu agar Tahan Lama"
  - "Inspirasi Desain Kamar Tidur Minimalis"
  - "Perbedaan Kayu Jati, Mahoni, dan MDF"

  Cara membuat artikel baru:
  1. Di admin panel, klik "Blog"
  2. Klik "Tulis Artikel Baru"
  3. Isi:
     - Judul artikel (penting untuk SEO)
     - Isi artikel (tulis dengan detail dan informatif)
     - Foto cover (disarankan ukuran 1200x630 pixel)
     - Meta title & description (untuk SEO, lihat Bagian 6)
  4. Klik "Publish" untuk langsung publish
     atau "Simpan Draft" untuk disimpan dulu

  TIPS MENULIS ARTIKEL:
  - Minimal 500 kata per artikel
  - Gunakan judul yang mengandung kata kunci
  - Sertakan foto berkualitas
  - Publish minimal 2 artikel per bulan untuk SEO optimal


================================================================
BAGIAN 5 - MENGATUR BANNER HOMEPAGE
================================================================

  Banner adalah gambar besar di bagian atas homepage.
  Banner yang menarik meningkatkan ketertarikan pengunjung.

  Ukuran banner yang disarankan:
  - Lebar: 1600 pixel
  - Tinggi: 700-900 pixel
  - Format: JPG (untuk foto) atau PNG (untuk grafis)
  - Ukuran file: maks 500KB (kompres di squoosh.app)

  Cara mengganti banner:
  1. Di admin panel, klik "Banner"
  2. Edit banner yang sudah ada atau tambah banner baru
  3. Upload foto banner
  4. Isi judul dan subtitle yang akan muncul di atas banner
  5. Isi URL tujuan (klik banner akan ke mana)
     Contoh: /products atau /category/sofa-kursi
  6. Simpan

  TIPS BANNER:
  - Gunakan foto produk berkualitas tinggi dan terang
  - Teks overlay sudah ada, pastikan foto tidak terlalu ramai
  - Ganti banner sesuai musim/promo (lebaran, akhir tahun, dll)


================================================================
BAGIAN 6 - SEO (OPTIMASI MESIN PENCARI)
================================================================

--------------------------------------------------------------
6.1 Pengertian SEO
--------------------------------------------------------------

  SEO (Search Engine Optimization) adalah teknik agar website
  Anda muncul di halaman pertama Google ketika orang mencari
  produk furniture.

  Contoh: Ketika seseorang mengetik "beli sofa minimalis Jakarta"
  di Google, website Anda bisa muncul di hasil pencarian.

  Faktor SEO yang sudah otomatis di website ini:
  - Kecepatan loading halaman
  - Sitemap.xml (peta website untuk Google)
  - Robots.txt (panduan untuk robot Google)
  - Schema markup (data terstruktur untuk Google)
  - URL yang SEO-friendly

  Faktor SEO yang perlu Anda isi:
  - Meta Title (judul halaman di Google)
  - Meta Description (deskripsi halaman di Google)


--------------------------------------------------------------
6.2 Cara Mengisi SEO untuk Setiap Produk
--------------------------------------------------------------

  Saat menambah atau edit produk, isi bagian SEO:

  META TITLE (Judul di Google):
  - Panjang ideal: 50-60 karakter
  - Sertakan kata kunci utama produk
  - Sertakan nama toko di akhir
  - Contoh: "Sofa Minimalis 3 Dudukan Kayu Jati | Toko Mebel Jaya"

  META DESCRIPTION (Deskripsi di Google):
  - Panjang ideal: 120-160 karakter
  - Jelaskan produk dengan kata kunci yang relevan
  - Sertakan ajakan bertindak (CTA)
  - Contoh: "Sofa minimalis 3 dudukan dari kayu jati solid.
    Desain Scandinavian elegan, busa high-density. Gratis ongkir
    se-Jabodetabek. Pesan via WhatsApp sekarang!"

  TIPS KATA KUNCI YANG BAIK:
  Bayangkan apa yang diketik pembeli di Google:
  - "sofa minimalis 2 dudukan"
  - "meja makan kayu solid 6 kursi"
  - "lemari sliding 3 pintu cermin"
  - "tempat tidur minimalis queen size"

  Masukkan kata-kata tersebut secara natural di:
  - Nama produk
  - Deskripsi produk
  - Meta title
  - Meta description


--------------------------------------------------------------
6.3 Cara Submit ke Google Search Console
--------------------------------------------------------------

  Google Search Console membantu Google menemukan website Anda
  lebih cepat.

  Langkah-langkah:
  1. Buka: https://search.google.com/search-console
  2. Login dengan akun Google
  3. Klik "Add property"
  4. Masukkan URL website Anda
  5. Verifikasi kepemilikan (pilih metode HTML tag atau DNS)
  6. Setelah terverifikasi, klik "Sitemaps" di menu kiri
  7. Masukkan: sitemap.xml
  8. Klik "Submit"
  9. Google akan mulai mengindeks website Anda (1-7 hari)


================================================================
BAGIAN 7 - GANTI FOTO DAN GAMBAR
================================================================

  Website ini menggunakan foto dari Unsplash sebagai placeholder.
  Ganti dengan foto produk asli Anda sesegera mungkin.

  Cara mengganti foto produk:
  - Upload foto baru saat tambah/edit produk di admin panel
  - Foto disimpan otomatis di Cloudflare R2

  TIPS FOTO PRODUK PROFESIONAL:
  - Gunakan kamera HP terbaru (iPhone/Samsung flagship)
  - Latar belakang putih atau terang
  - Pencahayaan alami (dekat jendela) lebih baik
  - Ambil dari sudut 45 derajat agar terlihat dimensinya
  - Edit brightness/contrast di aplikasi gratis seperti Snapseed

  Ukuran foto yang disarankan:
  - Foto produk: minimal 800x600 pixel
  - Rasio aspek: 4:3 (landscape) atau 1:1 (square)
  - Kompres file sebelum upload: https://squoosh.app

  Sumber foto gratis berkualitas tinggi (untuk placeholder):
  - https://unsplash.com (gratis, boleh komersial)
  - https://pexels.com (gratis, boleh komersial)


================================================================
BAGIAN 8 - KUSTOMISASI TAMPILAN (LANJUTAN)
================================================================

--------------------------------------------------------------
8.1 Ganti Font / Huruf
--------------------------------------------------------------

  Website ini menggunakan 2 font:
  - Playfair Display: untuk judul/heading (elegan, serif)
  - Inter: untuk teks biasa (bersih, modern)

  Cara ganti font:
  1. Buka: https://fonts.google.com
  2. Pilih font yang Anda inginkan
  3. Klik "Get font" lalu "Get embed code"
  4. Salin link yang diberikan
  5. Buka file: app/layout.tsx
  6. Ganti link font yang ada dengan link baru
  7. Buka file: app/globals.css
  8. Ganti nama font di --font-heading dan --font-body

  Rekomendasi kombinasi font:
  - Cormorant Garamond + Lato (mewah & elegan)
  - Merriweather + Source Sans Pro (klasik & terbaca)
  - Raleway + Open Sans (modern & bersih)


--------------------------------------------------------------
8.2 Ganti Warna (Detail)
--------------------------------------------------------------

  (Lihat juga Bagian 1.3 untuk panduan dasar)

  File yang perlu diubah: app/globals.css

  Semua variabel warna:
  --color-primary        Warna utama (header, tombol, footer)
  --color-primary-light  Warna utama saat hover
  --color-accent         Warna aksen (highlight, badge)
  --color-accent-dark    Warna aksen saat hover
  --color-bg             Latar belakang halaman
  --color-bg-alt         Latar belakang alternatif (lebih gelap)
  --color-surface        Warna kartu/card (biasanya putih)
  --color-text           Warna teks utama
  --color-text-muted     Warna teks sekunder (abu-abu)
  --color-border         Warna garis border


--------------------------------------------------------------
8.3 Ganti Logo
--------------------------------------------------------------

  Saat ini logo berupa huruf "L" dengan background warna aksen.

  Untuk memasang logo gambar sendiri:
  1. Siapkan file logo format SVG atau PNG (background transparan)
  2. Ukuran: 120x40 pixel (landscape) atau 40x40 pixel (square)
  3. Simpan file di folder: public/
     Contoh: public/logo.png
  4. Buka file: components/layout/Header.tsx
  5. Cari bagian kode logo (ada tulisan "siteName")
  6. Ganti div logo dengan tag <img>:

     <img src="/logo.png" alt="Nama Toko" height="36" />


================================================================
BAGIAN 9 - TIPS DAN PRAKTIK TERBAIK
================================================================

  TIPS MENINGKATKAN PENJUALAN:

  1. FOTO PRODUK BERKUALITAS
     Foto adalah faktor #1 yang mempengaruhi keputusan beli.
     Investasikan waktu untuk foto yang bagus.

  2. DESKRIPSI PRODUK LENGKAP
     Jelaskan: material, ukuran, warna tersedia, garansi.
     Semakin detail, semakin tinggi kepercayaan pembeli.

  3. HARGA DISKON STRATEGIS
     Tampilkan harga coret untuk menciptakan urgensi.
     Contoh: Rp 8.500.000 coret -> Rp 7.200.000 (hemat 15%)

  4. PRODUK UNGGULAN
     Pilih produk terlaris atau produk dengan margin terbaik
     sebagai produk unggulan di homepage.

  5. TOMBOL WA YANG JELAS
     Template pesan WA sudah terisi otomatis.
     Pastikan Anda merespons setiap pesan dengan cepat.

  6. BLOG RUTIN
     Publish minimal 1-2 artikel per bulan.
     Artikel tentang tips furniture sangat efektif untuk SEO.

  7. REVIEW & TESTIMONI
     Minta pembeli untuk memberikan review.
     Tambahkan section testimoni di homepage.


  PERAWATAN RUTIN WEBSITE:

  Mingguan:
  - Cek apakah semua produk tampil dengan benar
  - Balas pesan WhatsApp dari website
  - Update stok/ketersediaan produk

  Bulanan:
  - Tambah produk baru
  - Publish 1-2 artikel blog
  - Cek Google Search Console untuk performa SEO
  - Cek apakah Supabase project masih aktif (tidak tidur)

  Tahunan:
  - Perbarui foto produk jika ada yang usang
  - Review dan update harga produk
  - Pertimbangkan upgrade Supabase jika traffic meningkat


================================================================
BUTUH BANTUAN?
================================================================

Jika ada pertanyaan, kesulitan, atau butuh kustomisasi tambahan,
jangan ragu untuk menghubungi kami.

Informasi yang membantu saat menghubungi support:
  - Screenshot halaman yang bermasalah
  - Pesan error yang muncul (jika ada)
  - Langkah yang sudah Anda coba
  - URL website Anda

Kami siap membantu Anda sukses dengan FurniShop Pro!

================================================================
Dokumen ini dibuat khusus untuk klien FurniShop Pro.
Harap tidak disebarluaskan tanpa izin.
================================================================
