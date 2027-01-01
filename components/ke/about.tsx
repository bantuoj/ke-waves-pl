import Image from 'next/image'
import { Eyebrow } from './primitives'
import { Reveal } from './reveal'

const PILLARS = [
  {
    word: 'Raw.',
    color: 'text-ink',
    copy: 'Unfiltered sound. We champion music that is honest, unpolished where it needs to be, and true to the people who make it.',
  },
  {
    word: 'Real.',
    color: 'text-primary',
    copy: 'Real artists, real rooms, real stories. No hype for hype’s sake — we put the work and the people behind it first.',
  },
  {
    word: 'Kenyan.',
    color: 'text-secondary',
    copy: 'Rooted at home, built for the world. Every playlist, session and story starts from a Kenyan point of view.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-paper py-20 text-ink md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-7">
          <Eyebrow className="text-primary">About KE Waves</Eyebrow>
          <Reveal>
            <h2 className="font-display text-5xl uppercase leading-[0.9] text-balance md:text-7xl lg:text-8xl">
              A home for the sound of a generation.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="grid gap-6 text-lg leading-relaxed md:grid-cols-2">
              <p>
                KE Waves started with a simple belief: Kenya is making some of the most exciting music on the continent,
                and too much of it goes unheard. So we built a place to find it.
              </p>
              <p>
                Our mission is to <strong>discover, amplify, celebrate and connect</strong> Kenyan music and its people —
                through curation, live experiences, storytelling and a community that shows up for artists.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md">
            <Image
              src="/images/nairobi-creatives.png"
              alt="Young Nairobi creatives with vinyl records on a rooftop at golden hour"
              fill
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute -bottom-5 left-4 rotate-[-3deg] bg-wave-blue px-4 py-2 font-display text-2xl uppercase text-paper md:-left-8">
            Built in Nairobi
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 max-w-[1440px] px-4 md:mt-28 md:px-8">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.25em]">Our philosophy</p>
        <ul className="grid border-t-2 border-ink md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal
              as="li"
              key={p.word}
              delay={i * 120}
              className="flex flex-col gap-4 border-b-2 border-ink py-8 md:border-b-0 md:border-r-2 md:px-6 md:first:pl-0 md:last:border-r-0"
            >
              <span className={`font-display text-7xl uppercase md:text-8xl ${p.color}`}>{p.word}</span>
              <p className="max-w-sm leading-relaxed">{p.copy}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
