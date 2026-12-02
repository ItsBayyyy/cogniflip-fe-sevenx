import { UserCog, Mic, MessageCircleQuestion, ScrollText } from "lucide-react"

const STEPS = [
  {
    n: "01",
    icon: UserCog,
    title: "Pilih topik & persona",
    desc: "Tentukan konsep yang ingin kamu kuasai, lalu pilih murid virtual: The Friend, The Strict, The Socratic, The Comedian, atau The NAIN.",
  },
  {
    n: "02",
    icon: Mic,
    title: "Jelaskan dengan caramu",
    desc: "Tekan Hold to Talk dan ajarkan konsepnya dengan suara, atau ketik penjelasanmu. Kamu gurunya di sesi ini.",
  },
  {
    n: "03",
    icon: MessageCircleQuestion,
    title: "Murid bertanya & menyanggah",
    desc: "Murid virtual mengajukan pertanyaan lanjutan dan Sokratik, serta menolak penjelasan yang lemah sampai kamu bisa memperbaikinya.",
  },
  {
    n: "04",
    icon: ScrollText,
    title: "Akhiri sesi, baca laporannya",
    desc: "Agen Dosen Penilai menilai Clarity, Depth, Pacing, dan Charisma, lalu memberi satu Coach Moment untuk sesi berikutnya.",
  },
]

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="px-4 sm:px-8 py-20 sm:py-28 max-w-6xl mx-auto"
    >
      <div className="max-w-2xl mb-14 sm:mb-20">
        <span className="inline-block text-[12px] uppercase tracking-[0.18em] text-muted-foreground mb-4">
          Cara kerja
        </span>
        <h2 className="text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.05] font-semibold tracking-tight text-balance">
          Empat langkah untuk benar-benar paham.
        </h2>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-4">
        {/* Connecting line on wide desktop, where all four steps sit in one row */}
        <div
          aria-hidden
          className="hidden lg:block absolute left-[12%] right-[12%] top-[44px] h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.7 0.18 310 / 0.35), oklch(0.78 0.16 350 / 0.35), transparent)",
          }}
        />

        {STEPS.map((s) => {
          const Icon = s.icon
          return (
            <div
              key={s.n}
              className="relative rounded-3xl bg-card/70 backdrop-blur-md border border-white/60 p-7 sm:p-8 shadow-[0_8px_24px_-16px_oklch(0.5_0.05_330/0.3)]"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="grid place-items-center size-12 rounded-2xl bg-foreground text-background shadow-[0_8px_18px_-8px_oklch(0.2_0.02_60/0.5)]">
                  <Icon className="size-5" strokeWidth={1.7} />
                </div>
                <span className="text-[13px] font-mono tracking-[0.1em] text-muted-foreground">
                  {s.n}
                </span>
              </div>
              <h3 className="text-[19px] font-semibold tracking-tight mb-2">
                {s.title}
              </h3>
              <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
