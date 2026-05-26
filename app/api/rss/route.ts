import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: {
        publishedAt: 'desc',
      },
      take: 20,
      include: {
        author: {
          select: {
            name: true,
          },
        },
      },
    })

    const baseUrl = 'https://melissourgoi.dev'
    const currentDate = new Date().toISOString()

    const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" 
     xmlns:content="http://purl.org/rss/1.0/modules/content/"
     xmlns:dc="http://purl.org/dc/elements/1.1/"
     xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Μελισσουργοί Τζουμέρκων - Νέα & Ανακοινώσεις</title>
    <description>Τελευταία νέα, ανακοινώσεις και εκδηλώσεις από το χωριό Μελισσουργοί Τζουμέρκων</description>
    <link>${baseUrl}</link>
    <language>el-GR</language>
    <copyright>Copyright ${new Date().getFullYear()} Μελισσουργοί Τζουμέρκων</copyright>
    <lastBuildDate>${currentDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss" rel="self" type="application/rss+xml" />
    <image>
      <url>${baseUrl}/og-image.jpg</url>
      <title>Μελισσουργοί Τζουμέρκων</title>
      <link>${baseUrl}</link>
      <width>144</width>
      <height>144</height>
    </image>
    ${posts.map((post: (typeof posts)[number]) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <description><![CDATA[${post.excerpt || 'Διαβάστε περισσότερα...'}]]></description>
      <link>${baseUrl}/nea/${post.slug}</link>
      <guid isPermaLink="true">${baseUrl}/nea/${post.slug}</guid>
      <pubDate>${post.publishedAt?.toISOString() || currentDate}</pubDate>
      <dc:creator><![CDATA[${post.author?.name || 'Μελισσουργοί Τζουμέρκων'}]]></dc:creator>
      <category><![CDATA[${post.category || 'news'}]]></category>
      ${post.image ? `<enclosure url="${post.image}" type="image/jpeg" />` : ''}
    </item>`).join('')}
  </channel>
</rss>`

    return new NextResponse(rss, {
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    })
  } catch (error) {
    console.error('RSS generation error:', error)
    return new NextResponse('Error generating RSS feed', { status: 500 })
  }
}
