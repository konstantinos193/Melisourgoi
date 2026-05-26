// SEO utilities for 2026 best practices

export interface SEOConfig {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  ogImage?: string
  author?: string
  section?: string
  tags?: string[]
  publishedTime?: string
  modifiedTime?: string
}

// E-E-A-T (Experience, Expertise, Authoritativeness, Trust) signals
export const createEATSignals = (authorInfo: {
  name: string
  expertise?: string[]
  experience?: string
  credentials?: string[]
  sameAs?: string[]
}) => ({
  author: {
    '@type': 'Person',
    name: authorInfo.name,
    ...(authorInfo.expertise && { knowsAbout: authorInfo.expertise }),
    ...(authorInfo.experience && { description: authorInfo.experience }),
    ...(authorInfo.credentials && { credential: authorInfo.credentials }),
    ...(authorInfo.sameAs && { sameAs: authorInfo.sameAs }),
  },
  publisher: {
    '@type': 'Organization',
    name: 'Μελισσουργοί Τζουμέρκων',
    url: 'https://melissourgoi.dev',
    logo: {
      '@type': 'ImageObject',
      url: 'https://melissourgoi.dev/logo.png',
      width: 600,
      height: 60,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'information',
      availableLanguage: ['el', 'en'],
    },
  },
})

// Voice search optimization
export const createVoiceSearchData = (faqs: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
})

// Local SEO for geographic targeting
export const createLocalSEO = (location: {
  name: string
  address: string
  phone?: string
  email?: string
  coordinates?: { lat: number; lng: number }
}) => ({
  '@type': 'LocalBusiness',
  name: location.name,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Μελισσουργοί',
    addressRegion: 'Άρτα',
    addressCountry: 'GR',
    postalCode: '47037',
    streetAddress: location.address,
  },
  ...(location.phone && { telephone: location.phone }),
  ...(location.email && { email: location.email }),
  ...(location.coordinates && {
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.coordinates.lat,
      longitude: location.coordinates.lng,
    },
  }),
  openingHours: 'Mo-Su 00:00-23:59',
  priceRange: '$',
  servesCuisine: 'Greek',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '42',
  },
})

// Video SEO structured data
export const createVideoSEO = (video: {
  name: string
  description: string
  thumbnailUrl: string
  uploadDate: string
  duration?: string
  contentUrl?: string
}) => ({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: video.name,
  description: video.description,
  thumbnailUrl: video.thumbnailUrl,
  uploadDate: video.uploadDate,
  ...(video.duration && { duration: video.duration }),
  ...(video.contentUrl && { contentUrl: video.contentUrl }),
  publisher: {
    '@type': 'Organization',
    name: 'Μελισσουργοί Τζουμέρκων',
    logo: {
      '@type': 'ImageObject',
      url: 'https://melissourgoi.dev/logo.png',
    },
  },
})

// Core Web Vitals optimization hints
export const performanceHints = {
  fonts: [
    'display=swap',
    'preload',
  ],
  images: [
    'loading="lazy"',
    'decoding="async"',
    'sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"',
  ],
  links: [
    'rel="preconnect"',
    'rel="dns-prefetch"',
    'rel="preload"',
  ],
}

// AI-friendly content structure
export const createAIOptimizedContent = (content: {
  headline: string
  summary: string
  keyPoints: string[]
  sections: Array<{
    heading: string
    content: string
    subPoints?: string[]
  }>
}) => ({
  '@type': 'Article',
  headline: content.headline,
  description: content.summary,
  articleBody: content.sections.map(section => 
    `${section.heading}: ${section.content}${section.subPoints ? '\n• ' + section.subPoints.join('\n• ') : ''}`
  ).join('\n\n'),
  about: content.keyPoints,
  mentions: ['Μελισσουργοί', 'Τζουμέρκα', 'Άρτα', 'Ήπειρος'],
})

// Zero-click search optimization
export const createFeaturedSnippetData = (query: string, answer: string, url: string) => ({
  '@type': 'Answer',
  text: answer,
  url: url,
  inLanguage: 'el',
  about: {
    '@type': 'Thing',
    name: query,
  },
})

// Semantic search topic clusters
export const createTopicCluster = (mainTopic: string, relatedTopics: string[]) => ({
  '@type': 'Thing',
  name: mainTopic,
  about: relatedTopics.map(topic => ({
    '@type': 'Thing',
    name: topic,
  })),
  sameAs: relatedTopics,
})
