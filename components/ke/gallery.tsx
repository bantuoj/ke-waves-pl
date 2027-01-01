'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Instagram } from './icons'
import { gallery, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/content'
import { Eyebrow } from './primitives'
import { Modal } from './modal'
import { cn } from '@/lib/utils'

const LAYOUT = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-2 row-span-1 md:col-span-1',
]

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : gallery[index]
  const step = (d: number) => setIndex((i) => (i === null ? null : (i + d + gallery.length) % gallery.length))

  return (
    <section id="gallery" className="bg-background py-20 md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-secondary">Community & gallery</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              The people
              <br />
              <span className="text-secondary">make the wave</span>
            </h2>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-full border-2 border-paper px-6 py-3 font-bold uppercase tracking-wider transition-colors hover:border-wave-pink hover:bg-wave-pink hover:text-ink md:self-auto"
          >
            <Instagram className="size-4" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4">
          {gallery.map((g, i) => (
            <li key={g.src} className={LAYOUT[i % LAYOUT.length]}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block size-full overflow-hidden rounded-md bg-muted"
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute bottom-3 left-3 translate-y-2 rounded-sm bg-paper px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal open={index !== null} onClose={() => setIndex(null)} label="Gallery photo" className="bg-ink">
        {current ? (
          <figure className="flex flex-col">
            <div className="relative aspect-[4/3] w-full">
              <Image src={current.src} alt={current.alt} fill sizes="56rem" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-4 text-paper">
              <span className="font-display text-2xl uppercase">{current.caption}</span>
              <span className="flex gap-2">
                {[
                  { d: -1, Icon: ChevronLeft, label: 'Previous photo' },
                  { d: 1, Icon: ChevronRight, label: 'Next photo' },
                ].map(({ d, Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => step(d)}
                    className={cn('flex size-11 items-center justify-center rounded-full bg-paper text-ink hover:bg-secondary')}
                  >
                    <Icon className="size-5" />
                    <span className="sr-only">{label}</span>
                  </button>
                ))}
              </span>
            </figcaption>
          </figure>
        ) : null}
      </Modal>
    </section>
  )
}
