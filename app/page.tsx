import Link from "next/link";
import Image from "next/image";
import { products, categories, blogPosts } from "@/lib/dummy-data";
import ProductCard from "@/components/product/ProductCard";
import { siteSettings } from "@/lib/settings";
import { 
  ShieldCheck, 
  Umbrella, 
  Truck, 
  Award,
  ArrowRight,
  MessageCircle,
  Sparkles,
  PhoneCall
} from "lucide-react";

export const metadata = {
  title: "PayungJati Jepara - Produsen Meja Payung Kafe & Furniture Outdoor Jati",
  description: "Produsen langsung meja payung kafe, meja payung taman, sunbed kolam renang, dan ayunan jati solid Jepara. Tahan cuaca & siap kirim ke seluruh Indonesia.",
};

export default function HomePage() {
  const allProducts = products.slice(0, 20);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--color-bg)" }}>
      {/* HERO SECTION: Tropica Alfresco */}
      <section className="tropica-hero">
        <div className="section-container">
          <div style={{ maxWidth: "780px" }}>
            {/* Eyebrow Badge */}
            <div className="tropica-badge" style={{ marginBottom: "20px" }}>
              <Sparkles size={14} color="#E6B26A" />
              <span>Produsen Langsung Jepara • Kayu Jati Tahan Cuaca</span>
            </div>

            {/* Main Headline */}
            <h1 style={{ 
              fontSize: "clamp(32px, 5vw, 54px)", 
              fontWeight: "800", 
              color: "#FFFFFF", 
              lineHeight: "1.18", 
              marginBottom: "20px" 
            }}>
              Pusat Meja Payung Kafe, Taman &amp; Mebel Outdoor Jati Solid
            </h1>

            {/* Narrative Subtitle */}
            <p style={{ 
              fontSize: "clamp(16px, 2vw, 19px)", 
              color: "#E8ECE8", 
              lineHeight: "1.6", 
              marginBottom: "32px" 
            }}>
              Hadirkan suasana kafe modern dan resort tropis di ruang terbuka Anda. Dibuat langsung oleh pengrajin ahli Jepara dari kayu jati berkualitas tinggi yang tahan hujan, panas, dan rayap.
            </p>

            {/* Action Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px", marginBottom: "36px" }}>
              <a href="#katalog-produk" className="btn-tropica-teak">
                <span>Lihat 20 Produk Pilihan</span>
                <ArrowRight size={16} />
              </a>

              <a 
                href={`https://wa.me/${siteSettings.waNumber}?text=Halo%20Admin%20PayungJati%20Jepara%2C%20saya%20ingin%20konsultasi%20pemesanan%20furniture%20outdoor%20untuk%20kafe%20%2F%20taman.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tropica-wa"
              >
                <MessageCircle size={17} />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>

            {/* Highlights Bar */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", 
              gap: "12px", 
              paddingTop: "24px", 
              borderTop: "1px solid rgba(255,255,255,0.2)",
              color: "rgba(255,255,255,0.9)",
              fontSize: "13px",
              fontWeight: "600"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E6B26A" }}></span>
                <span>Kayu Jati Asli TPK</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E6B26A" }}></span>
                <span>Kain Tahan Air &amp; UV</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E6B26A" }}></span>
                <span>Bisa Sablon Logo Kafe</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E6B26A" }}></span>
                <span>Kirim Se-Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST GUARANTEE BAR */}
      <section style={{ marginTop: "-32px", position: "relative", zIndex: 20 }}>
        <div className="section-container">
          <div className="trust-grid">
            <div className="tropica-trust-card">
              <div className="tropica-trust-icon"><ShieldCheck size={22} /></div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px" }}>Kayu Jati Solid Pilihan</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>Konstruksi kering oven kokoh, anti-rayap, dan awet bertahun-tahun.</p>
              </div>
            </div>

            <div className="tropica-trust-card">
              <div className="tropica-trust-icon"><Umbrella size={22} /></div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px" }}>Kain Tahan Air &amp; UV</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>Pilihan kain parasut dan kanvas tebal tahan pudar dan rembesan air.</p>
              </div>
            </div>

            <div className="tropica-trust-card">
              <div className="tropica-trust-icon"><Award size={22} /></div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px" }}>Harga Langsung Pengrajin</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>Langsung dari sentral industri Jepara, hemat tanpa perantara toko.</p>
              </div>
            </div>

            <div className="tropica-trust-card">
              <div className="tropica-trust-icon"><Truck size={22} /></div>
              <div>
                <h3 style={{ fontSize: "15px", fontWeight: "700", marginBottom: "4px" }}>Kirim Cepat Se-Nusantara</h3>
                <p style={{ fontSize: "12px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>Ekspedisi khusus mebel jamin pesanan sampai tujuan dengan aman.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section style={{ padding: "80px 0 60px" }}>
        <div className="section-container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px", gap: "16px" }}>
            <div>
              <span className="tropica-pill tropica-pill-forest">Kategori Produk Outdoor</span>
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", marginTop: "10px" }}>Pilihan Furnitur Ruang Luar</h2>
            </div>
            <p style={{ fontSize: "14px", color: "var(--color-text-muted)", maxWidth: "420px" }}>
              Temukan set meja kafe, peneduh taman, kursi santai kolam, hingga saung gazebo jati terbaik.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/category/${cat.slug}`} className="tropica-cat-card">
                <div className="tropica-cat-img">
                  <img src={cat.image} alt={cat.name} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 50%, transparent 100%)" }} />
                  <div style={{ position: "absolute", bottom: "12px", left: "14px", right: "14px", color: "#FFFFFF" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: "#E6B26A", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {cat.productCount} Produk
                    </span>
                    <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#FFFFFF", marginTop: "2px" }}>
                      {cat.name}
                    </h3>
                  </div>
                </div>
                <div style={{ padding: "14px", backgroundColor: "#FFFFFF" }}>
                  <p style={{ fontSize: "12px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>
                    {cat.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED & ALL 20 PRODUCTS SECTION */}
      <section id="katalog-produk" style={{ padding: "40px 0 80px", scrollMarginTop: "90px" }}>
        <div className="section-container">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px" }}>
            <span className="tropica-pill tropica-pill-teak">Katalog 20 Produk Pilihan</span>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 40px)", marginTop: "12px", marginBottom: "12px" }}>
              Produk Outdoor Terpopuler PayungJati
            </h2>
            <p style={{ fontSize: "15px", color: "var(--color-text-muted)", lineHeight: "1.6" }}>
              Semua produk siap dipesan satuan maupun partai besar proyek kafe, resto, hotel, dan villa. Hubungi kami untuk custom ukuran meja atau warna kain.
            </p>
          </div>

          {/* 20 Products Grid */}
          <div className="products-grid">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* COMMERCIAL / B2B CALLOUT BANNER */}
      <section style={{ padding: "0 0 80px" }}>
        <div className="section-container">
          <div style={{
            background: "linear-gradient(135deg, #173324 0%, #254F38 100%)",
            color: "#FFFFFF",
            borderRadius: "24px",
            padding: "clamp(32px, 5vw, 56px)",
            position: "relative",
            overflow: "hidden",
            boxShadow: "var(--shadow-xl)"
          }}>
            <div style={{ maxWidth: "620px", position: "relative", zIndex: 10 }}>
              <div style={{ display: "inline-block", padding: "4px 12px", background: "rgba(255,255,255,0.12)", borderRadius: "9999px", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", color: "#E6B26A", marginBottom: "16px" }}>
                Proyek Komersial &amp; Pengadaan Kafe
              </div>
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", fontWeight: "800", color: "#FFFFFF", lineHeight: "1.25", marginBottom: "16px" }}>
                Buka Kafe, Resto, atau Hotel Baru? Dapatkan Penawaran Khusus Proyek!
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.85)", lineHeight: "1.65", marginBottom: "28px" }}>
                Kami melayani pengadaan furniture outdoor skala besar dengan diskon khusus mitra komersial, opsi sablon logo kafe pada kain payung, dan jadwal pengiriman terjadwal ke seluruh Indonesia.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
                <a
                  href={`https://wa.me/${siteSettings.waNumber}?text=Halo%20Admin%20PayungJati%2C%20saya%20ingin%20meminta%20proposal%20penawaran%20harga%20proyek%20pengadaan%20outdoor.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tropica-teak"
                >
                  <PhoneCall size={16} />
                  <span>Minta Penawaran Proyek (WhatsApp)</span>
                </a>
                <Link 
                  href="/contact" 
                  style={{ 
                    padding: "13px 26px", 
                    borderRadius: "9999px", 
                    border: "1.5px solid rgba(255,255,255,0.35)", 
                    color: "white", 
                    fontWeight: "600", 
                    fontSize: "14px" 
                  }}
                >
                  Kunjungi Workshop Kami
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOG / OUTDOOR TIPS */}
      <section style={{ padding: "0 0 90px", borderTop: "1px solid var(--color-border)" }}>
        <div className="section-container" style={{ paddingTop: "70px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px", gap: "16px" }}>
            <div>
              <span className="tropica-pill tropica-pill-forest">Edukasi &amp; Inspirasi</span>
              <h2 style={{ fontSize: "clamp(24px, 3.5vw, 36px)", marginTop: "10px" }}>Tips Ruang Outdoor &amp; Perawatan Jati</h2>
            </div>
            <Link href="/blog" style={{ fontSize: "14px", fontWeight: "700", color: "var(--color-primary)", display: "flex", alignItems: "center", gap: "6px" }}>
              <span>Lihat Semua Artikel</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {blogPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`} className="tropica-card">
                <div style={{ position: "relative", height: "190px", width: "100%", overflow: "hidden", background: "var(--color-bg-alt)" }}>
                  <img src={post.coverImage} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ padding: "20px" }}>
                  <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--color-accent)", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: "6px" }}>
                    {post.category}
                  </span>
                  <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--color-primary)", marginBottom: "8px", lineHeight: "1.4" }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--color-text-muted)", lineHeight: "1.5" }}>
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
