// Simple file-based auth for demo purposes
// In production, replace with proper database auth

export interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'EDITOR' | 'USER'
}

export const users: User[] = [
  {
    id: '1',
    email: 'admin@melissourgoi.dev',
    name: 'Admin',
    role: 'ADMIN'
  }
]

export const passwordHashes: Record<string, string> = {
  'admin@melissourgoi.dev': '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.s5uO9G' // "admin123"
}

export async function verifyPassword(email: string, password: string): Promise<User | null> {
  const user = users.find(u => u.email === email)
  if (!user) return null
  
  // For demo, we'll use simple string comparison
  // In production, use bcrypt.compare()
  if (password === 'admin123' && email === 'admin@melissourgoi.dev') {
    return user
  }
  
  return null
}
