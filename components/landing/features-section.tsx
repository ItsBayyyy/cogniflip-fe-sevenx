import {
  Mic2,
  MessageCircleQuestion,
  Users2,
  ClipboardCheck,
  History,
  FileDown,
  TriangleAlert,
} from "lucide-react"

const FEATURES = [
  {
    icon: Mic2,
    title: "Jelaskan lewat suara atau ketik",
    desc: "Tekan Hold to Talk dan jelaskan dengan kata-katamu sendiri, atau ketik kalau sedang di tempat ramai.",
    accent: "oklch(0.78 0.18 25 / 0.18)", // coral
  },
  {
    icon: MessageCircleQuestion,
    title: "Murid yang berani menyanggah",
    desc: "Murid virtual mengajukan pertanyaan lanjutan dan pertanyaan Sokratik, lalu menolak penjelasan yang masih lemah.",
    accent: "oklch(0.78 0.16 350 / 0.18)", // pink
  },
  {
    icon: Users2,
    title: "5 persona murid",
    desc: "Dari The Friend yang suportif sampai The NAIN yang dramatis — pilih lawan bicara sesuai tantangan yang kamu mau.",
    accent: "oklch(0.7 0.18 310 / 0.18)", // lavender
  },
  {
    icon: ClipboardCheck,
    title: "Penilaian dari Agen Dosen",
    desc: "Transkripmu dinilai pada Clarity, Depth, Pacing, dan Charisma, lengkap dengan kekuatan, celah, dan Coach Moment.",
    accent: "oklch(0.82 0.15 55 / 0.18)", // peach
  },
  {
    icon: History,
    title: "Riwayat & transkrip tersimpan",
    desc: "Setiap sesi tersimpan, jadi kamu bisa membaca ulang penjelasanmu dan melihat perkembanganmu dari waktu ke waktu.",
    accent: "oklch(0.75 0.18 280 / 0.18)", // violet
  },
  {
    icon: FileDown,
    title: "Laporan siap cetak",
    desc: "Cetak atau simpan laporan sesi sebagai PDF untuk bahan refleksi atau dilampirkan ke tugas.",
    accent: "oklch(0.78 0.18 25 / 0.18)",
  },
]

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="px-4 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto"
    >
      {/* Masalahnya — the "why" before the "what", so the features read as a
          response to a real learning problem rather than a spec list. */}
      <div className="mb-20 sm:mb-28 rounded-3xl bg-card/70 backdrop-blur-md border border-white/60 p-7 sm:p-10 shadow-[0_8px_24px_-16px_oklch(0.5_0.05_330/0.3)] grid lg:grid-cols-[auto_1fr] gap-8 lg:gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
            <TriangleAlert className="size-3.5" aria-hidden />
            Masalahnya
          </span>
          <div className="text-[56px] sm:text-[72px] font-semibold tracking-tight leading-none tabular-nums">
            92%
          </div>
          <p className="mt-3 text-[13.5px] leading-snug text-muted-foreground max-w-[16rem]">
            pelajar memakai AI untuk belajar pada 2025, naik dari 66% pada 2024.
            <span className="block mt-1 text-[12px] text-foreground/50">
              Sumber: Microsoft Education, 2025
            </span>
          </p>
        </div>
        <div className="max-w-2xl">
          <h2 className="text-[26px] sm:text-[34px] leading-[1.1] font-semibold tracking-tight text-balance">
            Merasa paham, padahal belum tentu bisa menjelaskan.
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16.5px] leading-relaxed text-muted-foreground text-pretty">
            Saat AI selalu menjawab untuk kita, otak jarang diajak berpikir keras. Hasilnya
            ketergantungan kognitif dan <span className="text-foreground/80 font-medium">ilusi kompetensi</span>:
            kita merasa sudah mengerti, tapi tidak bisa menjelaskan konsep dasarnya tanpa
            bantuan AI.
          </p>
        </div>
      </div>

      <div className="max-w-2xl mb-12 sm:mb-16">
        <span className="inline-block text-[12px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
          Solusinya
        </span>
        <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] font-semibold tracking-tight text-balance">
          Kamu yang mengajar. AI yang bertanya.
        </h2>
        <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
          Cogniflip adalah platform belajar Reverse-Tutor berbasis teknik Feynman: kalau
          kamu bisa menjelaskannya dengan sederhana, berarti kamu benar-benar paham.
          Fitur-fiturnya divalidasi lewat survei 39 mahasiswa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {FEATURES.map((f) => {
          const Icon = f.icon
          return (
            <div
              key={f.title}
              className="group relative rounded-3xl bg-card/70 backdrop-blur-md border border-white/60 p-6 sm:p-7 hover:bg-card transition shadow-[0_8px_24px_-16px_oklch(0.5_0.05_330/0.3)]"
            >
              <div
                className="grid place-items-center size-11 rounded-2xl mb-5 transition group-hover:scale-105"
                style={{ background: f.accent }}
              >
                <Icon className="size-5 text-foreground/80" strokeWidth={1.7} />
              </div>
              <h3 className="text-[17px] font-semibold tracking-tight mb-2">
                {f.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground">
                {f.desc}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
