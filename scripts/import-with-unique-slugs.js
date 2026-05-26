const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function importWithUniqueSlugs() {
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
          password: 'admin123',
          role: 'ADMIN'
        }
      });
    }
    
    console.log(`📝 Importing ${articles.length} articles with unique slugs...`);
    
    let successCount = 0;
    let errorCount = 0;
    const usedSlugs = new Set();
    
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
    
    // Helper function to create a unique slug from title
    function createUniqueSlug(title, index) {
      let baseSlug = title
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
        .trim();
      
      if (!baseSlug) {
        baseSlug = `post-${Date.now()}-${index}`;
      }
      
      let uniqueSlug = baseSlug;
      let counter = 1;
      
      while (usedSlugs.has(uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter++;
      }
      
      usedSlugs.add(uniqueSlug);
      return uniqueSlug;
    }
    
    // Import each article
    for (let i = 0; i < articles.length; i++) {
      const article = articles[i];
      
      try {
        const postData = {
          title: article.title || 'Untitled Article',
          slug: createUniqueSlug(article.title, i),
          content: article.content || '<p>Content migrated from old website</p>',
          excerpt: article.excerpt || article.title,
          category: mapGreekCategoryToEnglish(article.category),
          tags: [],
          published: true,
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
    
    // Show some sample articles
    const samplePosts = await prisma.post.findMany({
      take: 5,
      select: {
        title: true,
        slug: true,
        category: true,
        publishedAt: true
      },
      orderBy: { publishedAt: 'desc' }
    });
    
    console.log('\n📝 Sample imported articles:');
    samplePosts.forEach((post, index) => {
      console.log(`  ${index + 1}. ${post.title} (${post.slug})`);
    });
    
  } catch (error) {
    console.error('❌ Import failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

importWithUniqueSlugs();
