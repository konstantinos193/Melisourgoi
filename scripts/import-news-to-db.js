const fs = require('fs');
const path = require('path');
const { PrismaClient } = require('@prisma/client');

// Initialize Prisma client
const prisma = new PrismaClient();

// Configuration
const MIGRATED_DATA_PATH = path.join(__dirname, '../migrated-news/smart-news-content.json');

// Helper function to create a proper slug from title
function createSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .replace(/^-|-$/g, '') // Remove leading/trailing hyphens
    .trim() || `post-${Date.now()}`;
}

// Helper function to parse date
function parseDate(dateString) {
  if (!dateString) return new Date();
  
  // Handle Greek date formats: DD/MM/YYYY, DD-MM-YYYY
  const cleanDate = dateString.replace(/[^\d\/\-]/g, '');
  const parts = cleanDate.split(/[\/\-]/);
  
  if (parts.length === 3) {
    const [day, month, year] = parts.map(p => parseInt(p, 10));
    if (day && month && year) {
      const date = new Date(year, month - 1, day);
      if (!isNaN(date.getTime())) {
        return date;
      }
    }
  }
  
  return new Date();
}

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

// Helper function to clean HTML content
function cleanContent(content) {
  if (!content) return '';
  
  // Remove navigation and other unwanted elements
  let cleaned = content.replace(/<div class="navigation[^>]*>.*?<\/div>/gs, '');
  cleaned = cleaned.replace(/<div[^>]*class="[^"]*navigation[^"]*"[^>]*>.*?<\/div>/gs, '');
  
  // Remove empty divs and excessive whitespace
  cleaned = cleaned.replace(/<div[^>]*>\s*<\/div>/g, '');
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  // If content is too short or just navigation, create a placeholder
  if (cleaned.length < 50) {
    cleaned = '<p>Αυτό το άρθρο έχει μεταφερθεί από την παλιά ιστοσελίδα. Το πλήρες περιεχόμενο θα είναι διαθέσιμο σύντομα.</p>';
  }
  
  return cleaned;
}

// Helper function to create excerpt
function createExcerpt(content, title) {
  // Try to extract text from HTML
  const textContent = content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  
  if (textContent.length > 100) {
    return textContent.substring(0, 200) + '...';
  }
  
  // Fallback to title-based excerpt
  return `Ανακοίνωση για: ${title}`;
}

// Main import function
async function importNewsToDatabase() {
  console.log('Starting news import to database...');
  
  try {
    // Read migrated data
    const rawData = fs.readFileSync(MIGRATED_DATA_PATH, 'utf8');
    const articles = JSON.parse(rawData);
    
    console.log(`Found ${articles.length} articles to import`);
    
    // Find or create an admin user
    let adminUser = await prisma.user.findFirst({
      where: { role: 'ADMIN' }
    });
    
    if (!adminUser) {
      console.log('Creating admin user for import...');
      adminUser = await prisma.user.create({
        data: {
          email: 'admin@melissourgoi.gr',
          name: 'System Admin',
          password: 'temp-password-change-me', // This should be changed
          role: 'ADMIN'
        }
      });
      console.log('Created admin user:', adminUser.id);
    }
    
    let successCount = 0;
    let errorCount = 0;
    
    // Import each article
    for (const article of articles) {
      try {
        // Check if article with same slug already exists
        const existing = await prisma.post.findUnique({
          where: { slug: createSlug(article.title) }
        });
        
        if (existing) {
          console.log(`Skipping existing article: ${article.title}`);
          continue;
        }
        
        // Prepare article data
        const postData = {
          title: article.title || 'Untitled Article',
          slug: createSlug(article.title),
          content: cleanContent(article.content),
          excerpt: article.excerpt || createExcerpt(article.content, article.title),
          category: mapGreekCategoryToEnglish(article.category),
          tags: [], // Empty tags array for PostgreSQL
          published: article.published || false,
          featured: false,
          publishedAt: parseDate(article.date),
          authorId: adminUser.id,
          image: article.featuredImage
        };
        
        // Create the post
        const createdPost = await prisma.post.create({
          data: postData
        });
        
        console.log(`✓ Imported: ${article.title}`);
        successCount++;
        
      } catch (error) {
        console.error(`✗ Failed to import "${article.title}":`, error.message);
        errorCount++;
      }
    }
    
    console.log(`\nImport completed!`);
    console.log(`✓ Successfully imported: ${successCount} articles`);
    console.log(`✗ Failed to import: ${errorCount} articles`);
    
    return { successCount, errorCount };
    
  } catch (error) {
    console.error('Import failed:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run the import
if (require.main === module) {
  importNewsToDatabase()
    .then(() => {
      console.log('Import completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Import failed:', error);
      process.exit(1);
    });
}

module.exports = { importNewsToDatabase };
