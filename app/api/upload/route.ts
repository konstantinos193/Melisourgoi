import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const filename = searchParams.get('filename')

    if (!filename) {
      return NextResponse.json({ error: 'Filename is required' }, { status: 400 })
    }

    // Validate file type from filename
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
    const fileExtension = filename.toLowerCase().substring(filename.lastIndexOf('.'))
    if (!allowedExtensions.includes(fileExtension)) {
      return NextResponse.json({ 
        error: 'Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.' 
      }, { status: 400 })
    }

    // Check if we're in development or production
    const isProduction = process.env.NODE_ENV === 'production' && process.env.BLOB_READ_WRITE_TOKEN

    if (isProduction) {
      // Production: Use Vercel Blob
      try {
        const { put } = await import('@vercel/blob')
        const body = await request.arrayBuffer()
        const blob = await put(`news/${filename}`, body, {
          access: 'public',
        })

        return NextResponse.json({
          success: true,
          url: blob.url,
          filename: blob.pathname,
          uploadedAt: new Date().toISOString(),
        })
      } catch (blobError) {
        console.error('Vercel Blob error:', blobError)
        // Fallback to local storage if blob fails
      }
    }

    // Development: Use local storage
    const uploadsDir = join(process.cwd(), 'public', 'uploads', 'news')
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }

    // Generate unique filename
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 15)
    const uniqueFilename = `${timestamp}-${randomString}-${filename}`

    const buffer = Buffer.from(await request.arrayBuffer())
    const filepath = join(uploadsDir, uniqueFilename)
    await writeFile(filepath, buffer)

    const publicUrl = `/uploads/news/${uniqueFilename}`

    return NextResponse.json({
      success: true,
      url: publicUrl,
      filename: uniqueFilename,
      uploadedAt: new Date().toISOString(),
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json({ 
      error: 'Failed to upload file' 
    }, { status: 500 })
  }
}
