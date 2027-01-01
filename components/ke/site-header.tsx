'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Instagram } from './icons'
import { Logo } from './primitives'
import { INSTAGRAM_URL } from '@/lib/content'
import { cn } from '@/lib/utils'

export const NAV = [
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

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled || open ? 'bg-background/95 backdrop-blur' : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="KE Waves home">
          <Logo size={72} priority />
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-6 text-sm font-medium">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-1 transition-colors hover:text-accent after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden size-10 items-center justify-center rounded-full border border-border transition-colors hover:border-wave-pink hover:text-wave-pink sm:flex"
          >
            <Instagram className="size-4" />
            <span className="sr-only">KE Waves on Instagram</span>
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:-rotate-2 sm:inline-block"
          >
            Connect
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="flex size-11 items-center justify-center rounded-full bg-paper text-ink xl:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-background px-4 pb-10 xl:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {[...NAV, { href: '#contact', label: 'Contact' }].map((item, i) => (
              <li key={item.href} className="border-b border-border">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block py-3 font-display text-4xl uppercase transition-colors',
                    ['hover:text-primary', 'hover:text-secondary', 'hover:text-accent', 'hover:text-wave-pink'][i % 4],
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-8 text-sm text-muted-foreground">
          RAW. REAL. KENYAN. —{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-paper underline">
            @ke_waves
          </a>
        </p>
      </div>
    </header>
  )
}
