import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { CATEGORIES, type FilterKey } from '@/lib/data'
import { Icon } from '@/lib/icons'
import { scrollToId } from '@/lib/useSmoothScroll'
import { useReveal } from '@/lib/useReveal'

export default function Categories({ onFilter }: { onFilter: (f: FilterKey) => void }) {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} className="mx-auto w-full max-w-6xl px-5 py-20 sm:py-28">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div data-reveal>
          <p className="text-brand mb-3 text-xs font-bold tracking-[.18em] uppercase">Categories</p>
          <h2 className="font-display max-w-xl text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.02]">
            Explore top course <em className="text-brand">categories</em>
          </h2>
        </div>
        <p data-reveal className="text-muted-foreground max-w-sm text-[15px] leading-relaxed">
          Four clear paths, from government-recognised NIELIT programmes to 100% job-oriented training. Pick yours.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2">
        {CATEGORIES.map((c, i) => (
          <a
            key={c.key} data-reveal href="#courses"
            onClick={(e) => { e.preventDefault(); onFilter(c.key); scrollToId('courses') }}
            className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-transform duration-500 hover:-translate-y-1 sm:min-h-[300px] sm:p-8 ${c.tone}`}
          >
            <div className="flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-2xl bg-white/60 backdrop-blur"><Icon name={c.icon} className="size-6" strokeWidth={1.7} /></span>
              <span className="font-display text-7xl leading-none opacity-15 sm:text-8xl">0{i + 1}</span>
            </div>
            <div>
              <h3 className="font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-none">{c.title}</h3>
              <p className="mt-3 max-w-sm text-[15px] opacity-80">{c.blurb}</p>
              <div className="mt-5 flex items-end justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {c.tags.map((t) => <Badge key={t} className="border-transparent bg-white/55 font-semibold text-inherit">{t}</Badge>)}
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-current transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5 text-white mix-blend-difference" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
