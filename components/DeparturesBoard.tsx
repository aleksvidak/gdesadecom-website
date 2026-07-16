import { board, categories } from '@/content/copy'

export default function DeparturesBoard() {
  return (
    <div className="mt-24 overflow-hidden rounded-[26px] bg-ink p-6 pb-[18px] text-slate-50 shadow-[0_30px_60px_-30px_rgba(15,23,43,0.5)] max-md:mt-[72px] md:px-[34px] md:pt-[34px]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-50/15 pb-4">
        <span className="text-[13px] font-extrabold uppercase tracking-[0.22em]">{board.title}</span>
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-3">
          <span className="anim-pulse-dot h-2 w-2 rounded-full bg-[#FFB900]" />
          {board.live}
        </span>
      </div>

      {board.rows.map((r, i) => (
        <div
          key={r.time + r.name}
          className={`grid grid-cols-[58px_1fr] items-baseline gap-x-[18px] gap-y-2.5 px-0.5 py-[15px] md:grid-cols-[74px_1fr_auto] ${
            i < board.rows.length - 1 ? 'border-b border-dashed border-slate-50/10' : ''
          }`}
        >
          <span className="text-[15px] font-extrabold tabular-nums tracking-[0.02em] md:text-[17px]">{r.time}</span>
          <span className="flex flex-wrap items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em] md:text-[16.5px]">
            {r.name}
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ background: categories[r.catKey].dot }} />
              {r.catLabel}
            </span>
          </span>
          <span className="col-start-2 text-[13px] tabular-nums text-ink-3 md:col-start-auto md:whitespace-nowrap">
            {r.meta}
          </span>
        </div>
      ))}

      <p className="mt-3.5 text-xs text-ink-3">{board.footnote}</p>
    </div>
  )
}
