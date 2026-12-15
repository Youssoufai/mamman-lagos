'use client'

import Link from 'next/link'
import { useActionState, useEffect, useId, useRef, useState } from 'react'
import { submitContact } from '@/app/(site)/contact/actions'
import { MESSAGE_MAX } from '@/lib/contact-schema'

const initialState = { status: 'idle' }

export default function ContactForm({ categories }) {
  const [state, formAction, pending] = useActionState(submitContact, initialState)
  const startedRef = useRef(0)
  const statusRef = useRef(null)
  const [length, setLength] = useState(0)
  const v = state.values || {}
  const e = state.fieldErrors || {}

  // Time the form was first shown, sent with the submission as a bot check.
  useEffect(() => {
    startedRef.current = Date.now()
  }, [])

  useEffect(() => {
    if (state.status === 'success' || state.status === 'error') statusRef.current?.focus()
  }, [state])

  if (state.status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-ink bg-paper-50 p-8 outline-none sm:p-12">
        <p className="eyebrow">Message sent</p>
        <p className="mt-4 font-serif text-title text-ink">Thank you. Your message has been received.</p>
        <p className="mt-4 text-muted">The office reads every message and will reply by email where a response is needed.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-8 inline-flex min-h-11 items-center text-ink link-underline">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form action={formAction} onSubmit={(ev) => { ev.currentTarget.elements.startedAt.value = String(startedRef.current || '') }} noValidate className="space-y-7" aria-describedby="form-note">
      {state.status === 'error' ? (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-2 border-signal bg-signal/5 px-5 py-4 text-signal outline-none">
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-7 sm:grid-cols-2">
        <Field label="Full name" name="name" autoComplete="name" defaultValue={v.name} error={e.name} required />
        <Field label="Email address" name="email" type="email" autoComplete="email" inputMode="email" defaultValue={v.email} error={e.email} required />
      </div>

      <SelectField label="Enquiry type" name="category" options={categories} defaultValue={v.category} error={e.category} />
      <Field label="Subject" name="subject" defaultValue={v.subject} error={e.subject} maxLength={150} required />

      <Field
        label="Message"
        name="message"
        textarea
        defaultValue={v.message}
        error={e.message}
        maxLength={MESSAGE_MAX}
        required
        onInput={(ev) => setLength(ev.currentTarget.value.length)}
        hint={`${length || v.message?.length || 0} / ${MESSAGE_MAX}`}
      />

      {/* Spam protection: hidden honeypot field and fill-time stamp (empty without JavaScript). */}
      <input type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="flex gap-3">
        <input id="consent" type="checkbox" name="consentToUpdates" value="yes" defaultChecked={v.consentToUpdates === true} className="mt-1 h-5 w-5 shrink-0 accent-ink" />
        <label htmlFor="consent" className="text-[0.9375rem] text-muted">
          <span className="font-medium text-ink">Optional:</span> I would like to receive occasional updates from the office by email. I can withdraw this at any time. Leaving this unticked will not affect my enquiry.
        </label>
      </div>

      <div className="flex flex-col gap-5 border-t border-stone-300 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-sm text-muted">
          Your details are used only to respond to this message. See the{' '}
          <Link href="/privacy" className="text-ink link-underline">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" disabled={pending} className="inline-flex min-h-12 items-center justify-center gap-3 bg-ink px-8 text-paper transition-colors hover:bg-ink-700 disabled:cursor-wait disabled:opacity-70">
          {pending ? 'Sending…' : 'Send message'}
        </button>
      </div>
    </form>
  )
}

function Field({ label, name, type = 'text', textarea = false, error, hint, required, ...props }) {
  const id = useId()
  const errId = `${id}-error`
  const cls = `mt-2 block w-full border bg-paper-50 px-4 py-3 text-base text-ink outline-none transition-colors focus:border-ink focus:bg-white ${error ? 'border-signal' : 'border-stone-300'}`
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {label}
          {required ? <span className="text-gold-700"> *</span> : null}
        </label>
        {hint ? <span className="text-xs text-muted" aria-hidden="true">{hint}</span> : null}
      </div>
      {textarea ? (
        <textarea id={id} name={name} rows={7} aria-invalid={!!error} aria-describedby={error ? errId : undefined} required={required} className={`${cls} resize-y`} {...props} />
      ) : (
        <input id={id} name={name} type={type} aria-invalid={!!error} aria-describedby={error ? errId : undefined} required={required} className={cls} {...props} />
      )}
      {error ? (
        <p id={errId} className="mt-2 text-sm text-signal">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function SelectField({ label, name, options, defaultValue, error }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        <span className="text-gold-700"> *</span>
      </label>
      <select
        id={id}
        name={name}
        defaultValue={defaultValue || ''}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 block min-h-12 w-full appearance-none border bg-paper-50 bg-[length:12px] bg-[right_1rem_center] bg-no-repeat px-4 pr-10 text-base text-ink outline-none focus:border-ink ${error ? 'border-signal' : 'border-stone-300'}`}
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%230f1d2e' stroke-width='1.5'/%3E%3C/svg%3E\")" }}
      >
        <option value="" disabled>
          Choose one…
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-signal">
          {error}
        </p>
      ) : null}
    </div>
  )
}
