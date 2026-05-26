const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function clearAndImportAll() {
  try {
    console.log('🗑️  Clearing existing posts...');
    
    // Delete all existing posts
    const deleteResult = await prisma.post.deleteMany({});
    console.log(`✅ Deleted ${deleteResult.count} existing posts`);
    
    // Read the smart-extracted data
    const dataPath = path.join(__dirname, '../migrated-news/smart-news-content.json');
    const rawData = fs.readFileSync(dataPath, 'utf8');
    const articles = JSON.parse(rawData);
    
    console.log(`📖 Found ${articles.length} articles to import`);
    
    // Find or create admin user
    let adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });
    
    if (!adminUser) {
      console.log('👤 Creating admin user...');
      adminUser = await prisma.user.create({
        data: {
          email: 'admin@melissourgoi.dev',
          name: 'System Admin',
          password: 'admin123', // This should be changed
          role: 'ADMIN'
        }
      });
    }
    
    console.log(`📝 Importing ${articles.length} articles...`);
    
    let successCount = 0;
    let errorCount = 0;
    
    // Helper function to map Greek categories to English enum values
    function mapGreekCategoryToEnglish(greekCategory) {
      const categoryMap = {
        'ΝΕΑ': 'NEWS',
        'ΕΚΔΗΛΩΣΕΙΣ': 'EVENTS',
        'ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ': 'ACTIVITIES',
        'ΑΝΑΚΟΙΝΩΣΕΙΣ': 'ANNOUNCEMENTS'
      };
      return categoryMap[greekCategory] || 'NEWS';
    }
    
    // Helper function to create a proper slug from title
    function createSlug(title) {
      return title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .trim() || `post-${Date.now()}`;
    }
    
    // Import each article
    for (const article of articles) {
      try {
        const postData = {
          title: article.title || 'Untitled Article',
          slug: createSlug(article.title),
          content: article.content || '<p>Content migrated from old website</p>',
          excerpt: article.excerpt || article.title,
          category: mapGreekCategoryToEnglish(article.category),
          tags: [],
          published: true, // Publish all articles
          featured: false,
          publishedAt: article.publishedAt || new Date(),
          authorId: adminUser.id,
          image: article.featuredImage
        };
        
        await prisma.post.create({
          data: postData
        });
        
        console.log(`✓ Imported: ${article.title}`);
        successCount++;
        
      } catch (error) {
        console.error(`✗ Failed to import "${article.title}":`, error.message);
        errorCount++;
      }
    }
    
    console.log(`\n🎉 Import completed!`);
    console.log(`✅ Successfully imported: ${successCount} articles`);
    console.log(`❌ Failed to import: ${errorCount} articles`);
    
    // Verify final count
    const finalCount = await prisma.post.count();
    console.log(`📊 Total articles in database: ${finalCount}`);
    
  } catch (error) {
    console.error('❌ Import failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

clearAndImportAll();
