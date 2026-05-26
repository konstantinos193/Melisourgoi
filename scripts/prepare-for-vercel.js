const fs = require('fs');
const path = require('path');

async function prepareForVercel() {
  try {
    console.log('🚀 Preparing images for Vercel deployment...');
    
    const imagesDir = path.join(__dirname, '../public/images');
    const vercelImagesDir = path.join(__dirname, '../public/vercel-images');
    
    // Create vercel-images directory if it doesn't exist
    if (!fs.existsSync(vercelImagesDir)) {
      fs.mkdirSync(vercelImagesDir, { recursive: true });
    }
    
    // Copy all images to vercel-images directory
    const imageFiles = fs.readdirSync(imagesDir).filter(file => 
      file.endsWith('.jpg') || file.endsWith('.jpeg') || file.endsWith('.png') || file.endsWith('.webp')
    );
    
    console.log(`📁 Found ${imageFiles.length} images to prepare`);
    
    let copyCount = 0;
    
    for (const file of imageFiles) {
      const sourcePath = path.join(imagesDir, file);
      const destPath = path.join(vercelImagesDir, file);
      
      try {
        fs.copyFileSync(sourcePath, destPath);
        copyCount++;
        
        if (copyCount % 50 === 0) {
          console.log(`✅ Copied ${copyCount} images...`);
        }
      } catch (error) {
        console.error(`❌ Failed to copy ${file}:`, error.message);
      }
    }
    
    console.log(`✅ Successfully copied ${copyCount} images to vercel-images directory`);
    
    // Create a manifest file with image info
    const manifest = {
      totalImages: copyCount,
      timestamp: new Date().toISOString(),
      images: imageFiles
    };
    
    fs.writeFileSync(
      path.join(__dirname, '../vercel-image-manifest.json'),
      JSON.stringify(manifest, null, 2)
    );
    
    console.log('📋 Created vercel-image-manifest.json');
    
    // Create instructions for manual upload
    const instructions = `
# Vercel Blob Upload Instructions

## Option 1: Use Vercel Dashboard
1. Go to your Vercel project dashboard
2. Navigate to Storage > Blob Store
3. Upload all images from the \`public/vercel-images\` directory
4. Note the base URL pattern (e.g., https://blob.vercel-storage.com/...)

## Option 2: Use the upload script
1. Make sure your Blob store is created in Vercel dashboard
2. Run: \`pnpm upload-images\`

## Option 3: Use API Route for uploads
1. Create an API route for uploading images
2. Use the frontend to upload images one by one
3. Update database with new URLs

## After uploading images:
1. Update the image URLs in your database
2. Replace \`/images/filename\` with the new blob URLs
3. Test that all images load correctly

## Current image count: ${copyCount}
`;
    
    fs.writeFileSync(
      path.join(__dirname, '../VERCEL_UPLOAD_INSTRUCTIONS.md'),
      instructions
    );
    
    console.log('📄 Created VERCEL_UPLOAD_INSTRUCTIONS.md');
    console.log('\n🎯 Next steps:');
    console.log('1. Upload images to Vercel Blob (see instructions above)');
    console.log('2. Update image URLs in database');
    console.log('3. Test image loading on deployed site');
    
  } catch (error) {
    console.error('❌ Preparation failed:', error);
  }
}

prepareForVercel();
