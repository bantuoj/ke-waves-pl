'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Music2 } from 'lucide-react'
import { Instagram } from './icons'
import { artists, instagramSearch, spotifySearch, type Artist } from '@/lib/content'
import { Eyebrow, PlaceholderTag } from './primitives'
import { Modal } from './modal'
import { cn } from '@/lib/utils'

const TONE: Record<Artist['tone'], string> = {
  blue: 'bg-wave-blue text-paper',
  pink: 'bg-wave-pink text-ink',
  yellow: 'bg-accent text-accent-foreground',
  green: 'bg-secondary text-secondary-foreground',
  orange: 'bg-wave-orange text-ink',
  purple: 'bg-wave-purple text-paper',
}

export function Artists() {
  const genres = useMemo(() => ['All', ...Array.from(new Set(artists.flatMap((a) => a.genres)))], [])
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState<Artist | null>(null)

  const visible = filter === 'All' ? artists : artists.filter((a) => a.genres.includes(filter))

  return (
    <section id="artists" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-wave-pink">Artist directory</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              On our <span className="text-wave-pink">radar</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Kenyan artists we&apos;re listening to right now. Tap a card for their profile and links.
          </p>
        </div>

        <div role="group" aria-label="Filter by genre" className="mb-8 flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setFilter(g)}
              aria-pressed={filter === g}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-wider transition-colors',
                filter === g
                  ? 'border-paper bg-paper text-ink'
                  : 'border-border hover:border-paper',
              )}
            >
              {g}
            </button>
          ))}
        </div>

        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
          {visible.map((a) => (
            <li key={a.slug} className="animate-in fade-in zoom-in-95 duration-500">
              <button
                type="button"
                onClick={() => setActive(a)}
                className="group relative block w-full overflow-hidden rounded-md text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={a.image}
                    alt={`Placeholder portrait for ${a.name}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <PlaceholderTag className="absolute top-3 left-3" />
                </div>
                <div className={cn('flex items-end justify-between gap-2 p-4 md:p-5', TONE[a.tone])}>
                  <div>
                    <p className="font-display text-2xl uppercase leading-none md:text-4xl">{a.name}</p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-widest opacity-80">{a.genres.join(' · ')}</p>
                  </div>
                  <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:rotate-45" />
                </div>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground">
          Are you an artist who should be here?{' '}
          <a href="#music" className="font-bold text-paper underline underline-offset-4 hover:text-wave-pink">
            Submit your music
          </a>
          .
        </p>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} label={active ? `${active.name} profile` : 'Artist profile'}>
        {active ? (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-[4/5] bg-muted md:aspect-auto md:min-h-[520px]">
              <Image
                src={active.image}
                alt={`Placeholder portrait for ${active.name}`}
                fill
                sizes="(min-width: 768px) 28rem, 100vw"
                className="object-cover"
              />
              <PlaceholderTag className="absolute top-3 left-3" />
            </div>
            <div className="flex flex-col gap-6 p-6 md:p-10">
              <div className={cn('self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest', TONE[active.tone])}>
                {active.scene}
              </div>
              <h3 className="font-display text-5xl uppercase leading-[0.9] md:text-6xl">{active.name}</h3>
              <ul className="flex flex-wrap gap-2">
                {active.genres.map((g) => (
                  <li key={g} className="rounded-full border border-border px-3 py-1 text-sm">
                    {g}
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-muted-foreground">{active.bio}</p>
              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  href={spotifySearch(active.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-bold uppercase tracking-wider text-secondary-foreground"
                >
                  <Music2 className="size-4" />
                  Listen
                </a>
                <a
                  href={instagramSearch(active.name)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-5 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-paper hover:text-ink"
                >
                  <Instagram className="size-4" />
                  Find on Instagram
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}
