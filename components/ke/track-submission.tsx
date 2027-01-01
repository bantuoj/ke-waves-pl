'use client'

import { useActionState } from 'react'
import { Send } from 'lucide-react'
import { submitTrack, type FormState } from '@/app/actions'
import { Field, Honeypot, SelectField } from './fields'

const initial: FormState = { status: 'idle', message: '' }

export function TrackSubmission() {
  const [state, action, pending] = useActionState(submitTrack, initial)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex h-full flex-col justify-center gap-4 rounded-md bg-secondary p-8 text-secondary-foreground">
        <p className="font-display text-5xl uppercase leading-none">Received.</p>
        <p className="text-lg leading-relaxed">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <Honeypot />
      <Field label="Artist name" name="artist" required autoComplete="nickname" error={state.errors?.artist} />
      <Field label="Email" name="email" type="email" required autoComplete="email" error={state.errors?.email} />
      <Field label="Track title" name="track" required error={state.errors?.track} />
      <SelectField
        label="Genre"
        name="genre"
        options={['Afro-fusion', 'Alt R&B', 'Neo-soul', 'Afrohouse', 'Amapiano', 'Hip-hop / Drill', 'Gengetone', 'Indie / Alternative', 'Experimental', 'Other']}
      />
      <Field
        label="Listening link"
        name="link"
        type="url"
        required
        placeholder="https://"
        className="sm:col-span-2"
        error={state.errors?.link}
      />
      <div className="flex flex-col gap-2 sm:col-span-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input type="checkbox" name="consent" className="mt-1 size-4 accent-primary" />I own or control the rights to
          this music and I&apos;m happy for KE Waves to listen and get in touch.
        </label>
        {state.errors?.consent ? <p className="text-sm font-medium text-primary">{state.errors.consent}</p> : null}
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:-translate-y-1 disabled:opacity-60"
        >
          <Send className="size-4" />
          {pending ? 'Sending…' : 'Send my track'}
        </button>
        {state.status === 'error' ? (
          <p role="alert" className="text-sm font-medium text-primary">
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  )
}
