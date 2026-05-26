import { Metadata } from 'next'

interface StructuredDataProps {
  type?: 'WebSite' | 'LocalBusiness' | 'TouristAttraction' | 'NewsArticle' | 'FAQPage' | 'Organization'
  data?: Record<string, any>
}

export function StructuredData({ type = 'WebSite', data = {} }: StructuredDataProps) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
    "name": "Μελισσουργοί Τζουμέρκων",
    "description": "Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων. Ανακαλύψτε την ομορφιά, την ιστορία και τη φιλοξενία του χωριού μας.",
    "url": "https://melissourgoi.dev",
    "sameAs": [],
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

  if (type === 'NewsArticle') {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            "headline": data.headline || "Νέα & Ανακοινώσεις από τους Μελισσουργούς Τζουμέρκων",
            "description": data.description || "Τελευταία νέα, ανακοινώσεις και εκδηλώσεις από το χωριό Μελισσουργοί Τζουμέρκων.",
            "image": data.image || ["https://melissourgoi.dev/og-image.jpg"],
            "datePublished": data.datePublished || new Date().toISOString(),
            "dateModified": data.dateModified || new Date().toISOString(),
            "author": {
              "@type": "Organization",
              "name": "Μελισσουργοί Τζουμέρκων",
              "url": "https://melissourgoi.dev"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Μελισσουργοί Τζουμέρκων",
              "url": "https://melissourgoi.dev",
              "logo": {
                "@type": "ImageObject",
                "url": "https://melissourgoi.dev/images/village/logo-sidebar.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://melissourgoi.dev/nea"
            },
            "articleSection": "Ανακοινώσεις",
            "inLanguage": "el-GR",
            ...data
          })
        }}
      />
    )
  }

  if (type === 'FAQPage') {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": data.faqs || [
              {
                "@type": "Question",
                "name": "Πού βρίσκονται οι Μελισσουργοί;",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Οι Μελισσουργοί είναι ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων, στον νομό Άρτας."
                }
              },
              {
                "@type": "Question",
                "name": "Τι δραστηριότητες μπορώ να κάνω στην περιοχή;",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Μπορείτε να κάνετε πεζοπορία, φωτογράφιση, εξερεύνηση φυσικών τοποθεσιών και επίσκεψη σε ιστορικά μνημεία."
                }
              }
            ]
          })
        }}
      />
    )
  }

  if (type === 'Organization') {
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Μελισσουργοί Τζουμέρκων",
            "url": "https://melissourgoi.dev",
            "logo": "https://melissourgoi.dev/images/village/logo-sidebar.png",
            "description": "Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Μελισσουργοί",
              "addressRegion": "Άρτα",
              "addressCountry": "GR",
              "postalCode": "47037"
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "information",
              "availableLanguage": ["el", "en"]
            },
            "sameAs": [],
            ...data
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
