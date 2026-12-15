import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { heroPortrait } from '@/lib/photos'

export const alt = 'Mahmood Mamman Lagos — Official Website'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Default social sharing card (used when a page has no image of its own). */
export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), 'public', heroPortrait.asset.url))
  const src = `data:image/jpeg;base64,${photo.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#0f1d2e', color: '#f6f2ea', fontFamily: 'serif' }}>
        <div style={{ flex: 1, display: 'flex', padding: 64, flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, color: '#d2b787', fontSize: 22, letterSpacing: 6, textTransform: 'uppercase' }}>
            <div style={{ width: 56, height: 2, background: '#d2b787' }} />
            Official website
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -2 }}>Mahmood</div>
            <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -2, fontStyle: 'italic', color: '#d2b787' }}>Mamman Lagos</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, borderTop: '1px solid rgba(246,242,234,0.25)', paddingTop: 24, fontSize: 24, color: 'rgba(246,242,234,0.8)' }}>
            <span>All Progressives Congress (APC)</span>
            <span>Doka/Gabasawa · Kaduna State</span>
          </div>
        </div>
        {/* eslint-disable-next-line jsx-a11y/alt-text */}
        <img src={src} width={504} height={630} style={{ width: 504, height: 630, objectFit: 'cover' }} />
      </div>
    ),
    size,
  )
}
