const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

async function purgeBlobAndReseed() {
  try {
    console.log('🧹 Purging Vercel Blob and reseeding...');
    
    // Load environment variables
    const envPath = path.join(__dirname, '../.env.local');
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      envContent.split('\n').forEach(line => {
        const [key, ...values] = line.split('=');
        if (key && values.length > 0) {
          process.env[key] = values.join('=').replace(/"/g, '');
        }
      });
    }
    
    // Import @vercel/blob
    const { list, del } = require('@vercel/blob');
    
    // List all blobs
    console.log('📋 Listing all blobs...');
    const blobs = await list();
    console.log(`Found ${blobs.blobs.length} blobs to delete`);
    
    // Delete all existing blobs
    for (const blob of blobs.blobs) {
      try {
        await del(blob.url);
        console.log(`🗑️ Deleted: ${blob.pathname}`);
      } catch (error) {
        console.log(`⚠️ Could not delete ${blob.pathname}: ${error.message}`);
      }
    }
    
    console.log('✅ Blob storage purged');
    
    // Reset database URLs back to local paths
    console.log('🔄 Resetting database URLs to local paths...');
    
    const posts = await prisma.post.findMany({
      select: { id: true, content: true, image: true, title: true }
    });
    
    let resetCount = 0;
    
    for (const post of posts) {
      let updated = false;
      let newContent = post.content;
      let newImage = post.image;
      
      // Replace blob URLs back to local paths
      newContent = newContent.replace(/https:\/\/qazcuq5hnjxmhgy8\.public\.blob\.vercel-storage\.com\/images\/([^"'\s)]+\.(jpg|jpeg|png|webp))/g, '/images/$1');
      
      // Update featured image if needed
      if (newImage && newImage.includes('blob.vercel-storage.com')) {
        const filename = newImage.split('/').pop();
        newImage = `/images/${filename}`;
        updated = true;
      }
      
      // Update post if changes were made
      if (updated || newContent !== post.content) {
        await prisma.post.update({
          where: { id: post.id },
          data: {
            content: newContent,
            image: newImage
          }
        });
        console.log(`🔄 Reset: ${post.title}`);
        resetCount++;
      }
    }
    
    console.log(`✅ Reset ${resetCount} posts to local image paths`);
    console.log('🎯 Ready for clean re-upload!');
    
  } catch (error) {
    console.error('❌ Purge failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

purgeBlobAndReseed();
