import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const tags = searchParams.get('tags')
    
    let sql = 'SELECT * FROM gallery_images ORDER BY date_added DESC'
    const params: any[] = []
    
    const conditions = []
    if (category) {
      conditions.push('category = $' + (params.length + 1))
      params.push(category)
    }
    if (featured === 'true') {
      conditions.push('featured = true')
    }
    if (tags) {
      const tagArray = tags.split(',').map(t => t.trim())
      conditions.push('tags && $' + (params.length + 1))
      params.push(tagArray)
    }
    
    if (conditions.length > 0) {
      sql = 'SELECT * FROM gallery_images WHERE ' + conditions.join(' AND ') + ' ORDER BY date_added DESC'
    }
    
    const result = await query(sql, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to fetch gallery images' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, url, category, tags } = body
    
    const result = await query(
      'INSERT INTO gallery_images (title, description, url, category, tags) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [title, description, url, category, tags]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to add image' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body
    
    const fields = Object.keys(updateData)
    const values = Object.values(updateData)
    const setClause = fields.map((field, index) => `${field} = $${index + 2}`).join(', ')
    
    const result = await query(
      `UPDATE gallery_images SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`,
      [id, ...values]
    )
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 })
    }
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to update image' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Image ID required' }, { status: 400 })
    }
    
    const result = await query('DELETE FROM gallery_images WHERE id = $1 RETURNING *', [id])
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to delete image' }, { status: 500 })
  }
}
