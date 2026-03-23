import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { InteractiveMap } from "@/components/interactive-map"

export const metadata: Metadata = {
  title: "Χάρτης | Μελισσουργοί",
  description: "Διαδραστικός χάρτης του χωριού Μελισσουργοί με σημεία ενδιαφέροντος",
}

export default function MapPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-12 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Πλοήγηση
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Χάρτης
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Εξερευνήστε τον διαδραστικό χάρτη με τα σημεία ενδιαφέροντος του χωριού μας. 
              Βρείτε εκκλησίες, αξιοθέατα, καταλύματα και πολλά περισσότερα.
            </p>
          </div>
        </div>
      </section>

      <InteractiveMap />
      
      <Footer />
    </main>
  )
}
