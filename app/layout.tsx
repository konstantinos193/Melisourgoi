import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { StructuredData } from '@/components/structured-data'
import { createMetadata, pageMetadata } from '@/lib/metadata'
import { Providers } from '@/components/providers/session-provider'

const inter = Inter({ 
  subsets: ["latin", "greek"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin", "latin-ext"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = createMetadata(pageMetadata.home)

export const viewport: Viewport = {
  themeColor: '#2d5a27',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="el" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//melissourgoi.dev" />
        
        {/* RSS Feed Discovery */}
        <link rel="alternate" type="application/rss+xml" title="Μελισσουργοί Τζουμέρκων - RSS Feed" href="https://melissourgoi.dev/rss" />
        
        {/* Google News Discovery */}
        <link rel="alternate" type="application/rss+xml" title="Μελισσουργοί Τζουμέρκων - Google News Feed" href="https://melissourgoi.dev/news-sitemap.xml" />
        
        <StructuredData type="Organization" data={{
          name: "Μελισσουργοί Τζουμέρκων",
          description: "Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων.",
          url: "https://melissourgoi.dev",
          logo: "https://melissourgoi.dev/logo.png"
        }} />
        <StructuredData type="LocalBusiness" data={pageMetadata.home.structuredData} />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
