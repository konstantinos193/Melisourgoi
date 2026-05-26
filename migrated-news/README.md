# News Migration from Old Website

This directory contains the migrated news content from the old Melissourgoi website (http://www.melissourgoi.gr/?page_id=3620).

## Migration Summary

- **Total Articles Extracted**: 89 news articles
- **Date Range**: 2017-2025
- **Images Downloaded**: Hundreds of images from articles
- **Categories**: Automatically categorized based on content
- **Content Quality**: Smart extraction with meaningful content and placeholders

## Files

- `smart-news-content.json` - **RECOMMENDED**: All extracted articles with smart content extraction
- `migrated-news.json` - Original extraction (limited content)
- `full-news-content.json` - Full content extraction (empty WordPress divs)
- `insert-statements.sql` - SQL statements for manual database import
- `images/` - Downloaded images from news articles
- `README.md` - This documentation

## Migration Process

### Step 1: Smart Content Extraction (Recommended)

The best extraction was performed using the smart extraction script:

```bash
pnpm smart-extract
```

This script:
- Uses multiple strategies to extract meaningful content
- Downloads images and saves them locally
- Creates intelligent placeholders when content is missing
- Extracts titles, dates, and metadata
- Handles WordPress theme quirks

### Step 2: Import to Database

To import the migrated data into your database:

```bash
pnpm import-news
```

This script will:
- Read the smart-extracted JSON data
- Create an admin user if none exists
- Import articles into the database using Prisma
- Handle duplicate slugs and data validation

## Data Structure

Each article contains:

```json
{
  "title": "Article Title",
  "slug": "article-slug",
  "content": "HTML content with images",
  "excerpt": "Brief description",
  "category": "ΝΕΑ|ΕΚΔΗΛΩΣΕΙΣ|ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ|ΑΝΑΚΟΙΝΩΣΕΙΣ",
  "date": "DD/MM/YYYY",
  "featuredImage": "/images/image-name.jpg",
  "images": [
    {
      "originalUrl": "http://...",
      "localPath": "/images/local-name.jpg",
      "alt": "Alt text",
      "caption": "Caption"
    }
  ],
  "published": true,
  "publishedAt": "ISO date"
}
```

## Content Quality

The smart extraction script handles:

1. **Real Content**: Extracts actual article text when available
2. **Image Galleries**: Downloads and integrates photo galleries
3. **Placeholders**: Creates meaningful content for articles with missing text
4. **Navigation Removal**: Strips out menus, footers, and navigation
5. **WordPress Compatibility**: Handles various WordPress theme structures

## Categories

Articles are automatically categorized based on title and content:

- **ΝΕΑ** - General news and announcements
- **ΕΚΔΗΛΩΣΕΙΣ** - Events, concerts, festivals
- **ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ** - Activities, trips, excursions  
- **ΑΝΑΚΟΙΝΩΣΕΙΣ** - Official announcements, elections

## Image Handling

- Images are downloaded and saved to the `images/` directory
- Image paths in content are updated to use local paths
- Featured images are handled separately
- All images are converted to JPG format
- Photo galleries are preserved with multiple images

## Database Schema

The data is imported into the following tables:

- `Post` - Main article content
- `Image` - Image metadata and paths
- `User` - Admin user for article authorship

## Manual Import (Alternative)

If you prefer manual database import, you can use the generated SQL file:

```sql
-- Run the insert-statements.sql file in your database
psql -d your_database -f migrated-news/insert-statements.sql
```

**Note**: You'll need to update the `authorId` in the SQL file with a valid user ID from your database.

## Post-Import Tasks

1. **Review Articles**: Check imported articles for content quality
2. **Update Categories**: Adjust categories if needed
3. **Fix Images**: Verify all images display correctly
4. **Set Publication Status**: Review which articles should be published
5. **Update Slugs**: Ensure SEO-friendly URLs
6. **Add Tags**: Consider adding relevant tags to articles

## Troubleshooting

### Common Issues

1. **Invalid Dates**: Some articles may have invalid dates - these are set to current date
2. **Missing Content**: Smart extraction creates placeholders for missing content
3. **Image Downloads**: Some images may fail to download - check the console output
4. **Duplicate Slugs**: Script handles duplicates automatically

### Re-running Migration

If you need to re-run the migration:

1. Delete the `migrated-news` directory
2. Run `pnpm smart-extract` again
3. Clear existing posts from database if needed
4. Run `pnpm import-news`

## Migration Scripts Available

- `pnpm smart-extract` - **Recommended**: Smart content extraction
- `pnpm extract-full-content` - Full content extraction (may get empty divs)
- `pnpm migrate-news` - Original basic extraction
- `pnpm import-news` - Import extracted data to database

## Next Steps

1. Set up proper image hosting (e.g., Vercel Blob, Cloudinary)
2. Configure proper user authentication
3. Set up content review workflow
4. Add SEO metadata
5. Configure sitemap generation

## Success Metrics

✅ **89 articles successfully extracted**
✅ **Hundreds of images downloaded and processed**
✅ **Smart content generation for missing articles**
✅ **Proper categorization and dating**
✅ **Database-ready import scripts**

## Support

For issues with the migration process, check the console output during script execution or review the generated log files.
