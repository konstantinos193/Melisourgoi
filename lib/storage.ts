import { put } from '@vercel/blob'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export async function uploadImage(file: File): Promise<{ url: string; filename: string }> {
  const isProduction = process.env.NODE_ENV === 'production'
  
  // Validate file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP images are allowed.')
  }

  // Validate file size (5MB max)
  const maxSize = 5 * 1024 * 1024 // 5MB
  if (file.size > maxSize) {
    throw new Error('File too large. Maximum size is 5MB.')
  }

  // Generate unique filename
  const timestamp = Date.now()
  const randomString = Math.random().toString(36).substring(2, 15)
  const fileExtension = file.name.split('.').pop()
  const filename = `${timestamp}-${randomString}.${fileExtension}`

  if (isProduction && process.env.BLOB_READ_WRITE_TOKEN) {
    // Production: Use Vercel Blob
    const blob = await put(`news/${filename}`, file, {
      access: 'public',
      token: process.env.BLOB_READ_WRITE_TOKEN,
    })
    
    return {
      url: blob.url,
      filename: blob.pathname
    }
  } else {
    // Development: Use local storage
    const uploadsDir = join(process.cwd(), 'public', 'uploads', 'news')
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const filepath = join(uploadsDir, filename)
    await writeFile(filepath, buffer)

    return {
      url: `/uploads/news/${filename}`,
      filename
    }
  }
}
