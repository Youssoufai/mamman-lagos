import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'

export { metadata, viewport } from 'next-sanity/studio'

/**
 * Sanity Studio at /studio. Sign-in and permissions are handled by Sanity;
 * no credentials are stored in this application.
 */
export default function StudioPage() {
  return <NextStudio config={config} />
}
