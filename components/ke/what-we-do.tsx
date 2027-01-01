import { ArrowUpRight } from 'lucide-react'
import { Eyebrow } from './primitives'
import { Reveal } from './reveal'

const SERVICES = [
  {
    title: 'Discovery & Curation',
    copy: 'We dig through new releases, SoundCloud links and DMs so you don’t have to.',
    hover: 'hover:bg-primary hover:text-primary-foreground',
    href: '#music',
  },
  {
    title: 'Artist Amplification',
    copy: 'Features, spotlights and real promotion for artists who deserve bigger rooms.',
    hover: 'hover:bg-secondary hover:text-secondary-foreground',
    href: '#artists',
  },
  {
    title: 'Playlist Curation',
    copy: 'Living playlists that map the Kenyan sound, updated every week.',
    hover: 'hover:bg-wave-blue hover:text-paper',
    href: '#music',
  },
  {
    title: 'Live Experiences',
    copy: 'Selects, Sessions and pop-ups — intimate rooms where the music comes first.',
    hover: 'hover:bg-accent hover:text-accent-foreground',
    href: '#events',
  },
  {
    title: 'Creative Collaborations',
    copy: 'Partnering with brands, venues and creatives on projects with cultural weight.',
    hover: 'hover:bg-wave-pink hover:text-ink',
    href: '#projects',
  },
  {
    title: 'Community Building',
    copy: 'Bringing listeners, artists and makers together, online and IRL.',
    hover: 'hover:bg-wave-orange hover:text-ink',
    href: '#gallery',
  },
  {
    title: 'Music Storytelling',
    copy: 'Interviews, essays and discoveries on The Wave — the stories behind the sound.',
    hover: 'hover:bg-wave-purple hover:text-paper',
    href: '#the-wave',
  },
]

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-accent">What we do</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              Seven ways
              <br />
              we <span className="text-accent">move</span> the culture
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Everything we do has one job: get great Kenyan music to the people who need to hear it.
          </p>
        </div>

        <ul className="border-t border-border">
          {SERVICES.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 40}>
              <a
                href={s.href}
                className={`group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-border px-2 py-6 transition-colors duration-300 md:grid-cols-[1.2fr_1fr_auto] md:px-6 md:py-8 ${s.hover}`}
              >
                <span className="font-display text-3xl uppercase leading-none transition-transform duration-300 group-hover:translate-x-2 md:text-5xl">
                  {s.title}
                </span>
                <span className="col-span-2 row-start-2 leading-relaxed opacity-80 md:col-span-1 md:row-start-auto">
                  {s.copy}
                </span>
                <ArrowUpRight className="col-start-2 row-start-1 size-8 transition-transform duration-300 group-hover:rotate-45 md:col-start-auto" />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
