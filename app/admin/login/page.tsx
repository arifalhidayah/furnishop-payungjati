"use client";
import { useState, FormEvent, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { User, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/admin";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!username.trim() || !password.trim()) {
      setErrorMsg("Mohon masukkan username dan password admin.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Username atau password salah.");
        return;
      }
      toast.success("Login berhasil! Selamat datang di Panel Admin PayungJati.");
      router.push(nextPath.startsWith("/admin") ? nextPath : "/admin");
      router.refresh();
    } catch {
      setErrorMsg("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F4EE] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E5DDD0] bg-white shadow-lg">
        <div className="bg-[#163826] px-8 py-8 text-center">
          <div className="mx-auto inline-flex items-center rounded-2xl bg-[#FAF7F2] px-4 py-2.5 shadow-sm">
            <img
              src="/logo-payungjati.png"
              alt="PayungJati Jepara"
              className="h-9 w-auto object-contain"
            />
          </div>
          <h1 className="mt-4 text-xl font-bold text-white">Panel Admin PayungJati</h1>
          <p className="mt-1 text-xs text-white/75">
            Masuk untuk mengelola katalog produk, foto, video, banner, &amp; pengaturan toko.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-8">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-xs font-bold text-[#163826]"
            >
              Username
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C665E]" />
              <input
                id="admin-username"
                type="text"
                required
                autoFocus
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin..."
                className="input-field pl-10"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-bold text-[#163826]"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C665E]" />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password admin..."
                className="input-field pr-11 pl-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#5C665E] hover:text-[#163826]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary mt-2 w-full py-3.5 text-sm disabled:opacity-60"
          >
            <span>{submitting ? "Memverifikasi..." : "Masuk ke Dashboard"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="border-t border-[#F0EAE0] pt-4 text-center text-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#5C665E] hover:text-[#163826]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Website Utama</span>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F4EE]" />}>
      <LoginFormInner />
    </Suspense>
  );
}
