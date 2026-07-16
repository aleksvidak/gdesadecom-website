import { categories } from '@/content/copy'

export default function CategoryMarquee() {
  const items = Object.values(categories)
  return (
    <div aria-hidden="true" className="mt-24 overflow-hidden border-y border-ink/5 bg-white py-[18px] max-md:mt-[72px]">
      <div className="anim-marquee flex w-max gap-2.5">
        {[...items, ...items].map((c, i) => (
          <span
            key={c.label + i}
            className="whitespace-nowrap rounded-full px-[18px] py-2.5 text-sm font-bold"
            style={{ background: c.bg, color: c.fg }}
          >
            {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}
