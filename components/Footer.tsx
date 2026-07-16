import Link from 'next/link'
import { footer } from '@/content/copy'

export default function Footer() {
  return (
    <footer className="border-t border-ink/5">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-4 px-7 pb-[52px] pt-11">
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
        </div>
        <p className="text-[12.5px] text-ink-2">{footer.copyright(new Date().getFullYear())}</p>
      </div>
    </footer>
  )
}
