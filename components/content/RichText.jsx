import { PortableText } from '@portabletext/react'
import SanityImage from '../shared/SanityImage'

const components = {
  types: {
    accessibleImage: ({ value }) => {
      const ratio = value?.asset?.metadata?.dimensions?.aspectRatio || 1.5
      return (
        <figure className="my-10">
          <div className="relative w-full bg-stone" style={{ aspectRatio: ratio }}>
            <SanityImage image={value} sizes="(min-width: 1024px) 720px, 100vw" />
          </div>
          {value.caption || value.credit ? (
            <figcaption className="mt-3 text-sm text-muted">
              {value.caption}
              {value.credit ? <span className="ml-2 text-xs uppercase tracking-wider">Photo: {value.credit}</span> : null}
            </figcaption>
          ) : null}
        </figure>
      )
    },
  },
  marks: {
    link: ({ value, children }) => {
      const href = value?.href || '#'
      const external = /^https?:\/\//.test(href)
      return (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )
    },
  },
}

export default function RichText({ value, className = '' }) {
  if (!Array.isArray(value) || value.length === 0) return null
  return (
    <div className={`prose-editorial ${className}`}>
      <PortableText value={value} components={components} />
    </div>
  )
}

/** Plain-text extraction (for descriptions and reading time). */
export function toPlainText(blocks = []) {
  if (!Array.isArray(blocks)) return ''
  return blocks
    .filter((b) => b?._type === 'block')
    .map((b) => (b.children || []).map((c) => c.text).join(''))
    .join('\n\n')
}
