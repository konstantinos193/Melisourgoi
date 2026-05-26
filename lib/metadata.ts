import { Metadata } from 'next'

export interface PageMetadata {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  ogImage?: string
  structuredData?: Record<string, any>
  author?: string
  publishedTime?: string
  modifiedTime?: string
  section?: string
  tags?: string[]
}

const baseUrl = 'https://melissourgoi.dev'

export function createMetadata(page: PageMetadata): Metadata {
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    authors: page.author ? [{ name: page.author }] : undefined,
    alternates: {
      canonical: page.canonical ? `${baseUrl}${page.canonical}` : baseUrl,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: page.canonical ? `${baseUrl}${page.canonical}` : baseUrl,
      siteName: 'Μελισσουργοί Τζουμέρκων',
      locale: 'el_GR',
      type: page.section ? 'article' : 'website',
      images: page.ogImage ? [{
        url: page.ogImage,
        width: 1200,
        height: 630,
        alt: page.title,
      }] : [{
        url: `${baseUrl}/images/hero/hero-1.jpg`,
        width: 1200,
        height: 630,
        alt: page.title,
      }],
      ...(page.section && { article: {
        section: page.section,
        publishedTime: page.publishedTime,
        modifiedTime: page.modifiedTime,
        ...(page.tags && { tags: page.tags }),
      }}),
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : [`${baseUrl}/images/hero/hero-1.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {}
  }
}

export const pageMetadata: Record<string, PageMetadata> = {
  home: {
    title: 'Μελισσουργοί | Τζουμέρκα - Νομός Άρτας',
    description: 'Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων. Ανακαλύψτε την ομορφιά, την ιστορία και τη φιλοξενία του χωριού μας.',
    keywords: ['Μελισσουργοί', 'Τζουμέρκα', 'Άρτα', 'Ήπειρος', 'ορεινό χωριό', 'τουρισμός', 'Ελλάδα', 'φύση', 'πεζοπορία'],
    canonical: '/',
    structuredData: {
      '@type': 'LocalBusiness',
      'openingHours': 'Mo-Su 00:00-23:59',
      'priceRange': '$'
    }
  },
  nea: {
    title: 'Νέα & Ανακοινώσεις | Μελισσουργοί Τζουμέρκων',
    description: 'Τελευταία νέα, ανακοινώσεις και εκδηλώσεις από το χωριό Μελισσουργοί Τζουμέρκων. Μείνετε ενημερωμένοι για όλα τα σημαντικά γεγονότα της περιοχής.',
    keywords: ['νέα', 'ανακοινώσεις', 'εκδηλώσεις', 'Μελισσουργοί', 'Τζουμέρκα', 'Άρτα', 'τοπικά νέα'],
    canonical: '/nea',
    author: 'Μελισσουργοί Τζουμέρκων',
    section: 'Ανακοινώσεις',
    tags: ['νέα', 'ανακοινώσεις', 'εκδηλώσεις', 'κοινότητα'],
    structuredData: {
      '@type': 'NewsArticle',
      'headline': 'Νέα & Ανακοινώσεις από τους Μελισσουργούς Τζουμέρκων',
      'datePublished': new Date().toISOString(),
      'dateModified': new Date().toISOString(),
      'author': {
        '@type': 'Organization',
        'name': 'Μελισσουργοί Τζουμέρκων'
      },
      'publisher': {
        '@type': 'Organization',
        
        'name': 'Μελισσουργοί Τζουμέρκων'
      }
    }
  },
  axiotheata: {
    title: 'Αξιοθέατα Μελισσουργών | Τζουμέρκα Άρτας',
    description: 'Ανακαλύψτε τα αξιοθέατα και τα σημεία ενδιαφέροντος στο χωριό Μελισσουργοί και την περιοχή των Τζουμέρκων.',
    keywords: ['αξιοθέατα', 'τουρισμός', 'Τζουμέρκα', 'φύση', 'εκκλησίες', 'μονοπάτια'],
    canonical: '/axiotheata',
    structuredData: {
      '@type': 'TouristAttraction',
      'touristType': ['Cultural', 'Nature', 'Mountain']
    }
  },
  fotografies: {
    title: 'Φωτογραφίες | Μελισσουργοί Τζουμέρκων',
    description: 'Εντυπωσιακές φωτογραφίες από το χωριό Μελισσουργοί και τις πλαγιές των Τζουμέρκων.',
    keywords: ['φωτογραφίες', 'εικόνες', 'Τζουμέρκα', 'φύση', 'ορεινό τοπίο'],
    canonical: '/fotografies'
  },
  epikoinonia: {
    title: 'Επικοινωνία | Μελισσουργοί Τζουμέρκων',
    description: 'Στοιχεία επικοινωνίας για το χωριό Μελισσουργοί Τζουμέρκων. Μιλήστε μαζί μας για πληροφορίες.',
    keywords: ['επικοινωνία', 'στοιχεία', 'τηλέφωνο', 'email', 'Μελισσουργοί'],
    canonical: '/epikoinonia'
  },
  drastiriotites: {
    title: 'Δραστηριότητες | Μελισσουργοί Τζουμέρκων',
    description: 'Δραστηριότητες και εμπειρίες που μπορείτε να ζήσετε στους Μελισσουργούς και την περιοχή των Τζουμέρκων.',
    keywords: ['δραστηριότητες', 'πεζοπορία', 'τουρισμός', 'Τζουμέρκα', 'φύση', 'αθλητισμός'],
    canonical: '/drastiriotites'
  },
  diamoni: {
    title: 'Διαμονή | Μελισσουργοί Τζουμέρκων',
    description: 'Επιλογές διαμονής και καταλύματα στην περιοχή των Μελισσουργών Τζουμέρκων.',
    keywords: ['διαμονή', 'καταλύματα', 'ξενώνες', 'Τζουμέρκα', 'τουρισμός'],
    canonical: '/diamoni'
  },
  'ai-markos': {
    title: 'Άι Μάρκος | Μελισσουργοί Τζουμέρκων',
    description: 'Το εκκλησάκι του Αγίου Μάρκου στους Μελισσουργούς Τζουμέρκων - Ιστορία και πληροφορίες.',
    keywords: ['Άι Μάρκος', 'εκκλησία', 'Μελισσουργοί', 'Τζουμέρκα', 'θρησκεία', 'ιστορία'],
    canonical: '/ai-markos'
  },
  xartis: {
    title: 'Χάρτης | Μελισσουργοί Τζουμέρκων',
    description: 'Διαδραστικός χάρτης για τους Μελισσουργούς Τζουμέρκων. Οδηγίες πρόσβασης και τοποθεσία.',
    keywords: ['χάρτης', 'τοποθεσία', 'πρόσβαση', 'Μελισσουργοί', 'Τζουμέρκα', 'οδηγίες'],
    canonical: '/xartis'
  }
}
