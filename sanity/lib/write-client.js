import 'server-only'
import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env'

/**
 * Server-only client with write access. Used solely to store contact-form
 * submissions. The token is read from a non-public env var and is never
 * sent to the browser.
 */
export function getWriteClient() {
  const token = process.env.SANITY_API_TOKEN
  if (!isSanityConfigured || !token) return null
  return createClient({ projectId, dataset, apiVersion, token, useCdn: false })
}
