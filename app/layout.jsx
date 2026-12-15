import { Newsreader, Public_Sans } from 'next/font/google'
import { PERSON_NAME, SITE_URL } from '@/lib/site'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-newsreader',
  display: 'swap',
})

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-public-sans',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON_NAME} — Official Website`,
    template: `%s — ${PERSON_NAME}`,
  },
  description:
    'Official website of Mahmood Mamman Lagos, All Progressives Congress (APC) candidate for the Doka/Gabasawa State Constituency, Kaduna State, in the 2027 State House of Assembly elections.',
  applicationName: PERSON_NAME,
  authors: [{ name: PERSON_NAME }],
  formatDetection: { telephone: false },
}

export const viewport = {
  themeColor: '#f6f2ea',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-NG" className={`${newsreader.variable} ${publicSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  )
}
