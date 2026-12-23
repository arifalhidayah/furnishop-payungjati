"use client";
import { useState, useRef, FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Save,
  ArrowLeft,
  Upload,
  CheckCircle2,
  Trash2,
  Star,
  Film,
  Video,
  Plus,
  Loader2,
  ArrowUp,
  ArrowDown,
  Link2,
} from "lucide-react";
import { Product, Category, ProductImage, ProductVideo } from "@/types";
import { uploadMediaToR2, deleteMediaFromR2 } from "@/lib/client-image";
import { discountPercent, formatPrice } from "@/lib/utils";
import toast from "react-hot-toast";

interface ProductFormProps {
  mode: "create" | "edit";
  categories: Category[];
  initialProduct?: Product;
}

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

export default function ProductForm({ mode, categories, initialProduct }: ProductFormProps) {
  const router = useRouter();
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [categoryId, setCategoryId] = useState(
    initialProduct?.categoryId ?? categories[0]?.id ?? "1"
  );
  const [price, setPrice] = useState(initialProduct ? String(initialProduct.price) : "");
  const [discountPrice, setDiscountPrice] = useState(
    initialProduct?.discountPrice ? String(initialProduct.discountPrice) : ""
  );
  const [shortDescription, setShortDescription] = useState(
    initialProduct?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(initialProduct?.description ?? "");

  // All 6 technical specs matching ProductDetailPage
  const [material, setMaterial] = useState(
    initialProduct?.specs.material ?? "Kayu Jati Solid TPK + Kain Parasut Anti-UV"
  );
  const [dimensions, setDimensions] = useState(initialProduct?.specs.dimensions ?? "");
  const [color, setColor] = useState(
    initialProduct?.specs.color ?? "Natural Teak / Hijau / Putih / Custom"
  );
  const [weight, setWeight] = useState(initialProduct?.specs.weight ?? "");
  const [style, setStyle] = useState(initialProduct?.specs.style ?? "Alfresco Cafe & Garden Teak");
  const [assembly, setAssembly] = useState(
    initialProduct?.specs.assembly ?? "Bongkar pasang mudah (Knockdown) / Siap pakai"
  );
  const [tagsText, setTagsText] = useState(
    initialProduct?.tags?.join(", ") ?? "furniture outdoor, kayu jati, jepara, tahan cuaca"
  );

  // Media: Multi-Images & Videos
  const [images, setImages] = useState<ProductImage[]>(initialProduct?.images ?? []);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [videos, setVideos] = useState<ProductVideo[]>(initialProduct?.videos ?? []);
  const [youtubeUrlInput, setYoutubeUrlInput] = useState("");
  const [videoTitleInput, setVideoTitleInput] = useState("");

  // Visibility & SEO
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);
  const [isFeatured, setIsFeatured] = useState(initialProduct?.isFeatured ?? false);
  const [metaTitle, setMetaTitle] = useState(initialProduct?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(initialProduct?.metaDescription ?? "");

  // Upload & Submit states
  const [uploadingImages, setUploadingImages] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!slugTouched) {
      setSlug(generateSlug(val));
    }
  };

  const handleImageFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingImages(true);
    let uploadedCount = 0;
    try {
      for (const file of Array.from(files)) {
        const res = await uploadMediaToR2(file, "products");
        setImages((prev) => [
          ...prev,
          {
            url: res.url,
            alt: name ? `${name} - PayungJati Jepara` : file.name,
            isPrimary: prev.length === 0,
          },
        ]);
        uploadedCount++;
      }
      toast.success(`${uploadedCount} foto berhasil diunggah & dikompres otomatis ke R2!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal mengunggah foto.");
    } finally {
      setUploadingImages(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const handleAddImageUrl = () => {
    const url = imageUrlInput.trim();
    if (!url) return;
    setImages((prev) => [
      ...prev,
      {
        url,
        alt: name ? `${name} - PayungJati Jepara` : "Foto Produk PayungJati",
        isPrimary: prev.length === 0,
      },
    ]);
    setImageUrlInput("");
    toast.success("Link foto ditambahkan.");
  };

  const setPrimaryImage = (idx: number) => {
    setImages((prev) => prev.map((img, i) => ({ ...img, isPrimary: i === idx })));
  };

  const moveImage = (idx: number, dir: -1 | 1) => {
    setImages((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const removeImage = async (idx: number) => {
    const target = images[idx];
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (next.length > 0 && !next.some((img) => img.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });
    if (target?.url) {
      await deleteMediaFromR2(target.url);
    }
  };

  const handleVideoFileSelected = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    if (file.size > 30 * 1024 * 1024) {
      toast.error(
        "Ukuran video maksimal 30 MB. Untuk video besar, upload ke YouTube lalu tempel link-nya."
      );
      return;
    }
    setUploadingVideo(true);
    try {
      const res = await uploadMediaToR2(file, "videos");
      setVideos((prev) => [
        ...prev,
        {
          url: res.url,
          type: "upload",
          title: videoTitleInput.trim() || `Video ${name || "Produk"}`,
        },
      ]);
      setVideoTitleInput("");
      toast.success("Video produk berhasil diunggah ke Cloudflare R2!");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Gagal mengunggah video.");
    } finally {
      setUploadingVideo(false);
      if (videoInputRef.current) videoInputRef.current.value = "";
    }
  };

  const handleAddYouTubeVideo = () => {
    const url = youtubeUrlInput.trim();
    if (!url) return;
    if (!url.includes("youtube.com") && !url.includes("youtu.be")) {
      toast.error("Masukkan link YouTube / YouTube Shorts yang valid.");
      return;
    }
    setVideos((prev) => [
      ...prev,
      {
        url,
        type: "youtube",
        title: videoTitleInput.trim() || `Video Review ${name || "Produk"}`,
      },
    ]);
    setYoutubeUrlInput("");
    setVideoTitleInput("");
    toast.success("Link YouTube berhasil ditambahkan!");
  };

  const removeVideo = async (idx: number) => {
    const target = videos[idx];
    setVideos((prev) => prev.filter((_, i) => i !== idx));
    if (target?.type === "upload" && target.url) {
      await deleteMediaFromR2(target.url);
    }
  };

  const numPrice = Number(price) || 0;
  const numDiscount = Number(discountPrice) || 0;
  const liveDiscountPct =
    numPrice > 0 && numDiscount > 0 && numDiscount < numPrice
      ? discountPercent(numPrice, numDiscount)
      : 0;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Nama produk wajib diisi.");
      return;
    }
    if (numPrice <= 0) {
      toast.error("Harga normal harus lebih dari Rp 0.");
      return;
    }
    if (numDiscount > 0 && numDiscount >= numPrice) {
      toast.error("Harga promo harus lebih rendah dari harga normal.");
      return;
    }
    if (images.length === 0) {
      toast.error("Minimal tambahkan 1 foto produk.");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: name.trim(),
        slug: slug.trim() || generateSlug(name),
        categoryId,
        price: numPrice,
        discountPrice: numDiscount > 0 ? numDiscount : null,
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        specs: {
          material: material.trim(),
          dimensions: dimensions.trim(),
          color: color.trim(),
          weight: weight.trim(),
          style: style.trim(),
          assembly: assembly.trim(),
        },
        tags: tagsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        images,
        videos,
        isActive,
        isFeatured,
        metaTitle: metaTitle.trim() || undefined,
        metaDescription: metaDescription.trim() || undefined,
      };

      const endpoint =
        mode === "edit" && initialProduct
          ? `/api/admin/products/${initialProduct.id}`
          : "/api/admin/products";
      const method = mode === "edit" ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { product?: Product; error?: string };
      if (!res.ok || !data.product) {
        throw new Error(data.error || "Gagal menyimpan produk ke database.");
      }

      toast.success(
        mode === "edit"
          ? `Perubahan "${data.product.name}" tersimpan di database!`
          : `Produk "${data.product.name}" berhasil ditambahkan & tayang di semua perangkat!`
      );
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Terjadi kesalahan saat menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="admin-page-container mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <Link
            href="/admin/products"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD0] bg-white text-[#163826] shadow-2xs transition hover:border-[#163826]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-[#163826]">
              {mode === "edit" ? "Edit Produk Outdoor" : "Tambah Produk Outdoor Baru"}
            </h1>
            <p className="text-sm text-[#5C665E]">
              Semua informasi, spesifikasi, foto &amp; video langsung tersimpan di Cloudflare D1 &amp; R2.
            </p>
          </div>
        </div>

        {mode === "edit" && initialProduct && (
          <Link
            href={`/products/${initialProduct.slug}`}
            target="_blank"
            className="rounded-full border border-[#E5DDD0] bg-white px-4 py-2 text-xs font-bold text-[#163826] hover:border-[#163826]"
          >
            Lihat Halaman Produk →
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* 1. Informasi Produk */}
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">1. Informasi Utama</h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Nama Produk *
              </label>
              <input
                required
                className="input-field"
                placeholder="Contoh: Set Meja Payung Kafe Jati Ø 3 Meter + 4 Kursi Lipat"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                URL Slug Produk (otomatis)
              </label>
              <div className="flex items-center rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-3">
                <span className="text-xs text-[#5C665E]">/products/</span>
                <input
                  className="w-full bg-transparent py-2.5 pl-1 text-xs font-semibold text-[#163826] outline-none"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlug(generateSlug(e.target.value));
                  }}
                  placeholder="set-meja-payung-kafe-jati"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Ringkasan Singkat (Tampil di Kartu Katalog) *
              </label>
              <input
                required
                className="input-field"
                placeholder="Contoh: 1 meja bundar jati Ø120cm + 4 kursi lipat + payung kanvas anti-UV."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Deskripsi Lengkap (Tampil di Halaman Detail Produk) *
              </label>
              <textarea
                required
                rows={5}
                className="input-field resize-y"
                placeholder="Jelaskan detail konstruksi kayu jati solid, keunggulan kain payung, kelengkapan paket set, hingga rekomendasi penggunaan..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          {/* 2. Semua 6 Spesifikasi Teknis (100% sesuai tampilan halaman detail!) */}
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <div>
              <h2 className="font-sans text-base font-bold text-[#163826]">
                2. Spesifikasi Teknis Outdoor (6 Baris Tabel Detail)
              </h2>
              <p className="mt-0.5 text-xs text-[#5C665E]">
                Semua kolom di bawah tampil langsung pada tabel &ldquo;Spesifikasi Teknis&rdquo; di halaman produk.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Material Utama
                </label>
                <input
                  className="input-field"
                  placeholder="Kayu Jati Solid TPK + Kain Parasut Anti-UV"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Dimensi / Ukuran
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: Ø Meja 120 cm, Payung 2.5 m"
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Pilihan Warna / Finishing
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: Natural Teak / Hijau / Putih / Custom"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Estimasi Berat
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: 45 kg"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Konsep / Gaya
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: Alfresco Cafe Teak / Tropical Resort"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Sistem Perakitan
                </label>
                <input
                  className="input-field"
                  placeholder="Contoh: Bongkar pasang mudah (Knockdown) / Siap pakai"
                  value={assembly}
                  onChange={(e) => setAssembly(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Kata Kunci Pencarian / Tags (pisahkan dengan koma)
              </label>
              <input
                className="input-field"
                placeholder="meja payung kafe, kayu jati, tahan cuaca, outdoor"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
              />
            </div>
          </div>

          {/* 3. Foto Produk (Multi-Upload Cloudflare R2 + Auto WebP Compress) */}
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-sans text-base font-bold text-[#163826]">
                  3. Foto Produk ({images.length})
                </h2>
                <p className="text-xs text-[#5C665E]">
                  Foto otomatis dikompres ke WebP ringan sebelum diunggah ke Cloudflare R2.
                </p>
              </div>
            </div>

            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              className="hidden"
              onChange={(e) => handleImageFilesSelected(e.target.files)}
            />

            <button
              type="button"
              disabled={uploadingImages}
              onClick={() => imageInputRef.current?.click()}
              className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5C9B8] bg-[#FAF7F2] px-6 py-8 text-center transition hover:border-[#A66E38] disabled:opacity-60"
            >
              {uploadingImages ? (
                <>
                  <Loader2 className="mb-2 h-8 w-8 animate-spin text-[#A66E38]" />
                  <span className="text-sm font-bold text-[#163826]">
                    Mengompres &amp; mengunggah foto ke Cloudflare R2...
                  </span>
                </>
              ) : (
                <>
                  <Upload className="mb-2 h-8 w-8 text-[#A66E38]" />
                  <span className="text-sm font-bold text-[#163826]">
                    Klik untuk Pilih / Upload Foto dari HP atau Laptop
                  </span>
                  <span className="mt-1 text-xs text-[#5C665E]">
                    Bisa pilih banyak foto sekaligus • JPG, PNG, WebP • Auto-optimasi ukuran
                  </span>
                </>
              )}
            </button>

            {/* Optional Add Photo by URL */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5C665E]" />
                <input
                  type="url"
                  className="input-field pl-9 text-xs"
                  placeholder="Atau tempel URL foto langsung (https://...)"
                  value={imageUrlInput}
                  onChange={(e) => setImageUrlInput(e.target.value)}
                />
              </div>
              <button
                type="button"
                onClick={handleAddImageUrl}
                className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] px-3.5 text-xs font-bold text-[#163826] hover:border-[#163826]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Tambah URL</span>
              </button>
            </div>

            {/* Uploaded Photos Grid */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((img, i) => (
                  <div
                    key={`${img.url}-${i}`}
                    className={`overflow-hidden rounded-xl border-2 bg-[#FAF7F2] ${
                      img.isPrimary ? "border-[#A66E38]" : "border-[#E5DDD0]"
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-[#EFE9DE]">
                      <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                      {img.isPrimary && (
                        <span className="absolute top-2 left-2 rounded-full bg-[#A66E38] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                          Foto Utama
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-1 p-2">
                      <button
                        type="button"
                        onClick={() => setPrimaryImage(i)}
                        title="Jadikan Foto Utama"
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold ${
                          img.isPrimary
                            ? "bg-[#A66E38]/15 text-[#875628]"
                            : "bg-white text-[#5C665E] hover:text-[#163826]"
                        }`}
                      >
                        <Star className={`h-3 w-3 ${img.isPrimary ? "fill-[#A66E38]" : ""}`} />
                        <span>Utama</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveImage(i, -1)}
                          disabled={i === 0}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#163826] disabled:opacity-35"
                          title="Geser Kiri"
                        >
                          <ArrowUp className="h-3 w-3 -rotate-90" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveImage(i, 1)}
                          disabled={i === images.length - 1}
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[#163826] disabled:opacity-35"
                          title="Geser Kanan"
                        >
                          <ArrowDown className="h-3 w-3 -rotate-90" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(i)}
                          title="Hapus Foto"
                          className="flex h-6 w-6 items-center justify-center rounded-md bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 4. Video Produk (Upload MP4/WebM ke R2 + Link YouTube/Shorts) */}
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <div>
              <h2 className="flex items-center gap-2 font-sans text-base font-bold text-[#163826]">
                <Film className="h-4 w-4 text-[#A66E38]" />
                <span>4. Video Produk ({videos.length}) — Opsional</span>
              </h2>
              <p className="mt-0.5 text-xs text-[#5C665E]">
                Upload video pendek langsung (MP4/WebM ≤ 30 MB) ke R2 atau tempel link YouTube /
                YouTube Shorts. Video akan tampil interaktif di galeri halaman produk.
              </p>
            </div>

            <input
              ref={videoInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              className="hidden"
              onChange={(e) => handleVideoFileSelected(e.target.files)}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={uploadingVideo}
                onClick={() => videoInputRef.current?.click()}
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D5C9B8] bg-[#FAF7F2] px-4 py-6 text-center transition hover:border-[#A66E38] disabled:opacity-60"
              >
                {uploadingVideo ? (
                  <>
                    <Loader2 className="mb-1.5 h-6 w-6 animate-spin text-[#A66E38]" />
                    <span className="text-xs font-bold text-[#163826]">Mengunggah video ke R2...</span>
                  </>
                ) : (
                  <>
                    <Upload className="mb-1.5 h-6 w-6 text-[#A66E38]" />
                    <span className="text-xs font-bold text-[#163826]">
                      Upload Video dari HP / Laptop
                    </span>
                    <span className="mt-0.5 text-[11px] text-[#5C665E]">
                      MP4 / WebM / MOV • Maks 30 MB
                    </span>
                  </>
                )}
              </button>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E5DDD0] bg-[#FAF7F2] p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#163826]">
                    <Video className="h-4 w-4 text-red-600" />
                    <span>Atau Tempel Link YouTube / Shorts</span>
                  </div>
                  <input
                    type="url"
                    className="input-field bg-white text-xs"
                    placeholder="https://youtube.com/watch?v=... atau /shorts/..."
                    value={youtubeUrlInput}
                    onChange={(e) => setYoutubeUrlInput(e.target.value)}
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddYouTubeVideo}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#163826] px-3 py-2 text-xs font-bold text-white hover:bg-[#215238]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambahkan Video YouTube</span>
                </button>
              </div>
            </div>

            {videos.length > 0 && (
              <div className="space-y-2.5">
                {videos.map((vid, idx) => (
                  <div
                    key={`${vid.url}-${idx}`}
                    className="flex flex-col gap-3 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#163826] text-[#E6B980]">
                        {vid.type === "youtube" ? (
                          <Video className="h-5 w-5 text-red-400" />
                        ) : (
                          <Film className="h-5 w-5" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#163826]">
                          {vid.title || `Video Produk #${idx + 1}`}
                        </div>
                        <div className="truncate text-[11px] text-[#5C665E]">
                          {vid.type === "youtube" ? "YouTube Embed" : "Video Upload Cloudflare R2"} •{" "}
                          {vid.url}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeVideo(idx)}
                      className="inline-flex shrink-0 items-center gap-1 self-end rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white sm:self-auto"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 5. SEO Opsional */}
          <details className="rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <summary className="cursor-pointer font-sans text-sm font-bold text-[#163826]">
              5. Pengaturan SEO Google (Opsional — otomatis jika dikosongkan)
            </summary>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">Meta Title</label>
                <input
                  className="input-field text-xs"
                  placeholder="Otomatis dari Nama Produk"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                  Meta Description
                </label>
                <textarea
                  rows={2}
                  className="input-field resize-y text-xs"
                  placeholder="Otomatis dari Ringkasan Singkat"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                />
              </div>
            </div>
          </details>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-6 lg:col-span-4">
          <div className="space-y-4 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">Harga &amp; Kategori</h2>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Kategori Outdoor *
              </label>
              <select
                className="input-field"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Harga Normal (Rp) *
              </label>
              <input
                required
                type="number"
                min={1000}
                className="input-field"
                placeholder="Contoh: 1350000"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              {numPrice > 0 && (
                <p className="mt-1 text-[11px] font-semibold text-[#5C665E]">
                  Tampil: {formatPrice(numPrice)}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#163826]">
                Harga Promo / Diskon (Opsional)
              </label>
              <input
                type="number"
                min={0}
                className="input-field"
                placeholder="Kosongkan jika tanpa diskon"
                value={discountPrice}
                onChange={(e) => setDiscountPrice(e.target.value)}
              />
              {liveDiscountPct > 0 && (
                <p className="mt-1 text-[11px] font-bold text-[#C86428]">
                  Badge otomatis: Hemat {liveDiscountPct}% ({formatPrice(numDiscount)})
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[#E5DDD0] bg-white p-6 shadow-2xs">
            <h2 className="font-sans text-base font-bold text-[#163826]">Visibilitas</h2>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#181C19]">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 accent-[#163826]"
              />
              <span>Aktif (tampil di katalog publik)</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#181C19]">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#A66E38]"
              />
              <span>Tandai Produk Unggulan Beranda</span>
            </label>
          </div>

          <div className="space-y-2.5">
            <button
              type="submit"
              disabled={saving || uploadingImages || uploadingVideo}
              className="btn-primary w-full py-3.5 text-sm disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              <span>
                {saving
                  ? "Menyimpan ke Database..."
                  : mode === "edit"
                    ? "Simpan Perubahan Produk"
                    : "Simpan & Tayangkan Produk"}
              </span>
            </button>
            <Link
              href="/admin/products"
              className="flex w-full items-center justify-center rounded-full border border-[#E5DDD0] bg-white py-3 text-xs font-bold text-[#163826] transition hover:border-[#163826]"
            >
              Batal
            </Link>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#E5DDD0] bg-[#FAF7F2] p-3.5 text-xs text-[#5C665E]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#163826]" />
            <span>
              Setelah disimpan, produk langsung muncul di semua HP &amp; laptop pengunjung serta
              terhubung ke tombol pesan WhatsApp.
            </span>
          </div>
        </div>
      </div>
    </form>
  );
}
