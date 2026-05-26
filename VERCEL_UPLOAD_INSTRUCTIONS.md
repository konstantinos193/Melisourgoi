
# Vercel Blob Upload Instructions

## Option 1: Use Vercel Dashboard
1. Go to your Vercel project dashboard
2. Navigate to Storage > Blob Store
3. Upload all images from the `public/vercel-images` directory
4. Note the base URL pattern (e.g., https://blob.vercel-storage.com/...)

## Option 2: Use the upload script
1. Make sure your Blob store is created in Vercel dashboard
2. Run: `pnpm upload-images`

## Option 3: Use API Route for uploads
1. Create an API route for uploading images
2. Use the frontend to upload images one by one
3. Update database with new URLs

## After uploading images:
1. Update the image URLs in your database
2. Replace `/images/filename` with the new blob URLs
3. Test that all images load correctly

## Current image count: 795
