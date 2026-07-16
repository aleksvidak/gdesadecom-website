'use client'

import { useEffect, useState } from 'react'
import { answers, hero, type AnswerMode, type CategoryKey } from '@/content/copy'

const MODES: AnswerMode[] = ['sada', 'danas', 'vikend']
const FADE_MS = 220
const ROTATE_MS = 7000

/** Ikonica kategorije u dot-grid placeholderu — ista kao ImagePh u aplikaciji. */
function CategoryGlyph({ catKey }: { catKey: CategoryKey }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  } as const
  switch (catKey) {
    case 'outdoor':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M5.2 18.8l1.7-1.7M17.1 6.9l1.7-1.7" />
        </svg>
      )
    case 'igraonice':
      return (
        <svg {...common}>
          <path d="M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11Z" />
          <path d="M9 14c1 .8 2 .8 3 0s2-.8 3 0" strokeWidth={1.5} />
        </svg>
      )
    case 'umetnost':
      return (
        <svg {...common}>
          <path d="M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3 3h-2a2 2 0 0 0-2 2c0 1 .5 1.5.5 2.5S13.5 21 12 21Z" />
          <circle cx="7.5" cy="11.5" r="1" />
          <circle cx="11" cy="7.5" r="1" />
          <circle cx="15.5" cy="9" r="1" />
        </svg>
      )
    case 'nauka':
      return (
        <svg {...common}>
          <path d="M10 2.5v6L5.2 16.6A3 3 0 0 0 7.8 21h8.4a3 3 0 0 0 2.6-4.4L14 8.5v-6" />
          <path d="M8.5 2.5h7M7.5 14h9" />
        </svg>
      )
    case 'rodjendani':
      return (
        <svg {...common}>
          <path d="M4 21h16M5 21v-7h14v7M7 14v-3h10v3M12 8V6" />
          <path d="M12 6a1.5 1.5 0 0 0 1.5-1.5C13.5 3.5 12 2 12 2s-1.5 1.5-1.5 2.5A1.5 1.5 0 0 0 12 6Z" />
        </svg>
      )
    case 'kampovi':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M8 3v4M16 3v4M3 10h18" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
  }
}

export default function AnswerMachine() {
  const [mode, setMode] = useState<AnswerMode>('danas')
  const [idx, setIdx] = useState(0)
  const [fading, setFading] = useState(false)

  const swapTo = (nextMode: AnswerMode, nextIdx: number) => {
    setFading(true)
    setTimeout(() => {
      setMode(nextMode)
      setIdx(nextIdx)
      setFading(false)
    }, FADE_MS)
  }

  useEffect(() => {
    const t = setTimeout(() => swapTo(mode, (idx + 1) % answers[mode].length), ROTATE_MS)
    return () => clearTimeout(t)
  }, [mode, idx])

  const a = answers[mode][idx]

  return (
    <div className="mt-8 max-w-[610px] sm:mt-9">
      <div className="flex flex-wrap gap-2" role="group" aria-label={hero.tabsAriaLabel}>
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => mode !== m && swapTo(m, 0)}
            className={`cursor-pointer rounded-full border px-[18px] py-2.5 text-[13px] font-bold motion-safe:transition-all ${
              mode === m
                ? 'border-indigo bg-indigo text-white shadow-[0_8px_18px_-10px_rgba(79,57,246,0.8)]'
                : 'border-ink/10 bg-white/[0.65] text-label hover:border-indigo/30 hover:bg-white hover:text-ink'
            }`}
          >
            {hero.tabs[m]}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className={`mt-[22px] motion-safe:transition-all motion-safe:duration-200 ${
          fading ? 'translate-y-1.5 opacity-0' : 'opacity-100'
        }`}
      >
        <p className="text-[clamp(18px,2vw,23px)] font-bold leading-[1.35] tracking-[-0.015em] text-ink">
          <span className="shadow-[inset_0_-0.5em_0_var(--color-primary-soft)]">{a.line}</span>
        </p>

        {/* Kartica = DS list row: white / radius 18 / hairline / dot-grid placeholder thumb */}
        <div className="mt-[18px] flex w-full max-w-[430px] gap-3 rounded-[18px] border border-hairline bg-white/90 p-3 shadow-[0_14px_30px_-24px_rgba(15,23,43,0.35)] backdrop-blur">
          <span className="relative block h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[14px] bg-warm">
            <span
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(79,57,246,0.14) 1px, transparent 1.5px)',
                backgroundSize: '18px 18px',
              }}
            />
            <span className="absolute inset-0 flex items-center justify-center text-indigo opacity-55">
              <CategoryGlyph catKey={a.catKey} />
            </span>
          </span>
          <span className="flex min-w-0 flex-1 flex-col justify-center">
            <span className="text-xs font-bold text-indigo">{a.catLabel}</span>
            <span className="mt-1 truncate text-sm font-bold text-ink">{a.title}</span>
            <span className="mt-2 flex items-center justify-between gap-2">
              <span className="inline-flex rounded-[10px] border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-bold leading-4 text-indigo-600">
                {a.ageTag}
              </span>
              <span className="truncate text-xs text-ink-2">{a.meta}</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
