'use client'

import { useEffect, useState } from 'react'
import { answers, categories, hero, type AnswerMode } from '@/content/copy'

const MODES: AnswerMode[] = ['sada', 'danas', 'vikend']
const FADE_MS = 220
const ROTATE_MS = 7000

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
  const cat = categories[a.catKey]

  return (
    <div className="mt-11 max-w-[640px]">
      <div className="flex flex-wrap gap-2" role="group" aria-label={hero.tabsAriaLabel}>
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => mode !== m && swapTo(m, 0)}
            className={`cursor-pointer rounded-full border-[1.5px] px-5 py-[11px] text-sm font-bold motion-safe:transition-all ${
              mode === m
                ? 'border-ink bg-ink text-warm'
                : 'border-ink/15 bg-transparent text-label hover:border-ink hover:text-ink'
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
        <p className="text-[clamp(19px,2.4vw,26px)] font-semibold leading-[1.35] tracking-[-0.01em] text-ink">
          <span className="shadow-[inset_0_-0.55em_0_#EEF2FF]">{a.line}</span>
        </p>
        <div className="relative mt-[18px] inline-flex items-center gap-4 rounded-2xl border border-ink/10 bg-white py-3.5 pl-4 pr-[74px] shadow-[0_10px_30px_-12px_rgba(15,23,43,0.18)]">
          <span className="absolute right-3 top-2.5 rounded-full border border-ink/10 px-2 py-[3px] text-[9px] font-extrabold uppercase tracking-[0.16em] text-ink-3">
            {hero.primerTag}
          </span>
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] text-xs font-extrabold"
            style={{ background: cat.bg, color: cat.fg }}
          >
            {a.catShort}
          </span>
          <span>
            <span className="block text-[15.5px] font-bold tracking-[-0.01em]">{a.title}</span>
            <span className="block pt-[3px] text-[12.5px] tabular-nums text-ink-2">{a.meta}</span>
          </span>
        </div>
      </div>
    </div>
  )
}
