import { SiteHeader } from '@/components/ke/site-header'
import { Hero } from '@/components/ke/hero'
import { About } from '@/components/ke/about'
import { WhatWeDo } from '@/components/ke/what-we-do'
import { Selects } from '@/components/ke/selects'
import { Music } from '@/components/ke/music'
import { Artists } from '@/components/ke/artists'
import { Events } from '@/components/ke/events'
import { Projects } from '@/components/ke/projects'
import { Gallery } from '@/components/ke/gallery'
import { TheWave } from '@/components/ke/the-wave'
import { Contact } from '@/components/ke/contact'
import { SiteFooter } from '@/components/ke/site-footer'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <WhatWeDo />
        <Selects />
        <Music />
        <Artists />
        <Events />
        <Projects />
        <Gallery />
        <TheWave />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
