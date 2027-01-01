import Image from 'next/image'
import { ArrowDownRight, Play } from 'lucide-react'
import { EqBars, Marquee } from './primitives'

export function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-background pt-24 md:pt-28">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 md:px-8 lg:grid-cols-12 lg:gap-6">
        <div className="relative z-10 flex flex-col gap-8 lg:col-span-7 lg:py-10">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-secondary">
            <EqBars className="h-4 text-secondary" />
            Kenyan music · culture · community
          </p>

          <h1 className="font-display text-[15vw] leading-[0.86] uppercase tracking-tight text-balance sm:text-[12vw] lg:text-[7.6vw] xl:text-[8.4rem]">
            <span className="block animate-in fade-in slide-in-from-bottom-6 duration-700">The next</span>
            <span className="block animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 fill-mode-both">
              <span className="text-primary">wave</span> of
            </span>
            <span className="block animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200 fill-mode-both">
              <span className="text-secondary">Kenyan</span> music
            </span>
            <span className="block animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300 fill-mode-both">
              <span className="text-outline">starts</span> <span className="text-accent">here.</span>
            </span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            KE Waves discovers, amplifies and celebrates the artists shaping Kenya&apos;s sound — from Nairobi&apos;s
            underground to the world. Playlists, intimate live sessions, stories and a community that moves together.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#music"
              className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-y-1"
            >
              <Play className="size-4 fill-current" />
              Start listening
            </a>
            <a
              href="#selects"
              className="inline-flex items-center gap-2 rounded-full border-2 border-paper px-7 py-3.5 font-bold uppercase tracking-wider transition-colors hover:bg-paper hover:text-ink"
            >
              KE Waves Selects
              <ArrowDownRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative grid grid-cols-6 grid-rows-6 gap-3 aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[640px]">
            <figure className="relative col-span-6 row-span-4 overflow-hidden rounded-md bg-muted">
              <Image
                src="/images/hero-live.png"
                alt="A performer on a Nairobi stage under red lights"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[2s] hover:scale-105"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-sm bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                Live · Nairobi
              </figcaption>
            </figure>
            <figure className="relative col-span-3 row-span-2 overflow-hidden rounded-md bg-muted">
              <Image
                src="/images/crowd.png"
                alt="An audience dancing at a music night"
                fill
                sizes="(min-width: 1024px) 20vw, 50vw"
                className="object-cover"
              />
            </figure>
            <div className="col-span-3 row-span-2 flex flex-col justify-between rounded-md bg-accent p-4 text-accent-foreground">
              <span className="text-xs font-bold uppercase tracking-widest">Now playing</span>
              <div className="flex items-end justify-between gap-2">
                <p className="font-display text-2xl uppercase leading-none md:text-3xl">New Waves</p>
                <EqBars className="h-8" />
              </div>
            </div>
          </div>
          <div
            className="absolute -top-6 -left-6 hidden size-28 animate-spin-slow items-center justify-center rounded-full bg-secondary text-center text-[10px] font-bold uppercase leading-tight tracking-widest text-secondary-foreground lg:flex"
            aria-hidden
          >
            Raw
            <br />
            Real
            <br />
            Kenyan
          </div>
        </div>
      </div>

      <div className="mt-12 -rotate-1 bg-primary py-4 md:mt-16">
        <Marquee
          items={['Raw', 'Real', 'Kenyan', 'Discover', 'Amplify', 'Celebrate', 'Connect']}
          className="font-display text-4xl uppercase text-primary-foreground md:text-6xl"
        />
      </div>
      <div className="rotate-1 bg-secondary py-3">
        <Marquee
          reverse
          items={['Afro-fusion', 'Neo-soul', 'Alt R&B', 'Afrohouse', 'Indie', 'Experimental', 'Gengetone', 'Benga']}
          className="font-display text-2xl uppercase text-secondary-foreground md:text-3xl"
          separator="●"
        />
      </div>
    </section>
  )
}
