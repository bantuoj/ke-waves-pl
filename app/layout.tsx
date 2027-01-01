import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Anton, Fraunces } from 'next/font/google'
import './globals.css'

const anton = Anton({ subsets: ['latin'], weight: '400', variable: '--font-anton' })
const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  title: 'KE WAVES | Raw. Real. Kenyan.',
  description:
    'KE Waves is a Kenyan music discovery, culture and community platform. Discover emerging Kenyan artists, playlists, KE Waves Selects live sessions, events and stories from the next wave of Kenyan music.',
  keywords: [
    'Kenyan music',
    'KE Waves',
    'Nairobi music',
    'Kenyan artists',
    'Afro-fusion',
    'alternative R&B',
    'Afrohouse',
    'KE Waves Selects',
  ],
  openGraph: {
    title: 'KE WAVES | Raw. Real. Kenyan.',
    description: 'The next wave of Kenyan music starts here.',
    images: ['/images/ke-waves-logo.png'],
  },
  generator: 'v0.app',
  icons: { icon: '/images/ke-waves-logo.png', apple: '/images/ke-waves-logo.png' },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`bg-background ${anton.variable} ${fraunces.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
