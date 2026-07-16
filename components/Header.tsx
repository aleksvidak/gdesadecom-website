import Link from 'next/link'
import Image from 'next/image'
import { nav } from '@/content/copy'

export default function Header() {
  return (
    <nav className="sticky top-0 z-30 border-b border-ink/5 bg-warm/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-7">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <Image
            src="/igraliste-icon.png"
            alt=""
            aria-hidden="true"
            width={34}
            height={34}
            className="rounded-[11px] shadow-[0_4px_12px_rgba(79,57,246,0.25)]"
          />
          <span className="text-base font-extrabold tracking-[-0.3px]">{nav.brand}</span>
        </Link>
        <Link href="/privacy" className="px-1 py-3 text-sm font-semibold text-label hover:text-ink">
          {nav.privacy}
        </Link>
      </div>
    </nav>
  )
}
