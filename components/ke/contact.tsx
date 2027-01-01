'use client'

import { useActionState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Instagram } from './icons'
import { submitEnquiry, type FormState } from '@/app/actions'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '@/lib/content'
import { Field, Honeypot, SelectField, TextArea } from './fields'
import { Eyebrow } from './primitives'

const AUDIENCES = ['Artists', 'Brands & sponsors', 'Distributors & labels', 'Venues', 'Creatives', 'Press']
const initial: FormState = { status: 'idle', message: '' }

export function Contact() {
  const [state, action, pending] = useActionState(submitEnquiry, initial)

  return (
    <section id="contact" className="bg-wave-pink py-20 text-ink md:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <Eyebrow>Connect</Eyebrow>
          <h2 className="font-display text-6xl uppercase leading-[0.85] md:text-8xl">
            Let&apos;s make
            <br />
            waves.
          </h2>
          <p className="max-w-md text-lg leading-relaxed">
            Whether you&apos;re an artist, a brand, a venue or a fellow creative — if you care about Kenyan music, we
            want to hear from you.
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Who we work with">
            {AUDIENCES.map((a) => (
              <li key={a} className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold uppercase tracking-wider">
                {a}
              </li>
            ))}
          </ul>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 self-start font-display text-3xl uppercase underline-offset-8 hover:underline"
          >
            <Instagram className="size-7" />
            {INSTAGRAM_HANDLE}
          </a>
        </div>

        <div className="rounded-md bg-ink p-6 text-paper md:p-10 lg:col-span-7">
          {state.status === 'success' ? (
            <div role="status" className="flex min-h-96 flex-col justify-center gap-4">
              <p className="font-display text-6xl uppercase leading-none text-secondary">Asante!</p>
              <p className="text-lg leading-relaxed">{state.message}</p>
            </div>
          ) : (
            <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <Field label="Your name" name="name" required autoComplete="name" error={state.errors?.name} />
              <Field label="Email" name="email" type="email" required autoComplete="email" error={state.errors?.email} />
              <SelectField
                label="I am a…"
                name="type"
                required
                options={['Artist', 'Brand / Sponsor', 'Distributor / Label', 'Venue', 'Creative', 'Press', 'Other']}
                error={state.errors?.type}
              />
              <Field label="Organisation / artist name" name="organisation" autoComplete="organization" />
              <TextArea
                label="Tell us what you have in mind"
                name="message"
                required
                className="sm:col-span-2"
                error={state.errors?.message}
              />
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center gap-2 rounded-full bg-wave-pink px-7 py-4 font-bold uppercase tracking-wider text-ink transition-transform hover:-translate-y-1 disabled:opacity-60"
                >
                  {pending ? 'Sending…' : 'Send message'}
                  <ArrowRight className="size-4" />
                </button>
                {state.status === 'error' ? (
                  <p role="alert" className="text-sm font-medium text-wave-pink">
                    {state.message}
                  </p>
                ) : null}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
