const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

function getContentType(filename) {
  const ext = path.extname(filename).toLowerCase();
  switch (ext) {
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.webp':
      return 'image/webp';
    default:
      return 'image/jpeg';
  }
}

async function reuploadImages() {
  try {
    console.log('🚀 Re-uploading images to Vercel Blob...');
    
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
    const { put } = require('@vercel/blob');
    
    const imagesDir = path.join(__dirname, '../public/images');
    const imageFiles = fs.readdirSync(imagesDir).filter(file => 
      file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png') || file.endsWith('.webp')
    );
    
    console.log(`📁 Found ${imageFiles.length} images to upload`);
    
    let uploadCount = 0;
    let errorCount = 0;
    const uploadResults = new Map();
    
    // Upload images in smaller batches
    for (let i = 0; i < imageFiles.length; i++) {
      const file = imageFiles[i];
      const filePath = path.join(imagesDir, file);
      
      try {
        // Read file
        const fileBuffer = fs.readFileSync(filePath);
        
        // Upload to Vercel Blob with correct content type
        const blob = await put(`images/${file}`, fileBuffer, {
          access: 'public',
          contentType: getContentType(file)
        });
        
        uploadResults.set(file, blob.url);
        console.log(`✅ Uploaded: ${file} -> ${blob.url}`);
        uploadCount++;
        
        // Add delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 50));
        
      } catch (error) {
        console.error(`❌ Failed to upload ${file}:`, error.message);
        errorCount++;
      }
    }
    
    console.log(`\n📊 Upload Results:`);
    console.log(`✅ Successfully uploaded: ${uploadCount} images`);
    console.log(`❌ Failed uploads: ${errorCount} images`);
    
    // Update database with new URLs
    if (uploadCount > 0) {
      console.log('\n🔄 Updating database with new image URLs...');
      
      // Get all posts
      const posts = await prisma.post.findMany({
        select: { id: true, content: true, image: true, title: true }
      });
      
      let updateCount = 0;
      
      for (const post of posts) {
        let updated = false;
        let newContent = post.content;
        let newImage = post.image;
        
        // Replace local image paths with blob URLs in content
        for (const [filename, blobUrl] of uploadResults) {
          // Replace /images/filename with blob URL
          const localPath = `/images/${filename}`;
          if (newContent.includes(localPath)) {
            newContent = newContent.replace(new RegExp(localPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), blobUrl);
            updated = true;
          }
          
          // Update featured image if needed
          if (newImage === localPath) {
            newImage = blobUrl;
            updated = true;
          }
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
      
      console.log(`✅ Updated ${updateCount} posts with new image URLs`);
    }
    
    // Save upload results to file for reference
    const resultsFile = path.join(__dirname, '../blob-upload-results.json');
    fs.writeFileSync(resultsFile, JSON.stringify(Object.fromEntries(uploadResults), null, 2));
    console.log(`💾 Upload results saved to: ${resultsFile}`);
    
    console.log('\n🎉 Image re-upload completed successfully!');
    
  } catch (error) {
    console.error('❌ Re-upload failed:', error);
  } finally {
    await prisma.$disconnect();
  }
}

reuploadImages();
