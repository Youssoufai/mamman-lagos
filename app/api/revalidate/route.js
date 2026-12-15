import { revalidateTag } from 'next/cache'
import { NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'
import { SANITY_TAG } from '@/lib/content'

/**
 * Sanity webhook → refreshes cached content as soon as an editor publishes.
 * Configure in sanity.io/manage → API → Webhooks (see README).
 */
export async function POST(req) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) {
    return NextResponse.json({ message: 'Revalidation secret is not configured' }, { status: 500 })
  }
  try {
    const { isValidSignature, body } = await parseBody(req, secret, true)
    if (!isValidSignature) {
      return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    }
    // Content is small and highly interlinked, so any change refreshes it all.
    revalidateTag(SANITY_TAG, 'max')
    return NextResponse.json({ revalidated: true, type: body?._type ?? null })
  } catch (err) {
    console.error('[revalidate]', err?.message)
    return NextResponse.json({ message: 'Error processing webhook' }, { status: 400 })
  }
}
