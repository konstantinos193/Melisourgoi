import { Metadata } from 'next'

interface StructuredDataProps {
  type?: 'WebSite' | 'LocalBusiness' | 'TouristAttraction'
  data?: Record<string, any>
}

export function StructuredData({ type = 'WebSite', data = {} }: StructuredDataProps) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
    "name": "Μελισσουργοί Τζουμέρκων",
    "description": "Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων. Ανακαλύψτε την ομορφιά, την ιστορία και τη φιλοξενία του χωριού μας.",
    "url": "https://melissourgoi.dev",
    "sameAs": [
      // Add social media URLs if available
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Μελισσουργοί",
      "addressRegion": "Άρτα",
      "addressCountry": "GR",
      "postalCode": "47037"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "39.4167",
      "longitude": "21.1667"
    },
    ...data
  }

  if (type === 'LocalBusiness') {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...baseData,
            "openingHours": "Mo-Su 00:00-23:59",
            "priceRange": "$",
            "telephone": "PLACEHOLDER", // Add actual phone number
            "email": "PLACEHOLDER" // Add actual email
          })
        }}
      />
    )
  }

  if (type === 'TouristAttraction') {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            ...baseData,
            "touristType": ["Cultural", "Nature", "Mountain"],
            "isAccessibleForFree": true,
            "availableLanguage": ["el", "en"]
          })
        }}
      />
    )
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(baseData)
      }}
    />
  )
}
