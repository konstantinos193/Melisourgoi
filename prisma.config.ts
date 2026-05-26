import { defineConfig } from 'prisma/config'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://neondb_owner:npg_NYxv06rdtFUo@ep-raspy-flower-al45rcso-pooler.c-3.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: { rejectUnauthorized: false },
})

export default defineConfig({
  earlyAccess: true,
  datasource: {
    adapter: new PrismaPg(pool),
    url: DATABASE_URL,
  },
})
