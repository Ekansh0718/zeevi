import { lazy, Suspense, useRef } from 'react'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
const Aurora = lazy(() => import('@/components/Aurora'))
import { Button } from '@/components/ui/button'
import { PHONE, PHONE_ALT, PHONE_ALT_HREF, PHONE_HREF, SITE } from '@/lib/data'
import { useReveal } from '@/lib/useReveal'

export default function Cta() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="enroll" className="bg-card px-3 pt-4 pb-3 sm:px-5">
      <div className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[32px] px-6 py-20 text-center text-white sm:rounded-[44px] sm:py-28">
        <div className="absolute inset-0 -z-10"><Suspense fallback={<div className="size-full bg-primary" />}><Aurora /></Suspense></div>
        <p data-reveal className="text-accent text-xs font-bold tracking-[.18em] uppercase">Admissions open</p>
        <h2 data-reveal className="font-display mx-auto mt-4 max-w-3xl text-[clamp(2.6rem,7.4vw,6rem)] leading-[.98]">
          Your career starts with <em className="text-accent">one call.</em>
        </h2>
        <p data-reveal className="mx-auto mt-5 max-w-md text-[15px] leading-relaxed text-white/80 sm:text-base">
          Talk to our counsellors, visit the campus or start online today.
        </p>
        <div data-reveal className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild size="lg" variant="accent" className="w-full sm:w-auto"><a href={PHONE_HREF}><Phone /> Call {PHONE}</a></Button>
          <Button asChild size="lg" variant="glass" className="w-full sm:w-auto"><a href={`${SITE}/courses/`}>Browse all courses <ArrowRight /></a></Button>
        </div>
        <p data-reveal className="mt-6 text-sm text-white/65">Or call <a className="underline underline-offset-4" href={PHONE_ALT_HREF}>{PHONE_ALT}</a></p>
        <p data-reveal className="mx-auto mt-8 flex max-w-sm items-start justify-center gap-2 text-[13px] text-white/60"><MapPin className="mt-0.5 size-4 shrink-0" /> Bankeyganj Rd, Vikas Chauraha, Gola Kheri, UP 262802</p>
      </div>
    </section>
  )
}
