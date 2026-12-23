export async function compressImageFile(
  file: File,
  options?: { maxWidth?: number; quality?: number }
): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") {
    return file;
  }

  const maxWidth = options?.maxWidth ?? 1600;
  const quality = options?.quality ?? 0.84;

  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error("Gagal membaca file gambar"));
      reader.readAsDataURL(file);
    });

    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Gagal memuat gambar"));
      el.src = dataUrl;
    });

    const scale = img.width > maxWidth ? maxWidth / img.width : 1;
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(img, 0, 0, width, height);

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), "image/webp", quality)
    );

    if (!blob || blob.size >= file.size) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } catch {
    return file;
  }
}

export async function uploadMediaToR2(
  file: File,
  folder: "products" | "videos" | "banners"
): Promise<{ url: string; key: string; mediaType: "image" | "video"; size: number }> {
  let payloadFile = file;
  if (file.type.startsWith("image/")) {
    payloadFile = await compressImageFile(file, {
      maxWidth: folder === "banners" ? 1920 : 1500,
      quality: folder === "banners" ? 0.88 : 0.84,
    });
  }

  const formData = new FormData();
  formData.append("file", payloadFile);
  formData.append("folder", folder);

  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const data = (await res.json()) as {
    url?: string;
    key?: string;
    mediaType?: "image" | "video";
    size?: number;
    error?: string;
  };

  if (!res.ok || !data.url) {
    throw new Error(data.error || "Gagal mengunggah media ke server.");
  }

  return {
    url: data.url,
    key: data.key || "",
    mediaType: data.mediaType || (file.type.startsWith("video/") ? "video" : "image"),
    size: data.size || payloadFile.size,
  };
}

export async function deleteMediaFromR2(url: string): Promise<void> {
  try {
    await fetch("/api/admin/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
  } catch {
    // ignore cleanup error
  }
}
