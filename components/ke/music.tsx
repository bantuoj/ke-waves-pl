import { ArrowUpRight } from 'lucide-react'
import { playlists, type Playlist } from '@/lib/content'
import { EqBars, Eyebrow } from './primitives'
import { Reveal } from './reveal'
import { TrackSubmission } from './track-submission'

const COVER: Record<Playlist['tone'], string> = {
  red: 'bg-primary text-primary-foreground',
  green: 'bg-secondary text-secondary-foreground',
  blue: 'bg-wave-blue text-paper',
  pink: 'bg-wave-pink text-ink',
  yellow: 'bg-accent text-accent-foreground',
  orange: 'bg-wave-orange text-ink',
}

export function Music() {
  return (
    <section id="music" className="bg-wave-blue py-20 text-paper md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>Music & playlists</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              Press play
              <br />
              on <span className="text-accent">Kenya</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed opacity-90">
            Curated by ears, not algorithms. Follow our playlists and hear the next wave before everyone else does.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {playlists.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col gap-4 rounded-md bg-ink p-3 transition-transform duration-300 hover:-translate-y-2 hover:-rotate-1"
              >
                <div className={`relative flex aspect-square flex-col justify-between overflow-hidden rounded-sm p-5 ${COVER[p.tone]}`}>
                  <div className="flex items-start justify-between text-xs font-bold uppercase tracking-widest">
                    <span>KE Waves</span>
                    <span>{p.mood}</span>
                  </div>
                  <p className="font-display text-5xl uppercase leading-[0.85] text-balance">{p.title}</p>
                  <EqBars bars={7} className="h-8" />
                </div>
                <div className="flex items-start justify-between gap-3 px-2 pb-2">
                  <div>
                    <p className="font-bold">{p.subtitle}</p>
                    <p className="text-sm text-muted-foreground">{p.tracks} tracks · Spotify</p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:rotate-45" />
                  <span className="sr-only">(opens in a new tab)</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 rounded-md bg-paper p-6 text-ink md:p-12 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <Eyebrow className="text-primary">For artists</Eyebrow>
            <h3 className="font-display text-4xl uppercase leading-[0.9] md:text-6xl">Submit your music</h3>
            <p className="leading-relaxed">
              Making music in Kenya (or in the diaspora)? Send it through. Every submission is listened to by a real
              person on the KE Waves team — we consider tracks for playlists, features and Selects.
            </p>
            <ul className="flex flex-col gap-2 text-sm leading-relaxed">
              <li>— Released or unreleased tracks welcome</li>
              <li>— Private SoundCloud, Drive or streaming links are fine</li>
              <li>— One track per submission, please</li>
            </ul>
          </div>
          <div className="lg:col-span-7">
            <TrackSubmission />
          </div>
        </div>
      </div>
    </section>
  )
}
