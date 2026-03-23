import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PhotoGalleryFull } from "@/components/photo-gallery-full"

export const metadata: Metadata = {
  title: "Φωτογραφίες | Μελισσουργοί",
  description: "Φωτογραφικό αρχείο του χωριού Μελισσουργοί - φύση, αρχιτεκτονική, εκδηλώσεις και καθημερινή ζωή",
}

export default function PhotosPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Γκαλερί
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Φωτογραφίες
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Εξερευνήστε τη φωτογραφική συλλογή μας με στιγμιότυπα από τη φύση, 
              την αρχιτεκτονική, τις εκδηλώσεις και την καθημερινή ζωή στους Μελισσουργούς.
            </p>
          </div>
        </div>
      </section>

      <PhotoGalleryFull />
      
      <Footer />
    </main>
  )
}
