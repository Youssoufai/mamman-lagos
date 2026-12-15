import NextImage from 'next/image'
import { Image as SanityCdnImage } from 'next-sanity/image'
import { dataset, projectId } from '@/sanity/env'

/**
 * Fills its (relatively positioned) parent with either a Sanity CDN image
 * (hotspot-aware) or a local photograph from /public (see lib/photos.js).
 * Usable from server and client components.
 */
export default function Photo({ image, alt, sizes = '100vw', priority = false, className = '' }) {
  const asset = image?.asset
  if (!asset?.url) return null
  const lqip = asset.metadata?.lqip
  const shared = {
    alt: alt ?? image.alt ?? '',
    fill: true,
    sizes,
    placeholder: lqip ? 'blur' : 'empty',
    className,
  }
  if (asset.local) {
    return <NextImage src={asset.url} blurDataURL={lqip} priority={priority} quality={75} {...shared} />
  }
  return <SanityCdnImage projectId={projectId || undefined} dataset={dataset} src={image} preload={priority} {...shared} />
}
