import { createImageUrlBuilder } from '@sanity/image-url'
import { dataset, projectId } from '../env'
import { SITE_URL } from '@/lib/site'
import { OG_IMAGE } from '@/lib/photos'

const builder = projectId ? createImageUrlBuilder({ projectId, dataset }) : null

/** Absolute URL for a Sanity image (used for Open Graph and JSON-LD). */
export function imageUrl(source, { width = 1200, height } = {}) {
  if (source?.asset?.local) {
    // Local photographs cannot be cropped on the fly: social cards use the
    // pre-cropped 1200×630 version, everything else the photo itself.
    return `${SITE_URL}${height ? OG_IMAGE.url : source.asset.url}`
  }
  if (!builder || !source?.asset) return null
  let img = builder.image(source).width(width).auto('format').quality(80)
  if (height) img = img.height(height).fit('crop')
  return img.url()
}
