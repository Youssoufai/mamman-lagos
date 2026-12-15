import { createClient } from 'next-sanity'
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env'

/** Read-only client for published content (uses the Sanity CDN). */
export const client = isSanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: 'published' })
  : null
