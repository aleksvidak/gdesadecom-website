import { Redis } from '@upstash/redis'
import { NextResponse } from 'next/server'

/** Ključ u Redis-u: sorted set email → timestamp prijave (dedupe je besplatan). */
const WAITLIST_KEY = 'waitlist:emails'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function redisFromEnv(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
  if (!url || !token) return null
  return new Redis({ url, token })
}

/** Obaveštenje vlasniku o novoj prijavi — no-op dok RESEND_API_KEY i WAITLIST_NOTIFY_TO nisu podešeni. */
async function notifyNewSignup(email: string) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.WAITLIST_NOTIFY_TO
  if (!apiKey || !to) return
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.WAITLIST_NOTIFY_FROM ?? 'Igralište <onboarding@resend.dev>',
        to: [to],
        subject: `Nova prijava na listu čekanja: ${email}`,
        text: `Nova prijava na listu čekanja za Igralište:\n\n${email}\n${new Date().toISOString()}`,
      }),
    })
    if (!res.ok) console.error('subscribe: notify email failed', res.status, await res.text())
  } catch (err) {
    console.error('subscribe: notify email failed', err)
  }
}

export async function POST(request: Request) {
  let body: { email?: unknown; website?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  // Honeypot: pravi korisnici ne vide ovo polje, botovi ga popune.
  if (typeof body.website === 'string' && body.website.length > 0) {
    return NextResponse.json({ ok: true })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const redis = redisFromEnv()
  if (!redis) {
    console.error('subscribe: Upstash Redis env vars are not configured')
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 })
  }

  let added: number | null
  try {
    // NX: prva prijava određuje timestamp, ponovna prijava ne menja ništa (i vraća 0).
    added = await redis.zadd(WAITLIST_KEY, { nx: true }, { score: Date.now(), member: email })
  } catch (err) {
    console.error('subscribe: redis write failed', err)
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 })
  }

  // Obaveštenje samo za nove prijave; neuspeh slanja ne sme da obori prijavu.
  if (added) await notifyNewSignup(email)

  return NextResponse.json({ ok: true })
}
