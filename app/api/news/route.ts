import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { slugify } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get('published')
    
    const where = published === 'true' ? { published: true } : {}
    
    const posts = await prisma.post.findMany({
      where,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json(posts)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to fetch news posts' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, content, excerpt, category, tags, published, featured, authorId, image } = body
    
    if (!title || !content || !category || !authorId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    
    const slug = slugify(title)
    
    const post = await prisma.post.create({
      data: {
        title,
        slug,
        content,
        excerpt,
        category,
        tags: tags || [],
        published: published || false,
        featured: featured || false,
        publishedAt: published ? new Date() : null,
        authorId,
        image
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })
    
    return NextResponse.json(post)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to create news post' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body
    
    if (!id) {
      return NextResponse.json({ error: 'Post ID required' }, { status: 400 })
    }
    
    if (updateData.title) {
      updateData.slug = slugify(updateData.title)
    }
    
    if (updateData.published && !updateData.publishedAt) {
      updateData.publishedAt = new Date()
    }
    
    const post = await prisma.post.update({
      where: { id },
      data: updateData,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    })
    
    return NextResponse.json(post)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to update news post' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'News post ID required' }, { status: 400 })
    }
    
    await prisma.post.delete({
      where: { id }
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to delete news post' }, { status: 500 })
  }
}
