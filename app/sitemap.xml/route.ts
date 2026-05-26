import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const baseUrl = 'https://melissourgoi.dev'

  const staticPages = [
    { url: '/', priority: '1.0', changefreq: 'daily' },
    { url: '/nea', priority: '0.8', changefreq: 'daily' },
    { url: '/axiotheata', priority: '0.9', changefreq: 'monthly' },
    { url: '/ai-markos', priority: '0.7', changefreq: 'monthly' },
    { url: '/fotografies', priority: '0.8', changefreq: 'weekly' },
    { url: '/drastiriotites', priority: '0.7', changefreq: 'monthly' },
    { url: '/diamoni', priority: '0.6', changefreq: 'monthly' },
    { url: '/epikoinonia', priority: '0.5', changefreq: 'yearly' },
    { url: '/xartis', priority: '0.8', changefreq: 'monthly' },
  ]

  const posts = await prisma.post.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
    orderBy: { publishedAt: 'desc' },
  })

  const staticEntries = staticPages.map(page => `
  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('')

  const postEntries = posts.map((post: { slug: string; updatedAt: Date }) => `
  <url>
    <loc>${baseUrl}/nea/${post.slug}</loc>
    <lastmod>${post.updatedAt.toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`).join('')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticEntries}
${postEntries}
</urlset>`

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
