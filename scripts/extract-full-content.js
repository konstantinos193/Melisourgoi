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

// Extract full content from a single article page
async function extractFullArticleContent(article) {
  console.log(`Extracting FULL content for: ${article.title}`);
  
  try {
    const html = await getPageContent(article.url);
    const dom = new JSDOM(html);
    const document = dom.window.document;
    
    // Initialize variables
    const downloadedImages = [];
    
    // Extract title
    const titleElement = document.querySelector('h1, .entry-title, .post-title, .page-title');
    const title = titleElement ? titleElement.textContent.trim() : article.title;
    
    // Extract content - try multiple selectors
    const contentSelectors = [
      '.entry-content',
      '.post-content', 
      '.content',
      'article',
      '.post-body',
      '.entry-body',
      '.main-content',
      '#content',
      '.post-entry',
      '.art-postcontent'
    ];
    
    let content = '';
    let contentElement = null;
    
    for (const selector of contentSelectors) {
      contentElement = document.querySelector(selector);
      if (contentElement) {
        console.log(`Found content with selector: ${selector}`);
        break;
      }
    }
    
    if (contentElement) {
      // Remove navigation elements
      const navElements = contentElement.querySelectorAll('.navigation, .nav, .pagination, .breadcrumb');
      navElements.forEach(nav => nav.remove());
      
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
    } else {
      console.warn(`No content found for: ${article.title}`);
      // Try to extract any text content as fallback
      const bodyText = document.body.textContent || '';
      content = `<p>${bodyText.substring(0, 500)}...</p>`;
    }
    
    // Extract excerpt
    let excerpt = '';
    const excerptSelectors = [
      '.entry-excerpt',
      '.post-excerpt', 
      '.excerpt',
      'meta[name="description"]'
    ];
    
    for (const selector of excerptSelectors) {
      const excerptElement = document.querySelector(selector);
      if (excerptElement) {
        excerpt = excerptElement.getAttribute('content') || excerptElement.textContent.trim();
        break;
      }
    }
    
    // Fallback: use first paragraph
    if (!excerpt && contentElement) {
      const firstParagraph = contentElement.querySelector('p');
      if (firstParagraph) {
        excerpt = firstParagraph.textContent.trim().substring(0, 200) + '...';
      }
    }
    
    // Extract featured image
    let featuredImage = null;
    const featuredSelectors = [
      '.featured-image img',
      '.post-thumbnail img', 
      '.entry-image img',
      '.attachment-post-thumbnail'
    ];
    
    for (const selector of featuredSelectors) {
      const featuredImgElement = document.querySelector(selector);
      if (featuredImgElement) {
        const src = featuredImgElement.getAttribute('src');
        if (src && (src.startsWith('http') || src.startsWith('/'))) {
          const fullUrl = src.startsWith('http') ? src : BASE_URL + src;
          const imgName = `featured-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.jpg`;
          
          try {
            await downloadImage(fullUrl, imgName);
            featuredImage = `/images/${imgName}`;
            break;
          } catch (error) {
            console.warn(`Failed to download featured image: ${fullUrl}`, error.message);
          }
        }
      }
    }
    
    // Determine category
    let category = 'ΝΕΑ';
    const titleLower = title.toLowerCase();
    if (titleLower.includes('εκδρομή') || titleLower.includes('ταξίδι')) {
      category = 'ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ';
    } else if (titleLower.includes('χορός') || titleLower.includes('συναυλία') || titleLower.includes('φεστιβάλ')) {
      category = 'ΕΚΔΗΛΩΣΕΙΣ';
    } else if (titleLower.includes('ανακοίνωση') || titleLower.includes('εκλογές')) {
      category = 'ΑΝΑΚΟΙΝΩΣΕΙΣ';
    }
    
    // Parse date
    let publishedAt = new Date();
    if (article.date) {
      const dateParts = article.date.split(/[\/\-]/);
      if (dateParts.length === 3) {
        const [day, month, year] = dateParts.map(p => parseInt(p, 10));
        if (day && month && year) {
          publishedAt = new Date(year, month - 1, day);
        }
      }
    }
    
    return {
      title,
      slug: title.toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim() || `post-${Date.now()}`,
      content,
      excerpt,
      category,
      date: article.date,
      featuredImage,
      images: downloadedImages || [],
      published: true,
      publishedAt
    };
  } catch (error) {
    console.error(`Error extracting content for ${article.title}:`, error);
    return null;
  }
}

// Extract article list from main news page
async function extractArticleList() {
  console.log('Extracting article list from:', NEWS_PAGE_URL);
  
  try {
    const html = await getPageContent('http://www.melissourgoi.gr/?page_id=3620');
    const dom = new JSDOM(html);
    const document = dom.window.document;
    
    const articles = [];
    
    // Find all article links using multiple selectors
    const linkSelectors = [
      'h5 a',
      'h2 a', 
      'h3 a',
      '.post-title a',
      '.entry-title a',
      'a[href*="?p="]'
    ];
    
    const foundLinks = new Set();
    
    for (const selector of linkSelectors) {
      const elements = document.querySelectorAll(selector);
      for (const element of elements) {
        const link = element.getAttribute('href');
        const title = element.textContent.trim();
        
        if (link && title && link.includes('melissourgoi.gr') && link.includes('?p=')) {
          const fullUrl = link.startsWith('http') ? link : BASE_URL + link;
          
          if (!foundLinks.has(fullUrl)) {
            foundLinks.add(fullUrl);
            
            // Extract date from surrounding text
            let date = null;
            const parent = element.closest('h5, h2, h3, .post, .entry, article');
            if (parent) {
              const dateText = parent.textContent.match(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}/);
              if (dateText) {
                date = dateText[0];
              }
            }
            
            articles.push({
              title,
              url: fullUrl,
              date
            });
          }
        }
      }
    }
    
    console.log(`Found ${articles.length} unique articles`);
    return articles;
  } catch (error) {
    console.error('Error extracting article list:', error);
    return [];
  }
}

// Main extraction function
async function extractAllContent() {
  console.log('Starting full content extraction...');
  
  // Get article list
  const articles = await extractArticleList();
  
  if (articles.length === 0) {
    console.error('No articles found!');
    return;
  }
  
  // Extract full content for each article
  const extractedArticles = [];
  
  for (let i = 0; i < articles.length; i++) {
    const article = articles[i];
    console.log(`Processing article ${i + 1}/${articles.length}: ${article.title}`);
    
    const fullContent = await extractFullArticleContent(article);
    if (fullContent) {
      extractedArticles.push(fullContent);
    }
    
    // Add delay to avoid overwhelming the server
    await new Promise(resolve => setTimeout(resolve, 2000));
  }
  
  // Save extracted data
  const outputPath = path.join(OUTPUT_DIR, 'full-news-content.json');
  fs.writeFileSync(outputPath, JSON.stringify(extractedArticles, null, 2));
  
  console.log(`\nExtraction complete!`);
  console.log(`Extracted ${extractedArticles.length} articles with full content`);
  console.log(`Data saved to: ${outputPath}`);
  console.log(`Images saved to: ${IMAGES_DIR}`);
  
  return extractedArticles;
}

// Run the extraction
if (require.main === module) {
  extractAllContent()
    .then(() => {
      console.log('Full content extraction completed!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Extraction failed:', error);
      process.exit(1);
    });
}

module.exports = { extractAllContent, extractFullArticleContent };
