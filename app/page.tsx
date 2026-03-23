import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { WelcomeSection } from "@/components/welcome-section"
import { NewsSection } from "@/components/news-section"
import { GallerySection } from "@/components/gallery-section"
import { InfoCards } from "@/components/info-cards"
import { Footer } from "@/components/footer"
import { Metadata } from "next"
import { createMetadata, pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createMetadata(pageMetadata.home)

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroCarousel />
      <WelcomeSection />
      <NewsSection />
      <GallerySection />
      <InfoCards />
      <Footer />
    </main>
  )
}
