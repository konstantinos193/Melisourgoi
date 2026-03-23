import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, subject, message } = body
    
    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ 
        error: 'Name, email, and message are required' 
      }, { status: 400 })
    }
    
    // Create new submission
    const result = await query(
      'INSERT INTO contact_submissions (name, email, subject, message) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, subject || 'Γενική ερώτηση', message]
    )
    
    // In production, you would send an email notification here
    console.log('New contact submission:', result.rows[0])
    
    return NextResponse.json({ 
      success: true, 
      message: 'Το μήνυμά σας στάλθηκε με επιτυχία!' 
    })
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ 
      error: 'Failed to submit contact form' 
    }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  // This would be protected by authentication in production
  try {
    const result = await query('SELECT * FROM contact_submissions ORDER BY date DESC')
    return NextResponse.json(result.rows)
  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Failed to fetch contact submissions' }, { status: 500 })
  }
}
