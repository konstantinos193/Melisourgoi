import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const baseUrl = 'https://melissourgoi.dev'

  const posts = await prisma.post.findMany({
    where: { published: true },
    select: {
      slug: true,
      title: true,
      tags: true,
      publishedAt: true,
      updatedAt: true,
    },
    orderBy: { publishedAt: 'desc' },
  })

  const publicationName = 'Μελισσουργοί Τζουμέρκων'
  const language = 'el'

  const entries = posts.map((post: (typeof posts)[number]) => {
    const date = (post.publishedAt || post.updatedAt).toISOString()
    const keywords = post.tags.join(',')
    return `
  <url>
    <loc>${baseUrl}/nea/${post.slug}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <news:news>
      <news:publication>
        <news:name>${publicationName}</news:name>
        <news:language>${language}</news:language>
      </news:publication>
      <news:genres>Blog</news:genres>
      <news:publication_date>${date}</news:publication_date>
      <news:title>${post.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</news:title>
      ${keywords ? `<news:keywords>${keywords}</news:keywords>` : ''}
    </news:news>
  </url>`
  }).join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${entries}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}
