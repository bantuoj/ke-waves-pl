import { Instagram } from './icons'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/content'
import { Logo } from './primitives'
const NAV = [
  { href: '#about', label: 'About' },
  { href: '#what-we-do', label: 'What We Do' },
  { href: '#selects', label: 'Selects' },
  { href: '#music', label: 'Music' },
  { href: '#artists', label: 'Artists' },
  { href: '#events', label: 'Events' },
  { href: '#projects', label: 'Projects' },
  { href: '#gallery', label: 'Community' },
  { href: '#the-wave', label: 'The Wave' },
]

export function SiteFooter() {
  return (
    <footer className="bg-background pt-16">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:grid-cols-12 md:px-8">
        <div className="flex flex-col gap-4 md:col-span-5">
          <Logo size={140} />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Kenyan music discovery, culture and community. Discover. Amplify. Celebrate. Connect.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {[...NAV, { href: '#contact', label: 'Contact' }].map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-accent">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 md:col-span-3">
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Follow</p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-bold hover:text-wave-pink">
            <Instagram className="size-4" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>

      <p
        aria-hidden
        className="mt-16 overflow-hidden text-center font-display text-[22vw] uppercase leading-[0.8] whitespace-nowrap"
      >
        <span>KE </span>
        <span className="text-primary">Wa</span>
        <span className="text-secondary">ves</span>
      </p>
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 border-t border-border px-4 py-6 text-xs text-muted-foreground md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} KE Waves. Raw · Real · Kenyan.</p>
        <p>Made in Nairobi, for the world.</p>
      </div>
    </footer>
  )
}
