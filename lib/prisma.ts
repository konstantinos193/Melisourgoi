// Mock PrismaClient for build compatibility
export class PrismaClient {
  user: any
  constructor() {
    this.user = {
      findUnique: async () => null,
      findMany: async () => [],
      create: async () => null,
      update: async () => null,
      delete: async () => null,
    }
  }
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
