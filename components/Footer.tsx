import Link from 'next/link'
import Image from 'next/image'
import { footer } from '@/content/copy'

export default function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-white/[0.45]">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-6 px-6 pb-[48px] pt-10">
        <div className="flex items-center gap-3">
          <Image src="/igraliste-icon.png" alt="" aria-hidden="true" width={32} height={32} className="rounded-[10px]" />
          <span className="text-sm font-extrabold tracking-[-0.2px] text-ink">Gde sa decom?</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Link href="/privacy" className="inline-block py-2 text-[13.5px] font-semibold text-label hover:text-ink">
            {footer.privacy}
          </Link>
          <a
            href={`mailto:${footer.contactEmail}`}
            className="inline-block py-2 text-[13.5px] font-semibold text-label hover:text-ink"
          >
            {footer.contact}
          </a>
          <p className="text-[12.5px] text-ink-2">{footer.copyright(new Date().getFullYear())}</p>
        </div>
      </div>
    </footer>
  )
}
