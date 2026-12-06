import { useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { COURSES, SITE, inr, type FilterKey } from '@/lib/data'
import { Icon } from '@/lib/icons'
import { useReveal } from '@/lib/useReveal'

const TABS: { v: FilterKey; l: string }[] = [
  { v: 'all', l: 'All' }, { v: 'nielit', l: 'NIELIT' }, { v: 'certificate', l: 'Certificate' }, { v: 'diploma', l: 'Diploma' }, { v: 'job', l: 'Job-oriented' },
]

export default function Courses({ filter, onFilter }: { filter: FilterKey; onFilter: (f: FilterKey) => void }) {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  const list = COURSES.filter((c) => filter === 'all' || c.f === filter)

  return (
    <section ref={root} id="courses" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 pb-20 sm:pb-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div data-reveal>
          <p className="text-brand mb-3 text-xs font-bold tracking-[.18em] uppercase">Top popular courses</p>
          <h2 className="font-display text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.02]">Pick a course.<br /><em className="text-brand">Start this week.</em></h2>
        </div>
        <Button data-reveal asChild variant="outline" size="lg" className="self-start md:self-auto">
          <a href={`${SITE}/courses/`}>All 14 courses <ArrowRight /></a>
        </Button>
      </div>

      <Tabs value={filter} onValueChange={(v) => onFilter(v as FilterKey)} className="mt-9">
        <div data-reveal className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <TabsList>{TABS.map((t) => <TabsTrigger key={t.v} value={t.v}>{t.l}</TabsTrigger>)}</TabsList>
        </div>
      </Tabs>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" key={filter}>
        {list.map((c) => (
          <Card key={c.title} className="animate-in fade-in-0 slide-in-from-bottom-3 group gap-0 p-2.5 duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all">
            <div className={`relative grid h-40 place-items-center overflow-hidden rounded-[20px] bg-gradient-to-br ${c.grad}`}>
              <span className="absolute -top-12 -right-10 size-36 rounded-full bg-white/15" />
              <span className="absolute -bottom-10 -left-8 size-24 rounded-full bg-white/10" />
              <Badge variant="accent" className="absolute top-3 left-3">Save {Math.round((1 - c.now / c.was) * 100)}%</Badge>
              <Icon name={c.icon} className="relative size-14 text-white drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" strokeWidth={1.3} />
            </div>
            <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2">
              <span className="text-brand text-[11px] font-bold tracking-[.12em] uppercase">{c.cat}</span>
              <h3 className="mt-1.5 mb-5 text-[17px] leading-snug font-semibold tracking-tight">{c.title}</h3>
              <div className="mt-auto flex items-center justify-between">
                <div className="leading-tight">
                  <div className="text-xl font-bold">{inr(c.now)}</div>
                  <s className="text-muted-foreground text-[13px]">{inr(c.was)}</s>
                </div>
                <a href={`${SITE}/courses/`} aria-label={`View ${c.title}`}
                  className="bg-secondary text-primary group-hover:bg-primary grid size-11 place-items-center rounded-full transition-colors duration-300 group-hover:text-white">
                  <ArrowUpRight className="size-5" />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
