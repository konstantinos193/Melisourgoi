import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const published = searchParams.get('published')
    const category = searchParams.get('category')
    
    let sql = 'SELECT * FROM events ORDER BY date ASC'
    const params: any[] = []
    
    const conditions = []
    if (published === 'true') {
      conditions.push('published = true')
    }
    if (category) {
      conditions.push('category = $' + (params.length + 1))
      params.push(category)
    }
    
    if (conditions.length > 0) {
      sql = 'SELECT * FROM events WHERE ' + conditions.join(' AND ') + ' ORDER BY date ASC'
    }
    
    const result = await query(sql, params)
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, date, time, location, category, recurring, recurringPattern } = body
    
    const result = await query(
      'INSERT INTO events (title, description, date, time, location, category, recurring, recurring_pattern) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [title, description, date, time, location, category, recurring, recurringPattern]
    )
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to create event' }, { status: 500 })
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
      `UPDATE events SET ${setClause}, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *`,
      [id, ...values]
    )
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }
    
    return NextResponse.json(result.rows[0])
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to update event' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Event ID required' }, { status: 400 })
    }
    
    const result = await query('DELETE FROM events WHERE id = $1 RETURNING *', [id])
    
    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Event not found' }, { status: 404 })
    }
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to delete event' }, { status: 500 })
  }
}
