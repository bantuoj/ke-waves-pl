'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { stories, type Story } from '@/lib/content'
import { Eyebrow } from './primitives'
import { Modal } from './modal'

export function TheWave() {
  const [active, setActive] = useState<Story | null>(null)
  const [lead, ...rest] = stories

  return (
    <section id="the-wave" className="bg-accent py-20 text-accent-foreground md:py-32">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-ink pb-8 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <Eyebrow>Editorial</Eyebrow>
            <h2 className="font-display text-7xl uppercase leading-[0.85] md:text-9xl">The Wave</h2>
          </div>
          <p className="max-w-sm leading-relaxed">
            Interviews, discoveries, release notes and culture pieces — the stories behind Kenyan sound.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <button type="button" onClick={() => setActive(lead)} className="group flex flex-col gap-5 text-left lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-ink">
              <Image
                src={lead.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <span className="self-start rounded-full bg-ink px-3 py-1 text-xs font-bold uppercase tracking-widest text-paper">
              {lead.category} · {lead.readTime}
            </span>
            <h3 className="font-display text-4xl uppercase leading-[0.9] text-balance group-hover:underline md:text-6xl">
              {lead.title}
            </h3>
          </button>

          <ul className="flex flex-col lg:col-span-5">
            {rest.map((s) => (
              <li key={s.title} className="border-b-2 border-ink first:border-t-2 lg:first:border-t-0">
                <button type="button" onClick={() => setActive(s)} className="group grid w-full grid-cols-[96px_1fr_auto] items-center gap-4 py-5 text-left">
                  <div className="relative aspect-square overflow-hidden rounded-sm bg-ink">
                    <Image src={s.image} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold uppercase tracking-widest">
                      {s.category} · {s.readTime}
                    </span>
                    <span className="font-display text-xl uppercase leading-tight text-balance group-hover:underline md:text-2xl">
                      {s.title}
                    </span>
                  </div>
                  <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal open={!!active} onClose={() => setActive(null)} label={active?.title ?? 'Story'}>
        {active ? (
          <article className="flex flex-col">
            <div className="relative aspect-[16/8] bg-muted">
              <Image src={active.image} alt="" fill sizes="56rem" className="object-cover" />
            </div>
            <div className="flex flex-col gap-5 p-6 md:p-10">
              <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-accent-foreground">
                {active.category} · {active.readTime}
              </span>
              <h3 className="font-display text-4xl uppercase leading-[0.9] text-balance md:text-5xl">{active.title}</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">{active.excerpt}</p>
              <p className="text-sm text-muted-foreground">Full story coming soon on The Wave.</p>
            </div>
          </article>
        ) : null}
      </Modal>
    </section>
  )
}
