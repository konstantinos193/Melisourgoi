const { PrismaClient } = require('@prisma/client');

async function testConnection() {
  let prisma;
  try {
    console.log('Testing database connection...');
    
    // Create new Prisma client instance
    prisma = new PrismaClient({
      datasources: {
        db: {
          url: process.env.DATABASE_URL
        }
      }
    });
    
    // Test basic connection
    await prisma.$connect();
    console.log('✅ Database connected successfully');
    
    // Count posts
    const postCount = await prisma.post.count();
    console.log(`📊 Found ${postCount} posts in database`);
    
    // Get first few posts
    const posts = await prisma.post.findMany({
      take: 3,
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    console.log('📝 Sample posts:');
    posts.forEach((post, index) => {
      console.log(`  ${index + 1}. ${post.title} (${post.published ? 'Published' : 'Draft'})`);
    });
    
    // Test published filter
    const publishedCount = await prisma.post.count({
      where: { published: true }
    });
    console.log(`📊 Published posts: ${publishedCount}`);
    
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('Full error:', error);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
}

testConnection();
