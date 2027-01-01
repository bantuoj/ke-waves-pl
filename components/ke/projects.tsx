import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/content'
import { Eyebrow } from './primitives'
import { Reveal } from './reveal'

const TAG_TONES = ['bg-wave-orange', 'bg-wave-pink', 'bg-accent']

export function Projects() {
  return (
    <section id="projects" className="bg-paper py-20 text-ink md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-wave-orange">Projects & collaborations</Eyebrow>
            <h2 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
              Made <span className="text-wave-orange">together</span>
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed">
            Content series, live collaborations and creative partnerships with artists, brands and Nairobi&apos;s
            creative community.
          </p>
        </div>

        <ul className="grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className={i === 1 ? 'md:translate-y-12' : ''}>
              <article className="group flex flex-col gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink ${TAG_TONES[i % TAG_TONES.length]}`}
                  >
                    {p.type}
                  </span>
                </div>
                <h3 className="font-display text-3xl uppercase leading-none md:text-4xl">{p.title}</h3>
                <p className="leading-relaxed">{p.description}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-24 flex flex-col items-start justify-between gap-6 rounded-md bg-ink p-8 text-paper md:flex-row md:items-center md:p-12">
          <p className="font-display text-3xl uppercase leading-none text-balance md:text-5xl">
            Got a project with <span className="text-accent">cultural weight?</span>
          </p>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-7 py-4 font-bold uppercase tracking-wider text-accent-foreground transition-transform hover:-translate-y-1"
          >
            Partner with us
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
