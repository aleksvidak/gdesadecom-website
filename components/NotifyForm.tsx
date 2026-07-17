'use client'

import { useState } from 'react'
import { notify } from '@/content/copy'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function NotifyForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending') return

    const honeypot = (new FormData(e.currentTarget).get('website') as string) ?? ''
    setStatus('sending')
    setError('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website: honeypot }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (data.ok) {
        setStatus('success')
      } else {
        setStatus('error')
        setError(data.error === 'invalid' ? notify.errorInvalid : notify.errorGeneric)
      }
    } catch {
      setStatus('error')
      setError(notify.errorGeneric)
    }
  }

  if (status === 'success') {
    return (
      <p aria-live="polite" className="mt-7 inline-flex items-center gap-3 rounded-[18px] bg-white/[0.14] px-5 py-4 text-[15px] font-bold text-white backdrop-blur">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-success text-white">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="m3 7.2 2.4 2.4L11 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {notify.success}
      </p>
    )
  }

  return (
    <div className="mt-7 max-w-[520px]">
      <p className="text-[16px] font-bold leading-snug text-white">{notify.title}</p>
      <form onSubmit={submit} noValidate className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <label htmlFor="notify-email" className="sr-only">
          {notify.placeholder}
        </label>
        <input
          id="notify-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={notify.placeholder}
          autoComplete="email"
          inputMode="email"
          className="h-[52px] min-w-0 flex-1 rounded-full border border-white/[0.28] bg-white/[0.12] px-5 text-[15px] font-medium text-white placeholder:text-white/[0.55] outline-none backdrop-blur transition focus:border-white/60 focus:bg-white/[0.18]"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="h-[52px] shrink-0 cursor-pointer rounded-full bg-white px-7 text-[14px] font-extrabold text-indigo shadow-[0_10px_24px_-10px_rgba(15,23,43,0.5)] transition hover:bg-warm disabled:cursor-default disabled:opacity-70"
        >
          {status === 'sending' ? notify.sending : notify.button}
        </button>
      </form>
      <p aria-live="polite" className="mt-3 text-[13px] leading-relaxed">
        {status === 'error' ? (
          <span className="font-bold text-white">{error}</span>
        ) : (
          <span className="text-white/[0.62]">
            {notify.privacyNote}{' '}
            <a href="/privacy" className="underline decoration-white/40 underline-offset-2 hover:text-white">
              {notify.privacyLink}
            </a>
          </span>
        )}
      </p>
    </div>
  )
}
