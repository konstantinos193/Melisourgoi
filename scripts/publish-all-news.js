const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function publishAllNews() {
  try {
    console.log('Publishing all news articles...');
    
    const result = await prisma.post.updateMany({
      where: {
        published: false
      },
      data: {
        published: true,
        publishedAt: new Date()
      }
    });
    
    console.log(`✅ Published ${result.count} articles`);
    
    // Verify the update
    const totalPosts = await prisma.post.count();
    const publishedPosts = await prisma.post.count({ where: { published: true } });
    
    console.log(`📊 Total posts: ${totalPosts}`);
    console.log(`📊 Published posts: ${publishedPosts}`);
    
  } catch (error) {
    console.error('Error publishing articles:', error);
  } finally {
    await prisma.$disconnect();
  }
}

publishAllNews();
