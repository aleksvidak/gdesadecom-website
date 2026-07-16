import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PinMark from '@/components/PinMark'
import AnswerMachine from '@/components/AnswerMachine'
import DeparturesBoard from '@/components/DeparturesBoard'
import CategoryMarquee from '@/components/CategoryMarquee'
import { categories, hero, manifesto, ticket } from '@/content/copy'

/** Lebdeći „znak“ simboli (vrtić-motiv) — čisto dekorativni. */
function Znaci() {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  } as const
  return (
    <>
      <svg className="anim-bob pointer-events-none absolute right-[12%] top-[70px] w-[46px] text-[#F59E0B] opacity-75 [animation-delay:0.3s]" viewBox="0 0 24 24" {...common}>
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7" />
      </svg>
      <svg className="anim-bob pointer-events-none absolute right-[5%] top-[210px] w-10 text-[#EC4899] opacity-70 [animation-delay:1.2s]" viewBox="0 0 24 24" {...common}>
        <path d="M12 2 20 12 12 22 4 12Z" />
        <path d="M12 2v20M4 12h16" />
        <path d="M12 22c0 0-1 3-4 3" />
      </svg>
      <svg className="anim-bob pointer-events-none absolute right-[16%] top-[360px] w-[38px] text-[#22C55E] opacity-70 [animation-delay:0.7s]" viewBox="0 0 24 24" {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18M3.5 9h17M3.5 15h17" />
      </svg>
      <svg className="anim-bob pointer-events-none absolute right-[28%] top-[120px] w-[34px] text-[#06B6D4] opacity-65 [animation-delay:1.8s]" viewBox="0 0 24 24" {...common}>
        <path d="M3 15h18l-3 5H6Z" />
        <path d="M12 4v11M12 4l6 9M12 4 6 13" />
      </svg>
    </>
  )
}

export default function HomePage() {
  return (
    <>
      <Header />

      <header className="relative pb-10 pt-[84px] max-md:pt-14">
        <Znaci />
        <div className="mx-auto max-w-[1160px] px-7">
          <div className="anim-rise anim-d1 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.14em] text-label">
            <span className="h-2 w-2 rounded-full bg-[#FFB900]" />
            {hero.kicker}
          </div>
          <h1 className="anim-rise anim-d2 mt-[18px] text-balance text-[clamp(58px,9.2vw,124px)] font-black leading-[0.98] tracking-[-0.045em]">
            {hero.titleLead}
            <span className="inline-block text-indigo">{hero.titleMark}</span>
          </h1>
          <div className="anim-rise anim-d3">
            <AnswerMachine />
          </div>
          <div className="anim-rise anim-d4 mt-[46px] flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2.5 text-[13px] font-bold text-[#15803D]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#10B981]" />
              {hero.soon}
            </span>
            <span className="text-[13px] text-ink-2">{hero.note}</span>
          </div>
        </div>
      </header>

      <section>
        <div className="mx-auto max-w-[1160px] px-7">
          <DeparturesBoard />
        </div>
      </section>

      <CategoryMarquee />

      <section>
        <div className="mx-auto max-w-[880px] px-7 py-[110px] max-md:py-20">
          <p className="mb-[22px] text-[13px] font-bold uppercase tracking-[0.14em] text-label">{manifesto.kicker}</p>
          <p className="text-pretty text-[clamp(26px,3.6vw,40px)] font-bold leading-[1.32] tracking-[-0.025em]">
            {manifesto.segments.map((s, i) =>
              s.catKey ? (
                <span
                  key={i}
                  className="whitespace-nowrap rounded-[0.28em] px-[0.18em] py-[0.04em]"
                  style={{ background: categories[s.catKey].bg, color: categories[s.catKey].fg }}
                >
                  {s.text}
                </span>
              ) : (
                <span key={i}>{s.text}</span>
              ),
            )}
          </p>
          <p className="mt-[30px] max-w-[620px] text-[17px] leading-[1.7] text-ink-2">{manifesto.sub}</p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1160px] px-7 pb-[104px]">
          <div className="relative grid overflow-hidden rounded-3xl bg-gradient-to-br from-indigo to-[#9810FA] text-white shadow-[0_24px_50px_-20px_rgba(79,57,246,0.4)] md:grid-cols-[1fr_210px]">
            <div className="p-8 md:px-[42px] md:py-10">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white/75">{ticket.kicker}</p>
              <h2 className="my-2.5 mt-3 text-[clamp(24px,3vw,34px)] font-black tracking-[-0.03em]">{ticket.title}</h2>
              <p className="max-w-[420px] text-[15px] leading-relaxed text-white/90">{ticket.desc}</p>
            </div>
            <div className="relative flex flex-row items-center justify-center gap-4 border-t-2 border-dashed border-white/45 p-5 md:flex-col md:gap-2.5 md:border-l-2 md:border-t-0 md:px-[18px] md:py-7">
              <span className="absolute -top-[19px] left-[-19px] hidden h-[34px] w-[34px] rounded-full bg-warm md:block" />
              <span className="absolute -bottom-[19px] left-[-19px] hidden h-[34px] w-[34px] rounded-full bg-warm md:block" />
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-2xl border border-white/30 bg-white/15">
                <PinMark size={26} stroke={2} />
              </span>
              <span className="text-center text-[11px] font-extrabold uppercase tracking-[0.2em] text-white/85">
                {ticket.stubPlatform}
              </span>
              <span className="rounded-full bg-white px-3.5 py-[7px] text-[13px] font-extrabold text-indigo">
                {ticket.stubSoon}
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
