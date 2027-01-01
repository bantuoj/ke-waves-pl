'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, MapPin, CalendarDays } from 'lucide-react'
import { events } from '@/lib/content'
import { Eyebrow } from './primitives'
import { cn } from '@/lib/utils'

const TABS = [
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'past', label: 'Past editions' },
] as const

const SERIES_TONE = {
  Selects: 'bg-primary text-primary-foreground',
  Sessions: 'bg-accent text-accent-foreground',
  Experiences: 'bg-wave-pink text-ink',
}

export function Events() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('upcoming')
  const list = events.filter((e) => e.status === tab)

  return (
    <section id="events" className="bg-secondary py-20 text-secondary-foreground md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>Events & experiences</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              See you
              <br />
              in the <span className="text-paper [-webkit-text-stroke:2px_var(--wave-ink)]">room</span>
            </h2>
          </div>
          <div role="tablist" aria-label="Event timeframe" className="flex gap-2 self-start rounded-full bg-ink p-1.5 md:self-auto">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={tab === t.id}
                aria-controls="events-panel"
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  'rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors',
                  tab === t.id ? 'bg-paper text-ink' : 'text-paper hover:text-accent',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <ul id="events-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="flex flex-col gap-4">
          {list.map((e) => (
            <li
              key={e.id}
              className="group grid animate-in fade-in slide-in-from-bottom-4 overflow-hidden rounded-md bg-ink text-paper duration-500 md:grid-cols-[320px_1fr_auto]"
            >
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-56">
                <Image
                  src={e.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 320px, 100vw"
                  className={cn('object-cover transition-transform duration-700 group-hover:scale-105', e.status === 'past' && 'grayscale group-hover:grayscale-0')}
                />
              </div>
              <div className="flex flex-col gap-4 p-6 md:p-8">
                <span className={cn('self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest', SERIES_TONE[e.series])}>
                  KE Waves {e.series}
                </span>
                <h3 className="font-display text-3xl uppercase leading-none md:text-5xl">{e.title}</h3>
                <p className="max-w-2xl leading-relaxed text-muted-foreground">{e.description}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <CalendarDays className="size-4 text-accent" />
                    {e.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin className="size-4 text-accent" />
                    {e.venue}
                  </span>
                </div>
              </div>
              <div className="flex items-end p-6 pt-0 md:items-center md:p-8">
                {e.status === 'upcoming' ? (
                  <a
                    href={e.ticketUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-wider whitespace-nowrap text-accent-foreground transition-transform hover:-translate-y-1"
                  >
                    Join the list
                    <ArrowRight className="size-4" />
                  </a>
                ) : (
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-6 py-3 text-sm font-bold uppercase tracking-wider whitespace-nowrap hover:bg-paper hover:text-ink"
                  >
                    See moments
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
