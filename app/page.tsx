import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AnswerMachine from '@/components/AnswerMachine'
import DeparturesBoard from '@/components/DeparturesBoard'
import CategoryMarquee from '@/components/CategoryMarquee'
import NotifyForm from '@/components/NotifyForm'
import { categories, hero, howItWorks, manifesto, spotlight, ticket } from '@/content/copy'

function StepIcon({ name }: { name: 'search' | 'spark' | 'message' }) {
  const common = {
    width: 27,
    height: 27,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  } as const

  if (name === 'search') {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5M8.5 11h5M11 8.5v5" />
      </svg>
    )
  }

  if (name === 'message') {
    return (
      <svg {...common}>
        <path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5.5 3v-3H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
        <path d="M7.5 10h9M7.5 13.5h5.5" />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <path d="m12 2 1.2 4.5a5.7 5.7 0 0 0 4.1 4.1L22 12l-4.7 1.4a5.7 5.7 0 0 0-4.1 4.1L12 22l-1.3-4.5a5.7 5.7 0 0 0-4-4.1L2 12l4.7-1.4a5.7 5.7 0 0 0 4-4.1L12 2Z" />
    </svg>
  )
}

function DecorativeMarks() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <svg className="anim-bob absolute -left-5 bottom-28 w-24 text-white/80 [animation-delay:1.2s]" viewBox="0 0 100 42" fill="none">
        <path d="M2 29c14-22 25 22 39 0s26 22 40 0 17 0 17 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        <section className="px-4 pb-9 pt-5 sm:px-6 sm:pt-7 lg:px-8">
          <div className="hero-shell relative mx-auto max-w-[1240px] overflow-hidden rounded-[30px] border border-white/70 px-5 py-9 sm:rounded-[40px] sm:px-9 sm:py-12 lg:px-14 lg:py-14">
            <div className="hero-glow" aria-hidden="true" />
            <div className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(410px,.98fr)] lg:gap-14">
              <div className="max-w-[650px]">
                <p className="anim-rise anim-d1 inline-flex items-center gap-2 rounded-full border border-indigo/10 bg-white/80 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.16em] text-indigo shadow-sm backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-sunny" />
                  {hero.eyebrow}
                </p>
                <h1 className="anim-rise anim-d2 mt-6 text-balance text-[clamp(54px,7.25vw,96px)] font-black leading-[0.94] tracking-[-0.055em] text-ink">
                  {hero.titleLead}
                  <span className="inline-block text-indigo">{hero.titleMark}</span>
                </h1>
                <p className="anim-rise anim-d3 mt-6 max-w-[560px] text-pretty text-[17px] font-medium leading-[1.6] text-ink-2 sm:text-[19px]">
                  {hero.intro}
                </p>
                <div className="anim-rise anim-d4">
                  <AnswerMachine />
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[570px] pb-0 sm:pb-20 lg:pb-12">
                <div className="relative min-h-[430px] overflow-hidden rounded-[30px] bg-indigo sm:min-h-[560px] sm:rounded-[36px]">
                  <Image
                    src="/images/family-discovery-portrait.webp"
                    alt="Roditelj sa dvoje dece na putu ka sportskim, umetničkim i naučnim aktivnostima"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="object-cover object-bottom"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                  <DecorativeMarks />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/[0.92] px-3.5 py-2 text-xs font-bold text-ink shadow-[0_8px_24px_rgba(15,23,43,0.14)] backdrop-blur-md sm:left-7 sm:top-7">
                    <span className="h-2.5 w-2.5 rounded-full bg-success shadow-[0_0_0_4px_rgba(16,185,129,0.14)]" />
                    {hero.photoBadge}
                  </div>
                  <p className="absolute bottom-6 left-6 max-w-[260px] text-[17px] font-bold leading-snug text-white sm:bottom-8 sm:left-8 sm:text-[20px]">
                    {hero.photoCaption}
                  </p>
                </div>

                <div className="absolute -bottom-2 left-3 hidden items-center gap-3 rounded-[18px] border border-hairline bg-white p-3.5 pr-5 shadow-[0_18px_40px_-16px_rgba(15,23,43,0.3)] sm:flex lg:-left-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-success-50 text-success-700">
                    <StepIcon name="spark" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-2">{hero.visualCardKicker}</span>
                    <span className="mt-0.5 block text-sm font-extrabold text-ink">{hero.visualCardTitle}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="relative mt-11 grid gap-3 border-t border-ink/10 pt-6 sm:grid-cols-3 lg:mt-14">
              {hero.proof.map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-bold text-label">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path d="m3 7.2 2.4 2.4L11 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="kako-radi" className="scroll-mt-24 px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-[1120px]">
            <div className="max-w-[680px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-indigo">{howItWorks.kicker}</p>
              <h2 className="mt-3 text-balance text-[clamp(34px,5vw,56px)] font-black leading-[1.02] tracking-[-0.045em] text-ink">
                {howItWorks.title}
              </h2>
              <p className="mt-5 max-w-[570px] text-[17px] leading-[1.65] text-ink-2">{howItWorks.intro}</p>
            </div>

            <div className="mt-11 grid gap-4 md:grid-cols-3">
              {howItWorks.steps.map((step, index) => (
                <article key={step.title} className="group rounded-[24px] border border-hairline bg-white p-6 shadow-[0_2px_8px_rgba(15,23,43,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_-22px_rgba(15,23,43,0.35)] sm:p-7">
                  <div className="flex items-start justify-between gap-5">
                    <span className={`flex h-14 w-14 items-center justify-center rounded-[18px] ${step.tone}`}>
                      <StepIcon name={step.icon} />
                    </span>
                    <span className="text-sm font-black text-ink-3">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 text-[21px] font-extrabold tracking-[-0.025em] text-ink">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-ink-2">{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <CategoryMarquee />

        <section id="aktivnosti" className="scroll-mt-24 px-6 py-20 sm:py-28">
          <div className="mx-auto grid max-w-[1120px] items-start gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(280px,.7fr)]">
            <DeparturesBoard />
            <aside className="rounded-[28px] bg-indigo-50 p-7 sm:p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[16px] bg-indigo text-white shadow-[0_10px_24px_-10px_rgba(79,57,246,0.75)]">
                <StepIcon name="spark" />
              </span>
              <p className="mt-7 text-[12px] font-extrabold uppercase tracking-[0.16em] text-indigo">{spotlight.kicker}</p>
              <h2 className="mt-3 text-[30px] font-black leading-[1.08] tracking-[-0.04em] text-ink">{spotlight.title}</h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-ink-2">{spotlight.desc}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {spotlight.categories.map((key) => (
                  <span
                    key={key}
                    className="rounded-full px-3 py-2 text-xs font-bold"
                    style={{ background: categories[key].bg, color: categories[key].fg }}
                  >
                    {categories[key].label}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="px-6 pb-20 sm:pb-28">
          <div className="mx-auto max-w-[960px] rounded-[30px] border border-hairline bg-white px-6 py-12 shadow-[0_2px_8px_rgba(15,23,43,0.04)] sm:px-12 sm:py-16">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-indigo">{manifesto.kicker}</p>
            <p className="mt-5 text-pretty text-[clamp(25px,3.6vw,40px)] font-bold leading-[1.32] tracking-[-0.03em] text-ink">
              {manifesto.segments.map((segment, index) =>
                segment.catKey ? (
                  <span
                    key={index}
                    className="whitespace-nowrap rounded-[0.3em] px-[0.2em] py-[0.04em]"
                    style={{ background: categories[segment.catKey].bg, color: categories[segment.catKey].fg }}
                  >
                    {segment.text}
                  </span>
                ) : (
                  <span key={index}>{segment.text}</span>
                ),
              )}
            </p>
            <p className="mt-8 max-w-[700px] text-[16px] leading-[1.75] text-ink-2">{manifesto.sub}</p>
          </div>
        </section>

        <section id="aplikacija" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="relative mx-auto grid max-w-[1120px] overflow-hidden rounded-[32px] bg-indigo text-white shadow-[0_28px_60px_-24px_rgba(79,57,246,0.55)] md:grid-cols-[1fr_270px]">
            <div className="relative overflow-hidden px-7 py-10 sm:px-11 sm:py-12">
              <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
              <div className="relative">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-white/70">{ticket.kicker}</p>
                <h2 className="mt-3 max-w-[650px] text-[clamp(28px,4vw,44px)] font-black leading-[1.05] tracking-[-0.04em]">{ticket.title}</h2>
                <p className="mt-5 max-w-[620px] text-[16px] leading-[1.65] text-white/[0.82]">{ticket.desc}</p>
                <NotifyForm />
              </div>
            </div>
            <div className="relative flex items-center gap-4 border-t-2 border-dashed border-white/[0.35] bg-indigo-deep/[0.35] px-7 py-7 md:flex-col md:justify-center md:border-l-2 md:border-t-0">
              <span className="absolute -left-[18px] -top-[18px] hidden h-9 w-9 rounded-full bg-warm md:block" />
              <span className="absolute -bottom-[18px] -left-[18px] hidden h-9 w-9 rounded-full bg-warm md:block" />
              <Image src="/igraliste-icon.png" alt="" aria-hidden="true" width={62} height={62} className="rounded-[18px] border border-white/30 shadow-lg" />
              <div className="md:text-center">
                <span className="block text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/70">{ticket.stubPlatform}</span>
                <span className="mt-2 inline-flex rounded-full bg-white px-4 py-2 text-[13px] font-extrabold text-indigo">{ticket.stubSoon}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
