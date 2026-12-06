import { EMAIL, LOGO, PHONE, PHONE_HREF, SITE } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="bg-card px-5 pt-14 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b pb-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5 text-[13px] leading-none font-bold tracking-wide">
              <img src={LOGO} alt="" className="size-10 rounded-full" /> <span>ZEEVI INSTITUTE<br /><small className="text-muted-foreground text-[9.5px] tracking-[.16em]">OF TECHNOLOGY</small></span>
            </div>
            <p className="text-muted-foreground mt-4 max-w-xs text-sm leading-relaxed">Zeevi Institute provides quality digital education with a focus on student success.</p>
          </div>
          <FooterCol title="Menu" links={[['My Account', `${SITE}/my-account/`], ['Courses', `${SITE}/courses/`], ['Latest News', `${SITE}/blog/`], ['Contact', `${SITE}/contact/`]]} />
          <FooterCol title="More" links={[['Verify a certificate', 'https://verify.zeevi.in/certificate-verification/'], ['Privacy Policy', `${SITE}/privacy-policy/`], ['Terms & Conditions', `${SITE}/terms-and-conditions/`]]} />
          <div>
            <h5 className="text-muted-foreground mb-4 text-xs font-bold tracking-[.18em] uppercase">Contact</h5>
            <p className="text-foreground/75 mb-2 text-sm">Bankeyganj Rd, Vikas Chauraha,<br />Gola Kheri, UP 262802</p>
            <a className="hover:text-brand mb-2 block text-sm" href={PHONE_HREF}>{PHONE}</a>
            <a className="hover:text-brand block text-sm" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <div className="text-muted-foreground flex flex-col justify-between gap-2 pt-6 text-[13px] sm:flex-row">
          <span>© 2026 ZEEVI INSTITUTE OF TECHNOLOGY</span><span>Gola Gokarannath · Lakhimpur Kheri</span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h5 className="text-muted-foreground mb-4 text-xs font-bold tracking-[.18em] uppercase">{title}</h5>
      {links.map(([l, h]) => <a key={l} href={h} className="text-foreground/75 hover:text-brand mb-2 block text-sm">{l}</a>)}
    </div>
  )
}
