import {
  BookOpenCheck,
  ClipboardList,
  Presentation,
  Brain,
  Library,
  School,
} from "lucide-react"

/**
 * Learning scenarios instead of testimonials: no invented people or quotes,
 * just concrete situations where explaining a concept out loud helps.
 */
const USE_CASES = [
  {
    icon: BookOpenCheck,
    title: "Persiapan ujian",
    body: "Ajarkan ulang setiap bab ke murid virtual. Bagian yang membuatmu terbata-bata adalah bagian yang perlu kamu pelajari lagi.",
  },
  {
    icon: ClipboardList,
    title: "Memahami konsep sebelum kuis",
    body: "Uji dulu apakah kamu bisa menjelaskan definisinya dengan kata-katamu sendiri, bukan sekadar mengenali jawabannya.",
  },
  {
    icon: Presentation,
    title: "Latihan presentasi tugas kelompok",
    body: "Bawakan bagianmu di depan The Strict atau The NAIN, dan hadapi pertanyaan sulit sebelum dosen yang menanyakannya.",
  },
  {
    icon: Brain,
    title: "Belajar mandiri tanpa menyontek AI",
    body: "AI tetap ada, tapi perannya dibalik: ia bertanya, kamu yang berpikir. Pemahamannya jadi milikmu sendiri.",
  },
  {
    icon: Library,
    title: "Menguji pemahaman materi kuliah",
    body: "Setelah membaca slide atau jurnal, jelaskan intinya ke The Socratic dan lihat seberapa dalam pemahamanmu di laporan.",
  },
  {
    icon: School,
    title: "Latihan reflektif dari guru/dosen",
    body: "Guru dan dosen bisa memberi tugas menjelaskan satu konsep, lalu siswa melampirkan laporan PDF sebagai bahan refleksi.",
  },
]

export function TestimonialsSection() {
  return (
    <section
      id="use-cases"
      className="px-4 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto"
    >
      <div className="max-w-2xl mb-12 sm:mb-16">
        <span className="inline-block text-[12px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
          Skenario belajar
        </span>
        <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] font-semibold tracking-tight text-balance">
          Kapan Cogniflip paling berguna.
        </h2>
        <p className="mt-4 text-[15.5px] sm:text-[17px] leading-relaxed text-muted-foreground text-pretty">
        Untuk pelajar SMA/sederajat dan mahasiswa: setiap kali kamu perlu memastikan
          bahwa kamu benar-benar paham, bukan sekadar merasa paham.
        </p>
      </div>

      <ul
        role="list"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
      >
        {USE_CASES.map((u) => {
          const Icon = u.icon
          return (
            <li
              key={u.title}
              className="group relative rounded-3xl bg-card/70 backdrop-blur-md border border-white/60 p-6 sm:p-7 shadow-[0_8px_24px_-16px_oklch(0.5_0.05_330/0.3)] flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span
                aria-hidden
                className="grid place-items-center size-11 rounded-2xl bg-foreground/[0.04] border border-foreground/[0.06] text-foreground/80 shrink-0"
              >
                <Icon className="size-[18px]" />
              </span>
              <h3 className="text-[16.5px] font-semibold tracking-tight text-foreground">
                {u.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-muted-foreground text-pretty">
                {u.body}
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
