import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })

export const metadata: Metadata = {
  title: 'Haider Ghazala — Communications & Digital Marketing',
  description:
    'Portfolio of Haider Ghazala, a bilingual (Arabic–English) communications and digital marketing professional working across storytelling, graphic design, media production, and practical AI.',
  alternates: {canonical:'https://www.ghazalas.com/'},
  openGraph: {
    type: 'website', url: 'https://www.ghazalas.com/', siteName: 'Haider Ghazala',
    title: 'Haider Ghazala | Communications & Digital Marketing',
    description: 'Explore Arabic–English publications, scholarship outreach, visual design and local SEO work by Haider Ghazala in Northern Virginia.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#12382e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
