"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const galleryImages = [
  { src: "/images/hero-1.jpg", alt: "Πανοραμική θέα χωριού", category: "Φύση" },
  { src: "/images/hero-2.jpg", alt: "Εκκλησία χωριού", category: "Αρχιτεκτονική" },
  { src: "/images/hero-3.jpg", alt: "Τοπίο Τζουμέρκων", category: "Φύση" },
  { src: "/images/village-square.jpg", alt: "Πλατεία χωριού", category: "Καθημερινότητα" },
  { src: "/images/hero-1.jpg", alt: "Ηλιοβασίλεμα", category: "Φύση" },
  { src: "/images/hero-2.jpg", alt: "Παραδοσιακά σπίτια", category: "Αρχιτεκτονική" },
]

export function GallerySection() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const openLightbox = (index: number) => {
    setCurrentImage(index)
    setLightboxOpen(true)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = "auto"
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <>
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
            <div>
              <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
                Γκαλερί
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 text-balance">
                Φωτογραφίες
              </h2>
            </div>
            <Button variant="outline" asChild className="w-fit">
              <Link href="/fotografies" className="flex items-center gap-2">
                Όλες οι Φωτογραφίες
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className={cn(
                  "relative group overflow-hidden rounded-lg aspect-square",
                  index === 0 && "md:col-span-2 md:row-span-2"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="text-left">
                    <span className="text-primary-foreground/80 text-xs tracking-wider uppercase">
                      {image.category}
                    </span>
                    <p className="text-primary-foreground font-medium">{image.alt}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-primary-foreground hover:text-primary-foreground/80 transition-colors"
            aria-label="Κλείσιμο"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            onClick={prevImage}
            className="absolute left-4 p-2 text-primary-foreground hover:text-primary-foreground/80 transition-colors"
            aria-label="Προηγούμενη"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div className="relative w-full max-w-5xl aspect-video mx-4">
            <Image
              src={galleryImages[currentImage].src}
              alt={galleryImages[currentImage].alt}
              fill
              className="object-contain"
            />
          </div>

          <button
            onClick={nextImage}
            className="absolute right-4 p-2 text-primary-foreground hover:text-primary-foreground/80 transition-colors"
            aria-label="Επόμενη"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <p className="text-primary-foreground font-medium">{galleryImages[currentImage].alt}</p>
            <p className="text-primary-foreground/60 text-sm mt-1">
              {currentImage + 1} / {galleryImages.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
