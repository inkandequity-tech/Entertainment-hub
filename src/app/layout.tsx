import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Entertainment Hub',
  description: 'Your all-in-one entertainment dashboard — movies, music, podcasts, books, games, and more.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'EntHub',
  },
  icons: {
    apple: '/icons/icon-192x192.png',
    icon: '/icons/icon-192x192.png',
  },
  keywords: ['entertainment', 'movies', 'music', 'podcasts', 'books', 'games', 'learning'],
}

export const viewport: Viewport = {
  themeColor: '#e50914',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-hub-bg text-hub-text antialiased" style={{ '--font-display': "'Playfair Display', Georgia, serif", '--font-body': "'DM Sans', sans-serif" } as React.CSSProperties}>
        {children}
      </body>
    </html>
  )
}
