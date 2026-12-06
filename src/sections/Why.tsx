import { useRef } from 'react'
import { BadgeCheck, Briefcase, UserCheck, Zap } from 'lucide-react'
import { HERO_IMG, img } from '@/lib/data'
import { useReveal } from '@/lib/useReveal'

const POINTS = [
  { icon: UserCheck, t: 'Certified instructors', d: 'Expert trainers who are certified and experienced, teaching in both online and offline settings.' },
  { icon: Briefcase, t: 'Job-oriented training', d: 'Courses built around in-demand skills that employers look for, with industry-relevant certifications.' },
  { icon: BadgeCheck, t: 'Government-recognised certificates', d: 'Certificates acknowledged nationwide that add real value to your resume and that employers trust.' },
  { icon: Zap, t: 'Fast and efficient learning', d: 'Quick access to essential skills, from foundational to advanced topics, tailored to your needs.' },
]

export default function Why() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="why" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 pb-20 sm:pb-28">
      <div className="grid items-stretch gap-6 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
        <div data-reveal className="relative min-h-[340px] overflow-hidden rounded-[32px] lg:min-h-[620px]">
          <img src={img(HERO_IMG, 1100)} alt="Students learning in a computer lab" loading="lazy" className="absolute inset-0 size-full object-cover object-[78%_40%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04251a]/70 to-transparent to-60%" />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/15 p-4 text-white backdrop-blur-xl sm:inset-x-6 sm:bottom-6">
            <span className="bg-accent text-accent-foreground grid size-11 shrink-0 place-items-center rounded-xl"><Briefcase className="size-5" /></span>
            <p className="text-sm leading-snug font-semibold">Practical, hands-on lab sessions<span className="block font-normal text-white/75">Learn by doing, not just by watching.</span></p>
          </div>
        </div>

        <div className="flex flex-col justify-center py-2">
          <p data-reveal className="text-brand mb-3 text-xs font-bold tracking-[.18em] uppercase">Why choose us?</p>
          <h2 data-reveal className="font-display text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.02]">
            A unique approach to <em className="text-brand">education.</em>
          </h2>
          <div className="mt-8 divide-y">
            {POINTS.map((p) => (
              <div key={p.t} data-reveal className="flex gap-4 py-5 first:pt-0">
                <span className="bg-secondary text-primary grid size-12 shrink-0 place-items-center rounded-2xl"><p.icon className="size-5" strokeWidth={1.8} /></span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{p.t}</h3>
                  <p className="text-muted-foreground mt-1 text-[15px] leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
