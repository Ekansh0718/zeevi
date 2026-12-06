import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, BadgeCheck, MonitorSmartphone, Search } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
const HeroMotes = lazy(() => import('@/components/HeroMotes'))
import { HERO_IMG, PHONE, PHONE_HREF, img, type FilterKey } from '@/lib/data'
import { scrollToId } from '@/lib/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

const STRIP = ['CCC', 'Tally', 'DCA', 'Digital Marketing', 'Graphic Designing', 'Video Editing', 'Advanced Excel', 'C / C++', 'Data Analytics', 'ADCA']

export default function Hero({ onFilter }: { onFilter: (f: FilterKey) => void }) {
  const root = useRef<HTMLElement>(null)
  const sel = useRef<HTMLSelectElement>(null)

  useLayoutEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      if (reduce) return
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('.hero-photo', { scale: 1.18, duration: 2.2, ease: 'power3.out' }, 0)
        .from('.hero-badge', { y: 18, opacity: 0, duration: 0.9 }, 0.15)
        .from('.hero-line > span', { yPercent: 115, duration: 1.2, stagger: 0.12 }, 0.25)
        .from('.hero-fade', { y: 24, opacity: 0, duration: 1, stagger: 0.1 }, 0.7)
        .from('.hero-glass', { y: 40, opacity: 0, duration: 1.1, stagger: 0.15 }, 1)

      gsap.to('.hero-photo-wrap', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero-copy', { yPercent: -12, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: root.current, start: '30% top', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onFilter((sel.current?.value as FilterKey) || 'all')
    scrollToId('courses')
  }

  return (
    <section ref={root} id="top" className="relative isolate flex min-h-[max(100svh,720px)] flex-col overflow-hidden bg-background">
      {/* photo */}
      <div className="hero-photo-wrap absolute inset-x-0 top-[47%] bottom-0 -z-10 sm:top-[40%] md:top-[34%]">
        <img
          src={img(HERO_IMG, 1800)} srcSet={`${img(HERO_IMG, 900)} 900w, ${img(HERO_IMG, 1500)} 1500w, ${img(HERO_IMG, 2200)} 2200w`}
          sizes="100vw" alt="A trainer guiding students at a computer lab" fetchPriority="high"
          className="hero-photo size-full object-cover object-[72%_40%] md:object-[50%_42%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 via-[14%] to-transparent to-[46%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04251a]/85 via-[#04251a]/25 via-[28%] to-transparent to-[52%]" />
      </div>
      <Suspense fallback={null}><HeroMotes /></Suspense>

      {/* copy */}
      <div className="hero-copy relative mx-auto flex w-full max-w-5xl flex-col items-center px-5 pt-28 text-center sm:pt-32 md:pt-36">
        <Badge variant="outline" className="hero-badge bg-card/70 gap-2 py-1.5 pr-3.5 pl-2 text-[12px] font-medium backdrop-blur">
          <span className="bg-brand rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">ADMISSIONS OPEN</span>
          Online &amp; offline batches
        </Badge>

        <h1 className="font-display mt-6 text-[clamp(2.7rem,8.2vw,6.6rem)] leading-[0.96]">
          <span className="hero-line line-mask"><span>Learn skills that</span></span>
          <span className="hero-line line-mask"><span className="text-brand italic">get you hired.</span></span>
        </h1>

        <p className="hero-fade text-foreground/70 mt-5 max-w-xl text-[15px] leading-relaxed sm:text-lg">
          Government-recognised certificates, job-oriented training and certified trainers, right here in Gola Gokarannath.
        </p>

        <form onSubmit={submit} className="hero-fade bg-card/95 mt-7 flex w-full max-w-xl items-center gap-1.5 rounded-full border p-1.5 shadow-[0_24px_50px_-22px_rgba(10,56,39,.45)]">
          <Search className="text-muted-foreground ml-3.5 size-[18px] shrink-0" aria-hidden />
          <label htmlFor="cat" className="sr-only">Course category</label>
          <select id="cat" ref={sel} defaultValue="all"
            className="min-w-0 flex-1 cursor-pointer appearance-none bg-transparent px-2 py-3 text-sm font-medium outline-none sm:text-[15px]">
            <option value="all">Choose a category</option>
            <option value="nielit">NIELIT Courses</option>
            <option value="certificate">Certificate Courses</option>
            <option value="diploma">Diploma Courses</option>
            <option value="job">Job-oriented Courses</option>
          </select>
          <Button type="submit" size="lg" className="h-11 px-5 sm:px-6">Explore <ArrowRight /></Button>
        </form>

        <p className="hero-fade text-muted-foreground mt-3.5 hidden text-[13px] sm:block">
          Questions? <a href={PHONE_HREF} className="text-primary decoration-accent font-semibold underline decoration-2 underline-offset-4">Call {PHONE}</a>
        </p>
      </div>

      {/* glass chips on the photo */}
      <div className="relative mt-auto hidden w-full justify-between px-8 pb-36 lg:flex xl:px-14">
        <div className="hero-glass flex max-w-[260px] items-center gap-3 rounded-2xl border border-white/30 bg-white/15 p-3.5 text-white backdrop-blur-xl">
          <span className="bg-accent text-accent-foreground grid size-10 place-items-center rounded-xl"><BadgeCheck className="size-5" /></span>
          <span className="text-sm leading-tight font-semibold">Verifiable certificates<small className="block font-normal text-white/70">Checked online by employers</small></span>
        </div>
        <div className="hero-glass flex max-w-[260px] items-center gap-3 rounded-2xl border border-white/30 bg-white/15 p-3.5 text-white backdrop-blur-xl">
          <span className="bg-accent text-accent-foreground grid size-10 place-items-center rounded-xl"><MonitorSmartphone className="size-5" /></span>
          <span className="text-sm leading-tight font-semibold">Learn your way<small className="block font-normal text-white/70">Online or in the classroom</small></span>
        </div>
      </div>

      {/* strip */}
      <div className="absolute inset-x-0 bottom-0 z-10 pb-5 text-white sm:pb-7" aria-hidden>
        <p className="mb-2 text-center text-[11px] font-semibold tracking-[.2em] text-white/70 uppercase">What you can learn</p>
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="animate-marquee flex w-max">
            {[...STRIP, ...STRIP].map((s, i) => (
              <span key={i} className="font-display flex items-center gap-8 px-4 text-[clamp(1.4rem,3vw,2.2rem)] whitespace-nowrap">
                {s}<span className="text-accent text-sm">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
