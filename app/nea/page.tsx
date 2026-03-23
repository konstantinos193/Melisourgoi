import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { NewsList } from "@/components/news-list"
import { createMetadata, pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createMetadata(pageMetadata.nea)

export default function NewsPage() {
  return (
    <main>
      <Header />
      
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
      
      <Footer />
    </main>
  )
}
