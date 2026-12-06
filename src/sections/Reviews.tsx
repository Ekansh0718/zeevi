import { useRef } from 'react'
import { Quote, Star } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { REVIEWS } from '@/lib/data'
import { useReveal } from '@/lib/useReveal'

export default function Reviews() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="stories" className="bg-card scroll-mt-6 rounded-t-[36px] py-20 sm:rounded-t-[48px] sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5">
        <p data-reveal className="text-brand mb-3 text-xs font-bold tracking-[.18em] uppercase">Student stories</p>
        <h2 data-reveal className="font-display text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[1.02]">Hear from our <em className="text-brand">students</em></h2>
        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Card key={r.name} data-reveal className={`gap-5 py-7 ${i === 1 ? 'bg-[#dcf0e2] md:mt-8' : 'bg-background'}`}>
              <CardContent className="flex flex-1 flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="text-accent flex">{Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}</div>
                  <Quote className="text-brand/40 size-7" />
                </div>
                <blockquote className="text-[16px] leading-relaxed">{r.text}</blockquote>
              </CardContent>
              <CardFooter className="gap-3">
                <span className="grid size-11 place-items-center rounded-full text-sm font-bold text-white" style={{ background: r.color }}>{r.initials}</span>
                <span className="leading-tight font-semibold">{r.name}<small className="text-muted-foreground block text-[12.5px] font-normal">Based on Google Reviews</small></span>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
