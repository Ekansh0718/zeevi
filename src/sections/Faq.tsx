import { useRef } from 'react'
import { Mail, Phone } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { EMAIL, FAQ, PHONE, PHONE_HREF } from '@/lib/data'
import { useReveal } from '@/lib/useReveal'

export default function Faq() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="faq" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 pb-20 sm:pb-28">
      <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div>
          <p data-reveal className="text-brand mb-3 text-xs font-bold tracking-[.18em] uppercase">Good to know</p>
          <h2 data-reveal className="font-display text-[clamp(2.3rem,5vw,4.2rem)] leading-[1.02]">Questions, <em className="text-brand">answered.</em></h2>
          <p data-reveal className="text-muted-foreground mt-4 max-w-sm text-[15px] leading-relaxed">Can’t find what you need? Talk to a counsellor and we’ll help you pick the right course.</p>
          <div data-reveal className="mt-6 flex flex-wrap gap-2">
            <Button asChild><a href={PHONE_HREF}><Phone /> {PHONE}</a></Button>
            <Button asChild variant="outline"><a href={`mailto:${EMAIL}`}><Mail /> Email us</a></Button>
          </div>
        </div>
        <div data-reveal className="bg-card rounded-[28px] border px-5 sm:px-8">
          <Accordion type="single" collapsible defaultValue="item-0">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
