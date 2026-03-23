import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { StructuredData } from '@/components/structured-data'
import { createMetadata, pageMetadata } from '@/lib/metadata'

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
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="el" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <StructuredData type="LocalBusiness" data={pageMetadata.home.structuredData} />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
