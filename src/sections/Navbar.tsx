import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { LOGO, PHONE, PHONE_HREF } from '@/lib/data'
import { scrollToId } from '@/lib/useSmoothScroll'
import { cn } from '@/lib/utils'

const LINKS = [
  { id: 'courses', label: 'Courses' },
  { id: 'why', label: 'Why Zeevi' },
  { id: 'stories', label: 'Student stories' },
  { id: 'faq', label: 'FAQ' },
]

export default function Navbar() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    let last = scrollY
    const on = () => {
      const y = scrollY
      setSolid(y > 24)
      setHidden(y > last && y > 400)
      last = y
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-3 z-[100] flex justify-center px-3 transition-transform duration-500 ease-out sm:top-4',
        hidden && '-translate-y-[140%]',
      )}
    >
      <nav
        className={cn(
          'flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border py-2 pr-2 pl-3 backdrop-blur-xl transition-all duration-500 sm:pl-4',
          solid ? 'border-border bg-card/85 shadow-[0_12px_40px_-16px_rgba(10,56,39,.35)]' : 'border-white/60 bg-white/55',
        )}
        aria-label="Primary"
      >
        <a href="#top" onClick={(e) => { e.preventDefault(); scrollToId('top') }} className="flex items-center gap-2.5">
          <img src={LOGO} alt="" width={36} height={36} className="size-9 rounded-full" />
          <span className="text-[13px] leading-[1.05] font-bold tracking-wide">
            ZEEVI INSTITUTE
            <small className="text-muted-foreground block text-[9.5px] font-semibold tracking-[.16em]">OF TECHNOLOGY</small>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }}
                className="text-foreground/75 hover:bg-secondary hover:text-foreground rounded-full px-4 py-2 text-sm font-medium transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#enroll" onClick={(e) => { e.preventDefault(); scrollToId('enroll') }}>Enrol now <ArrowUpRight /></a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu"><Menu className="size-5" /></Button>
            </SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-display mt-1 text-3xl">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <div className="mt-6 flex flex-col">
                {LINKS.map((l) => (
                  <SheetClose asChild key={l.id}>
                    <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); setTimeout(() => scrollToId(l.id), 250) }}
                      className="border-b py-4 text-lg font-medium">{l.label}</a>
                  </SheetClose>
                ))}
                <a href="https://verify.zeevi.in/certificate-verification/" className="border-b py-4 text-lg font-medium">Verify a certificate</a>
              </div>
              <div className="mt-auto flex flex-col gap-2 pb-2">
                <Button asChild size="lg"><a href={PHONE_HREF}><Phone /> Call {PHONE}</a></Button>
                <SheetClose asChild>
                  <Button asChild size="lg" variant="outline">
                    <a href="#courses" onClick={(e) => { e.preventDefault(); setTimeout(() => scrollToId('courses'), 250) }}>Browse courses</a>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
