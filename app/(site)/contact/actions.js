'use server'

import { headers } from 'next/headers'
import { getContactDetails } from '@/lib/content'
import { contactSchema } from '@/lib/contact-schema'
import { rateLimit } from '@/lib/rate-limit'
import { getWriteClient } from '@/sanity/lib/write-client'

const MIN_FILL_MS = 3000
const MAX_FILL_MS = 24 * 60 * 60 * 1000

export async function submitContact(prevState, formData) {
  const values = {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    category: String(formData.get('category') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
    consentToUpdates: formData.get('consentToUpdates') === 'yes',
  }

  // 1. Honeypot — real visitors never see or fill this field.
  if (String(formData.get('website') ?? '') !== '') {
    return { status: 'success', values: null }
  }

  // 2. Timing — bots tend to submit instantly. The stamp is added by the
  //    browser script; it is absent only when JavaScript is unavailable
  //    (e.g. proxy browsers), in which case the other checks still apply.
  const rawStarted = String(formData.get('startedAt') ?? '')
  const elapsed = Date.now() - Number(rawStarted)
  if (rawStarted !== '' && (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS)) {
    return { status: 'error', message: 'Please take a moment to review your message, then send it again.', values }
  }

  // 3. Rate limit per IP address.
  const h = await headers()
  const ip = (h.get('x-forwarded-for') || '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown'
  if (!rateLimit(`contact:${ip}`)) {
    return { status: 'error', message: 'Too many messages have been sent from this connection. Please try again in a few minutes.', values }
  }

  // 4. Validation.
  const { enquiryCategories } = await getContactDetails()
  const parsed = contactSchema(enquiryCategories).safeParse(values)
  if (!parsed.success) {
    const fieldErrors = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: 'error', message: 'Please correct the highlighted fields.', fieldErrors, values }
  }

  // 5. Delivery — stored in the Sanity Studio "Contact inbox".
  const client = getWriteClient()
  if (!client) {
    console.error('[contact] Message not delivered: SANITY_API_TOKEN or Sanity project is not configured.')
    return {
      status: 'error',
      message: 'Sorry — the contact form is not yet connected, so your message was not sent. Please try again later.',
      values,
    }
  }

  try {
    const d = parsed.data
    await client.create({
      _type: 'contactSubmission',
      name: d.name,
      email: d.email,
      subject: `${d.category}: ${d.subject}`,
      message: d.message,
      consentToUpdates: d.consentToUpdates,
      submittedAt: new Date().toISOString(),
      status: 'New',
    })
  } catch (err) {
    console.error('[contact] Failed to store submission:', err?.message)
    return { status: 'error', message: 'Sorry — something went wrong and your message was not sent. Please try again shortly.', values }
  }

  return { status: 'success', values: null }
}
