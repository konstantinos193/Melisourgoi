const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function updateDatabaseUrls() {
  try {
    console.log('🔄 Updating database with Vercel Blob URLs...');
    
    // Base URL for Vercel Blob
    const blobBaseUrl = 'https://qazcuq5hnjxmhgy8.public.blob.vercel-storage.com/images/';
    
    // Get all posts
    const posts = await prisma.post.findMany({
      select: { id: true, content: true, image: true, title: true }
    });
    
    console.log(`📊 Found ${posts.length} posts to update`);
    
    let updateCount = 0;
    
    for (const post of posts) {
      let updated = false;
      let newContent = post.content;
      let newImage = post.image;
      
      // Replace all /images/filename with blob URLs in content
      newContent = newContent.replace(/\/images\/([^"'\s)]+\.(jpg|jpeg|png|webp))/g, (match, filename) => {
        updated = true;
        return blobBaseUrl + filename;
      });
      
      // Update featured image if needed
      if (newImage && newImage.startsWith('/images/')) {
        const filename = newImage.replace('/images/', '');
        newImage = blobBaseUrl + filename;
        updated = true;
      }
      
      // Update post if changes were made
      if (updated) {
        await prisma.post.update({
          where: { id: post.id },
          data: {
            content: newContent,
            image: newImage
          }
        });
        console.log(`✅ Updated: ${post.title}`);
        updateCount++;
      }
    }
    
    console.log(`\n🎉 Successfully updated ${updateCount} posts with Vercel Blob URLs`);
    console.log('🚀 Your news is now ready for Vercel deployment!');
    
  } catch (error) {
    console.error('❌ Update failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

updateDatabaseUrls();
