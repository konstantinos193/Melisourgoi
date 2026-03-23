import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AttractionsGrid } from "@/components/attractions-grid"
import { createMetadata, pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createMetadata(pageMetadata.axiotheata)

export default function AttractionsPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Εξερευνήστε
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Αξιοθέατα
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Από τις πανέμορφες εκκλησίες και τα μοναστήρια μέχρι τα πέτρινα γεφύρια και τις 
              παραδοσιακές βρύσες, οι Μελισσουργοί προσφέρουν μια μοναδική πολιτιστική και 
              φυσική κληρονομιά που αξίζει να ανακαλύψετε.
            </p>
          </div>
        </div>
      </section>

      <AttractionsGrid />
      
      <Footer />
    </main>
  )
}
