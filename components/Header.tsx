import Link from 'next/link'
import Image from 'next/image'
import { nav } from '@/content/copy'

export default function Header() {
  return (
    <nav className="sticky top-0 z-30 border-b border-ink/5 bg-warm/[0.88] backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between px-5 sm:px-7">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <Image
            src="/igraliste-icon.png"
            alt=""
            aria-hidden="true"
            width={38}
            height={38}
            className="rounded-[12px] shadow-[0_6px_16px_-6px_rgba(79,57,246,0.65)]"
          />
          <span className="text-[17px] font-extrabold tracking-[-0.4px]">{nav.brand}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <div className="mr-2 hidden items-center gap-1 lg:flex">
            <a href="#kako-radi" className="rounded-full px-4 py-2.5 text-sm font-bold text-label transition hover:bg-white/80 hover:text-ink">
              {nav.howItWorks}
            </a>
            <a href="#aktivnosti" className="rounded-full px-4 py-2.5 text-sm font-bold text-label transition hover:bg-white/80 hover:text-ink">
              {nav.activities}
            </a>
          </div>
          <Link href="/privacy" className="hidden rounded-full px-3 py-2.5 text-sm font-bold text-label transition hover:text-ink sm:inline-flex">
            {nav.privacy}
          </Link>
          <a href="#aplikacija" className="inline-flex rounded-full bg-ink px-4 py-2.5 text-[13px] font-extrabold text-white transition hover:bg-indigo sm:px-5">
            {nav.app}
          </a>
        </div>
      </div>
    </nav>
  )
}
