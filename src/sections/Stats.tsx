import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BookOpen, IndianRupee, LayoutGrid, MonitorSmartphone } from 'lucide-react'
import { useReveal } from '@/lib/useReveal'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { icon: BookOpen, n: 14, suffix: '+', label: 'Practical courses' },
  { icon: LayoutGrid, n: 4, suffix: '', label: 'Course categories' },
  { icon: MonitorSmartphone, n: 2, suffix: '', label: 'Online & offline modes' },
  { icon: IndianRupee, n: 2499, suffix: '', label: 'Courses starting at', prefix: '₹' },
]

export default function Stats() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count), o = { v: 0 }
        const set = () => (el.textContent = Math.round(o.v).toLocaleString('en-IN'))
        ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 1.8, ease: 'power3.out', onUpdate: set }) })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="mx-auto w-full max-w-6xl px-5 pt-16 pb-6 sm:pt-24">
      <div data-reveal className="grid grid-cols-2 overflow-hidden rounded-3xl border bg-card md:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className={`flex flex-col gap-3 p-5 sm:p-7 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} ${i === 1 ? 'md:border-r' : ''}`}>
            <s.icon className="text-brand size-5" strokeWidth={1.8} />
            <div className="font-display text-5xl leading-none sm:text-6xl">
              {s.prefix}<span data-count={s.n}>0</span><span className="text-brand">{s.suffix}</span>
            </div>
            <p className="text-muted-foreground text-[13px] font-medium sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
