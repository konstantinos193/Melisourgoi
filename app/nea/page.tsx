import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsList } from "@/components/news-list"
import { StructuredData } from "@/components/structured-data"
import { FAQSection } from "@/components/faq-section"
import { createMetadata, pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createMetadata(pageMetadata.nea)

export default function NewsPage() {
  const faqs = [
    {
      question: "Πώς μπορώ να ενημερώνομαι για τα νέα του χωριού;",
      answer: "Μπορείτε να επισκέπτεστε τακτικά την ενότητα νέα της ιστοσελίδας μας, όπου δημοσιεύουμε όλες τις ανακοινώσεις και τις εκδηλώσεις του χωριού."
    },
    {
      question: "Πότε γίνονται οι κοινοτικές εκδηλώσεις;",
      answer: "Οι εκδηλώσεις οργανώνονται κυρίως κατά τους καλοκαιρινούς μήνες και τις γιορτές του χωριού. Ακολουθήστε τη σελίδα μας για να ενημερώνεστε για τις ακριβείς ημερομηνίες."
    },
    {
      question: "Μπορώ να υποβάλω είδηση για δημοσίευση;",
      answer: "Ναι, μπορείτε να στείλετε τις ειδήσεις και τις ανακοινώσεις σας στο email της κοινότητας για έλεγχο και δημοσίευση."
    }
  ]

  return (
    <main>
      <Header />
      
      {/* Structured Data for News */}
      <StructuredData type="NewsArticle" data={{
        headline: "Νέα & Ανακοινώσεις από τους Μελισσουργούς Τζουμέρκων",
        description: "Τελευταία νέα, ανακοινώσεις και εκδηλώσεις από το χωριό Μελισσουργοί Τζουμέρκων.",
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
        articleSection: "Ανακοινώσεις",
        keywords: "Μελισσουργοί, Τζουμέρκα, Άρτα, νέα, ανακοινώσεις, εκδηλώσεις"
      }} />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Ενημέρωση
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Νέα & Εκδηλώσεις
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Μείνετε ενημερωμένοι για τα τελευταία νέα, τις εκδηλώσεις και τις δραστηριότητες 
              που πραγματοποιούνται στο χωριό μας.
            </p>
          </div>
        </div>
      </section>

      <NewsList />
      
      {/* FAQ Section for Voice Search */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <FAQSection 
            title="Συχνές Ερωτήσεις για τα Νέα" 
            faqs={faqs}
            className="py-8"
          />
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
