import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'Shree Mam – Mam Kukarwada | Authentic Indian Mithai & Namkeen Since Generations',
  description: 'Shree Mam – your trusted neighborhood mithai shop in Kukarwada. Freshly handcrafted sweets, namkeen & bakery items made daily. Professional catering services for weddings & events. Har mithai mein ghar ka swaad.',
  keywords: 'Shree Mam, Kukarwada sweets, Indian mithai, namkeen, Gujarat sweets shop, wedding catering Mehsana, fresh sweets daily',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    title: 'Shree Mam – Authentic Indian Mithai & Namkeen',
    description: 'Freshly handcrafted mithai, namkeen & bakery delights from Kukarwada. Trusted by families for generations.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
