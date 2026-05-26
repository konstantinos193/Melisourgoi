const { Client } = require('pg');
const bcrypt = require('bcryptjs');
const { randomBytes } = require('crypto');

const DATABASE_URL = "postgresql://neondb_owner:npg_NYxv06rdtFUo@ep-raspy-flower-al45rcso-pooler.c-3.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const users = [
  {
    email: 'admin@melissourgoi.gr',
    name: 'Μελισσουργοί Admin',
    password: 'Melisourgoi2026',
    role: 'ADMIN',
  },
  {
    email: 'konstantinosblavakis@gmail.com',
    name: 'Konstantinos Blavakis',
    password: 'Kk.25102002?',
    role: 'ADMIN',
  },
];

function cuid() {
  return 'c' + randomBytes(16).toString('hex');
}

async function createUsers() {
  const client = new Client({ connectionString: DATABASE_URL, ssl: { rejectUnauthorized: false } });
  await client.connect();

  try {
    for (const user of users) {
      const check = await client.query('SELECT id FROM "User" WHERE email = $1', [user.email]);
      if (check.rows.length > 0) {
        console.log(`⚠️  Already exists: ${user.email} — skipping`);
        continue;
      }

      const hashed = await bcrypt.hash(user.password, 12);
      const id = cuid();
      const now = new Date().toISOString();

      await client.query(
        `INSERT INTO "User" (id, email, name, password, role, "createdAt", "updatedAt")
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [id, user.email, user.name, hashed, user.role, now, now]
      );

      console.log(`✅ Created ${user.role}: ${user.email}`);
    }
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await client.end();
  }
}

createUsers();
