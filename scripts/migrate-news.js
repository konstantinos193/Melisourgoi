const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const { JSDOM } = require('jsdom');

// Configuration
const BASE_URL = 'http://www.melissourgoi.gr';
const NEWS_PAGE_URL = 'http://www.melissourgoi.gr/?page_id=3620';
const OUTPUT_DIR = path.join(__dirname, '../migrated-news');
const IMAGES_DIR = path.join(OUTPUT_DIR, 'images');

// Create directories if they don't exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
if (!fs.existsSync(IMAGES_DIR)) {
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
}

// Helper function to download an image
function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(path.join(IMAGES_DIR, filename));
    
    protocol.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve(filename);
      });
    }).on('error', (err) => {
      fs.unlink(filename, () => reject(err));
      reject(err);
    });
  });
}

// Helper function to get page content
function getPageContent(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    
    protocol.get(url, (response) => {
      let data = '';
      response.on('data', (chunk) => data += chunk);
      response.on('end', () => resolve(data));
    }).on('error', (err) => reject(err));
  });
}

// Extract news articles from the main news page
async function extractNewsArticles() {
  console.log('Extracting news articles from:', NEWS_PAGE_URL);
  
  try {
    const html = await getPageContent(NEWS_PAGE_URL);
    const dom = new JSDOM(html);
    const document = dom.window.document;
    
    // Find all news article links
    const articles = [];
    const articleElements = document.querySelectorAll('h5 a, h2 a, h3 a, .post-title a');
    
    for (const element of articleElements) {
      const link = element.getAttribute('href');
      const title = element.textContent.trim();
      
      if (link && title && link.includes('melissourgoi.gr')) {
        // Extract date from the surrounding text
        let date = null;
        const parent = element.closest('h5, h2, h3, .post, .entry');
        if (parent) {
          const dateText = parent.textContent.match(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/);
          if (dateText) {
            date = dateText[0];
          }
        }
        
        articles.push({
          title,
          url: link,
          date,
          slug: title.toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .trim()
        });
      }
    }
    
    console.log(`Found ${articles.length} news articles`);
    return articles;
  } catch (error) {
    console.error('Error extracting news articles:', error);
    return [];
  }
}

// Extract full content and images from a single article
async function extractArticleContent(article) {
  console.log(`Extracting content for: ${article.title}`);
  
  try {
    const html = await getPageContent(article.url);
    const dom = new JSDOM(html);
    const document = dom.window.document;
    
    // Extract title
    const titleElement = document.querySelector('h1, .entry-title, .post-title');
    const title = titleElement ? titleElement.textContent.trim() : article.title;
    
    // Extract content
    const contentElement = document.querySelector('.entry-content, .post-content, .content, article');
    let content = '';
    const downloadedImages = [];
    
    if (contentElement) {
      // Process images in content
      const images = contentElement.querySelectorAll('img');
      
      for (const img of images) {
        const src = img.getAttribute('src');
        if (src && (src.startsWith('http') || src.startsWith('/'))) {
          const fullUrl = src.startsWith('http') ? src : BASE_URL + src;
          const imgName = `img-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.jpg`;
          
          try {
            await downloadImage(fullUrl, imgName);
            downloadedImages.push({
              originalUrl: fullUrl,
              localPath: `/images/${imgName}`,
              alt: img.getAttribute('alt') || '',
              caption: img.getAttribute('title') || ''
            });
            
            // Update img src to local path
            img.setAttribute('src', `/images/${imgName}`);
          } catch (error) {
            console.warn(`Failed to download image: ${fullUrl}`, error.message);
          }
        }
      }
      
      content = contentElement.innerHTML;
    }
    
    // Extract excerpt (first paragraph or meta description)
    let excerpt = '';
    const excerptElement = document.querySelector('.entry-excerpt, .post-excerpt, meta[name="description"]');
    if (excerptElement) {
      excerpt = excerptElement.getAttribute('content') || excerptElement.textContent.trim();
    } else if (contentElement) {
      const firstParagraph = contentElement.querySelector('p');
      if (firstParagraph) {
        excerpt = firstParagraph.textContent.trim().substring(0, 200) + '...';
      }
    }
    
    // Extract featured image
    let featuredImage = null;
    const featuredImgElement = document.querySelector('.featured-image img, .post-thumbnail img, .entry-image img');
    if (featuredImgElement) {
      const src = featuredImgElement.getAttribute('src');
      if (src && (src.startsWith('http') || src.startsWith('/'))) {
        const fullUrl = src.startsWith('http') ? src : BASE_URL + src;
        const imgName = `featured-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.jpg`;
        
        try {
          await downloadImage(fullUrl, imgName);
          featuredImage = `/images/${imgName}`;
        } catch (error) {
          console.warn(`Failed to download featured image: ${fullUrl}`, error.message);
        }
      }
    }
    
    // Determine category based on title/content
    let category = 'ΝΕΑ';
    const titleLower = title.toLowerCase();
    if (titleLower.includes('εκδρομή') || titleLower.includes('ταξίδι')) {
      category = 'ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ';
    } else if (titleLower.includes('χορός') || titleLower.includes('συναυλία') || titleLower.includes('φεστιβάλ')) {
      category = 'ΕΚΔΗΛΩΣΕΙΣ';
    } else if (titleLower.includes('ανακοίνωση') || titleLower.includes('εκλογές')) {
      category = 'ΑΝΑΚΟΙΝΩΣΕΙΣ';
    }
    
    return {
      title,
      slug: article.slug,
      content,
      excerpt,
      category,
      date: article.date,
      featuredImage,
      images: downloadedImages,
      published: true,
      publishedAt: article.date ? new Date(article.date) : new Date()
    };
  } catch (error) {
    console.error(`Error extracting content for ${article.title}:`, error);
    return null;
  }
}

// Main migration function
async function migrateNews() {
  console.log('Starting news migration...');
  
  // Extract article list
  const articles = await extractNewsArticles();
  
  // Extract content for each article
  const migratedArticles = [];
  for (const article of articles) {
    const content = await extractArticleContent(article);
    if (content) {
      migratedArticles.push(content);
    }
    
    // Add delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  // Save migrated data
  const outputPath = path.join(OUTPUT_DIR, 'migrated-news.json');
  fs.writeFileSync(outputPath, JSON.stringify(migratedArticles, null, 2));
  
  console.log(`Migration complete! Migrated ${migratedArticles.length} articles.`);
  console.log(`Data saved to: ${outputPath}`);
  console.log(`Images saved to: ${IMAGES_DIR}`);
  
  // Generate SQL insert statements
  const sqlStatements = generateSQL(migratedArticles);
  const sqlPath = path.join(OUTPUT_DIR, 'insert-statements.sql');
  fs.writeFileSync(sqlPath, sqlStatements);
  
  console.log(`SQL statements saved to: ${sqlPath}`);
  
  return migratedArticles;
}

// Generate SQL insert statements
function generateSQL(articles) {
  let sql = '-- Insert statements for migrated news articles\n\n';
  
  // First, insert images
  sql += '-- Insert images\n';
  articles.forEach(article => {
    if (article.images && article.images.length > 0) {
      article.images.forEach(img => {
        sql += `INSERT INTO "Image" (id, url, alt, caption, "createdAt", "updatedAt") 
VALUES ('img-${Date.now()}-${Math.random().toString(36).substr(2, 9)}', '${img.localPath}', '${img.alt.replace(/'/g, "''")}', '${img.caption.replace(/'/g, "''")}', NOW(), NOW());\n`;
      });
    }
  });
  
  sql += '\n-- Insert posts\n';
  articles.forEach((article, index) => {
    const postId = `post-${Date.now()}-${index}`;
    const authorId = 'admin-user-id'; // Replace with actual admin user ID
    
    // Handle invalid dates
    let publishedAt = 'NOW()';
    if (article.publishedAt && article.publishedAt instanceof Date && !isNaN(article.publishedAt.getTime())) {
      publishedAt = `'${article.publishedAt.toISOString()}'`;
    }
    
    sql += `INSERT INTO "Post" (id, title, slug, content, excerpt, category, tags, published, featured, "publishedAt", "createdAt", "updatedAt", "authorId", "image") 
VALUES ('${postId}', '${article.title.replace(/'/g, "''")}', '${article.slug}', '${article.content.replace(/'/g, "''")}', '${article.excerpt.replace(/'/g, "''")}', '${article.category}', '{}', ${article.published}, false, ${publishedAt}, NOW(), NOW(), '${authorId}', ${article.featuredImage ? `'${article.featuredImage}'` : 'NULL'});\n`;
  });
  
  return sql;
}

// Run the migration
if (require.main === module) {
  migrateNews()
    .then(() => {
      console.log('Migration completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}

module.exports = { migrateNews, extractNewsArticles, extractArticleContent };
