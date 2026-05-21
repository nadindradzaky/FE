"use client";

import { useRouter } from "next/navigation";

const RED = "#C8102E";

const styles = {
  root: {
    fontFamily: "'Plus Jakarta Sans', 'Segoe UI', sans-serif",
    display: "flex",
    height: "100vh",
    background: "transparent",
    overflow: "hidden",
  },
  navbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 60px",
    background: "rgba(255, 255, 255, 0.4)",
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    borderBottom: "1px solid rgba(255, 255, 255, 0.4)",
    flexShrink: 0,
    zIndex: 10,
  },
  navLeft: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  navCenter: {
    display: "flex",
    alignItems: "center",
    gap: 28,
    justifyContent: "center",
  },
  navRight: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flex: 1,
    justifyContent: "flex-end",
  },
  navItemHorizontal: (active) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 14,
    fontWeight: 600,
    color: active ? RED : "#666",
    cursor: "pointer",
    background: "none",
    border: "none",
    padding: 0,
    fontFamily: "inherit",
    transition: "color 0.15s",
  }),
};

if (typeof document !== "undefined") {
  const spinStyle = document.createElement("style");
  spinStyle.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  `;
  document.head.appendChild(spinStyle);
}

export default function LRAuth() {
  const router = useRouter();

  const navItems = [
    { icon: "🏠", label: "Beranda", key: "home" },
    { icon: "✨", label: "Fitur", key: "fitur" },
    { icon: "📂", label: "Kategori", key: "kategori" },
    { icon: "❓", label: "Bantuan", key: "bantuan" },
  ];

  return (
    <div style={{ ...styles.root, flexDirection: "column" }}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <div
            style={{
              width: 40,
              height: 40,
              background: RED,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 16,
              fontWeight: 800,
              color: "white",
              letterSpacing: -1,
            }}
          >
            LM
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#111", letterSpacing: -0.5 }}>LAMA</div>
        </div>

        <div style={styles.navCenter}>
          {navItems.map((item) => (
            <button
              key={item.key}
              style={styles.navItemHorizontal(item.key === "home")}
              onClick={() => {
                if (item.key === "home") {
                  document.getElementById("main-container")?.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div style={styles.navRight}>
          <button
            onClick={() => router.push("/login")}
            style={{
              background: "transparent",
              color: "#333",
              border: "1px solid #ddd",
              padding: "9px 20px",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#f5f5f5")}
            onMouseOut={(e) => (e.target.style.background = "transparent")}
          >
            Masuk
          </button>
          <button
            onClick={() => router.push("/register")}
            style={{
              background: RED,
              color: "white",
              border: "none",
              padding: "10px 20px",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "background 0.2s",
            }}
            onMouseOver={(e) => (e.target.style.background = "#9c0b23")}
            onMouseOut={(e) => (e.target.style.background = RED)}
          >
            Daftar
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div
        id="main-container"
        style={{
          flex: 1,
          overflowY: "auto",
          background: "transparent",
        }}
      >
        {/* ================= HERO SECTION ================= */}
        <div
          style={{
            background: "linear-gradient(135deg,#C8102E 0%,#9c0b23 100%)",
            minHeight: 420,
            padding: "60px 60px 80px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              right: -120,
              top: -100,
              width: 400,
              height: 400,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.07)",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 70,
              position: "relative",
              zIndex: 2,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: "white",
                  letterSpacing: -1,
                }}
              >
                LAMA
              </div>

              <div
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: 13,
                  marginTop: 2,
                }}
              >
                Laporan Masyarakat
              </div>
            </div>


          </div>

          <div
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: 650,
            }}
          >
            <div
              style={{
                fontSize: 56,
                lineHeight: 1.05,
                fontWeight: 800,
                color: "white",
                letterSpacing: -2,
              }}
            >
              Satu Portal Untuk Semua Laporan Warga
            </div>

            <div
              style={{
                marginTop: 22,
                fontSize: 17,
                color: "rgba(255,255,255,0.82)",
                lineHeight: 1.8,
                maxWidth: 560,
              }}
            >
              Laporkan jalan rusak, banjir, sampah, lampu mati,
              fasilitas umum rusak, dan berbagai masalah lingkungan
              secara cepat dan transparan melalui platform LAMA.
            </div>

            <div
              style={{
                display: "flex",
                gap: 14,
                marginTop: 32,
                flexWrap: "wrap",
              }}
            >
              <button
                onClick={() => router.push("/login")}
                style={{
                  background: "white",
                  color: RED,
                  border: "none",
                  padding: "15px 28px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                🚨 Buat Laporan
              </button>

              <button
                onClick={() => {
                  document.getElementById("main-container")?.scrollTo({ top: 800, behavior: "smooth" });
                }}
                style={{
                  background: "rgba(255,255,255,0.12)",
                  color: "white",
                  border: "1px solid rgba(255,255,255,0.15)",
                  padding: "15px 28px",
                  borderRadius: 14,
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                  backdropFilter: "blur(10px)",
                }}
              >
                📍 Lihat Laporan
              </button>
            </div>
          </div>
        </div>

        {/* ================= FITUR ================= */}
        <div style={{ padding: "60px" }}>
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#111",
              letterSpacing: -1,
            }}
          >
            Fitur Lengkap Website LAMA
          </div>

          <div
            style={{
              color: "#777",
              marginTop: 12,
              fontSize: 15,
              lineHeight: 1.8,
              maxWidth: 700,
            }}
          >
            Sistem pelaporan masyarakat modern untuk membantu warga
            melaporkan masalah lingkungan dengan cepat, aman, dan transparan.
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
              gap: 20,
              marginTop: 36,
            }}
          >
            {[
              {
                icon: "⚡",
                title: "Form Laporan Cepat",
                desc: "Input judul, kategori, deskripsi, dan tingkat urgensi laporan.",
              },
              {
                icon: "📸",
                title: "Upload Bukti",
                desc: "Upload foto/video bukti kerusakan dengan drag & drop.",
              },
              {
                icon: "📍",
                title: "Geotagging Lokasi",
                desc: "Drop pin lokasi langsung menggunakan peta interaktif.",
              },
              {
                icon: "🙈",
                title: "Laporan Anonim",
                desc: "Lindungi identitas pelapor demi keamanan dan kenyamanan.",
              },
              {
                icon: "📋",
                title: "Tracking Laporan",
                desc: "Pantau status laporan Pending, Diproses, atau Selesai.",
              },
              {
                icon: "👨💼",
                title: "Dashboard Admin",
                desc: "Kelola laporan warga dan proses penanganan secara realtime.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="glass"
                style={{
                  borderRadius: 24,
                  padding: "28px",
                }}
              >
                <div style={{ fontSize: 40 }}>{item.icon}</div>

                <div
                  style={{
                    marginTop: 18,
                    fontSize: 20,
                    fontWeight: 800,
                    color: "#111",
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    color: "#777",
                    fontSize: 14,
                    lineHeight: 1.8,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= KATEGORI ================= */}
        <div
          style={{
            padding: "0 60px 60px",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#111",
              letterSpacing: -1,
            }}
          >
            Kategori Laporan
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
              gap: 20,
              marginTop: 34,
            }}
          >
            {[
              {
                icon: "🛣️",
                title: "Infrastruktur & Jalan",
                desc: "Jalan berlubang, lampu mati, jembatan rusak, pembatas jalan hancur.",
              },
              {
                icon: "♻️",
                title: "Sanitasi & Lingkungan",
                desc: "Sampah menumpuk, got mampet, limbah, genangan air.",
              },
              {
                icon: "🌪️",
                title: "Dampak Bencana Alam",
                desc: "Pohon tumbang, longsor kecil, fasilitas rusak akibat bencana.",
              },
              {
                icon: "🏘️",
                title: "Fasilitas Sosial & Keamanan",
                desc: "Pos ronda rusak, taman bermain rusak, vandalisme fasilitas umum.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="glass"
                style={{
                  borderRadius: 22,
                  padding: "26px",
                }}
              >
                <div style={{ fontSize: 40 }}>{item.icon}</div>

                <div
                  style={{
                    marginTop: 18,
                    fontSize: 18,
                    fontWeight: 800,
                    color: "#111",
                  }}
                >
                  {item.title}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    color: "#777",
                    lineHeight: 1.8,
                    fontSize: 14,
                  }}
                >
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= FAQ ================= */}
        <div
          className="glass"
          style={{
            margin: "0 60px 60px",
            borderRadius: "32px",
            padding: "60px",
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: "#111",
              letterSpacing: -1,
              marginBottom: 36,
            }}
          >
            Bantuan (FAQ)
          </div>

          {[
            {
              q: "Bagaimana cara membuat laporan baru?",
              a: "Klik tombol Buat Laporan → isi form laporan → upload foto → tandai lokasi → kirim laporan.",
            },
            {
              q: "Apakah harus login untuk melapor?",
              a: "Tidak wajib. Namun login memudahkan tracking dan riwayat laporan.",
            },
            {
              q: "Apakah identitas saya aman?",
              a: "Ya. Anda dapat mengaktifkan fitur anonim agar data tidak terlihat publik.",
            },
            {
              q: "Berapa lama laporan diproses?",
              a: "Verifikasi maksimal 1x24 jam tergantung tingkat kerusakan dan kategori.",
            },
            {
              q: "Apa arti status laporan?",
              a: "Pending = menunggu verifikasi, Diproses = sedang ditangani, Selesai = masalah berhasil diperbaiki.",
            },
          ].map((faq, i) => (
            <div
              key={i}
              style={{
                padding: "20px 0",
                borderBottom: "1px solid #eee",
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#111",
                }}
              >
                {faq.q}
              </div>

              <div
                style={{
                  marginTop: 10,
                  color: "#777",
                  lineHeight: 1.8,
                  fontSize: 14,
                }}
              >
                {faq.a}
              </div>
            </div>
          ))}

          <div
            className="glass"
            style={{
              marginTop: 40,
              padding: "26px",
              borderRadius: 20,
            }}
          >
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: RED,
              }}
            >
              📞 Kontak Darurat
            </div>

            <div
              style={{
                marginTop: 16,
                lineHeight: 2,
                color: "#555",
                fontSize: 14,
              }}
            >
              🚒 Pemadam Kebakaran: 113 <br />
              🚑 Ambulans: 118 <br />
              👮 Polisi: 110 <br />
              🏘️ Posko RT/RW: 021-12345678
            </div>
          </div>
        </div>

        {/* ================= FOOTER ================= */}
        <div style={{ textAlign: "center", padding: "30px", fontSize: 13, color: "#aaa", background: "transparent" }}>
          © {new Date().getFullYear()} LAMA (Laporan Masyarakat). All rights reserved.
        </div>
      </div>
    </div>
  );
}