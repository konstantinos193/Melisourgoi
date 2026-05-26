import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST() {
  try {
    // Check if admin user already exists
    const existingAdmin = await prisma.user.findFirst({
      where: { email: 'admin@melissourgoi.dev' }
    })

    if (existingAdmin) {
      return NextResponse.json({ 
        success: true, 
        message: 'Admin user already exists' 
      })
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12)
    
    const admin = await prisma.user.create({
      data: {
        email: 'admin@melissourgoi.dev',
        name: 'Admin User',
        password: hashedPassword,
        role: 'ADMIN'
      }
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Admin user created successfully',
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    })
  } catch (error) {
    console.error('Error creating admin user:', error)
    return NextResponse.json({ 
      error: 'Failed to create admin user' 
    }, { status: 500 })
  }
}
