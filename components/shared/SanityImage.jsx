import Photo from './Photo'
import ArtPanel from './ArtPanel'

/**
 * Renders a Sanity image with hotspot-aware cropping, or a typographic
 * placeholder when no image exists. Always fills its (relatively positioned)
 * parent, so callers control the aspect ratio.
 */
export default function SanityImage({ image, sizes = '100vw', priority = false, fallbackLabel, fallbackGlyph, fallbackTone, fallbackNote, className = '' }) {
  if (!image?.asset?.url) {
    return <ArtPanel label={fallbackLabel} glyph={fallbackGlyph} tone={fallbackTone} note={fallbackNote} />
  }
  return <Photo image={image} sizes={sizes} priority={priority} className={`object-cover ${className}`} />
}
