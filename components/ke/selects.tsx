import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Eyebrow } from './primitives'
import { Reveal } from './reveal'

const FORMAT = [
  { k: 'The room', v: 'Small, intimate, capacity-capped. Phones down, ears open.' },
  { k: 'The artists', v: 'Hand-picked emerging Kenyan talent, performing stripped-back.' },
  { k: 'The sound', v: 'Acoustic, live band or intimate sets — the song at its most honest.' },
  { k: 'The capture', v: 'Every session is filmed and recorded, so the moment travels.' },
]

export function Selects() {
  return (
    <section id="selects" className="grain relative overflow-hidden bg-primary py-20 text-primary-foreground md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="relative z-10 flex flex-col gap-8 lg:col-span-6">
          <Eyebrow>Signature series</Eyebrow>
          <Reveal>
            <h2 className="font-display text-6xl uppercase leading-[0.85] md:text-8xl lg:text-9xl">
              KE Waves
              <br />
              <span className="text-ink">Selects</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-xl text-xl leading-relaxed text-pretty">
              Our flagship live experience. An intimate night where a handful of the artists we believe in most take a
              small room and play it like it&apos;s the only show that matters.
            </p>
          </Reveal>

          <dl className="grid gap-px overflow-hidden rounded-md bg-ink/30 sm:grid-cols-2">
            {FORMAT.map((f) => (
              <div key={f.k} className="flex flex-col gap-2 bg-primary p-5">
                <dt className="font-display text-2xl uppercase">{f.k}</dt>
                <dd className="leading-relaxed opacity-90">{f.v}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-4">
            <a
              href="#events"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 font-bold uppercase tracking-wider text-paper transition-transform hover:-translate-y-1"
            >
              Next Selects
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-7 py-3.5 font-bold uppercase tracking-wider transition-colors hover:bg-paper hover:text-primary"
            >
              Apply to perform
            </a>
          </div>
        </div>

        <Reveal delay={150} className="relative lg:col-span-6">
          <div className="relative aspect-square overflow-hidden rounded-md bg-ink">
            <Image
              src="/images/selects-session.png"
              alt="An intimate acoustic session with a seated audience in a dim room"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/90 to-transparent p-6">
              <p className="font-display text-3xl uppercase leading-none md:text-4xl">
                Vol. 04
                <br />
                <span className="text-accent">Coming soon</span>
              </p>
              <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-ink md:size-32">
                <Image
                  src="/images/ke-waves-logo.png"
                  alt=""
                  fill
                  sizes="128px"
                  className="scale-[1.9] object-cover"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
