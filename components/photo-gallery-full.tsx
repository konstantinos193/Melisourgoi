"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Camera, TreePine, Building2, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "Όλες", icon: Camera },
  { id: "nature", label: "Φύση", icon: TreePine },
  { id: "architecture", label: "Αρχιτεκτονική", icon: Building2 },
  { id: "people", label: "Καθημερινότητα", icon: Users },
]

const photos = [
  { id: 1, src: "/images/hero-1.jpg", alt: "Πανοραμική θέα του χωριού", category: "nature" },
  { id: 2, src: "/images/hero-2.jpg", alt: "Βυζαντινή εκκλησία", category: "architecture" },
  { id: 3, src: "/images/hero-3.jpg", alt: "Βουνά Τζουμέρκων", category: "nature" },
  { id: 4, src: "/images/village-square.jpg", alt: "Πλατεία χωριού", category: "people" },
  { id: 5, src: "/images/church.jpg", alt: "Ιερός Ναός Αγίου Μάρκου", category: "architecture" },
  { id: 6, src: "/images/stone-bridge.jpg", alt: "Πέτρινο γεφύρι", category: "architecture" },
  { id: 7, src: "/images/fountain.jpg", alt: "Παραδοσιακή βρύση", category: "architecture" },
  { id: 8, src: "/images/hero-1.jpg", alt: "Ηλιοβασίλεμα στα βουνά", category: "nature" },
  { id: 9, src: "/images/village-square.jpg", alt: "Γιορτή στην πλατεία", category: "people" },
  { id: 10, src: "/images/hero-3.jpg", alt: "Χειμωνιάτικο τοπίο", category: "nature" },
  { id: 11, src: "/images/church.jpg", alt: "Εσωτερικό εκκλησίας", category: "architecture" },
  { id: 12, src: "/images/hero-2.jpg", alt: "Πέτρινα σπίτια", category: "architecture" },
]

export function PhotoGalleryFull() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)

  const filteredPhotos = activeCategory === "all"
    ? photos
    : photos.filter((p) => p.category === activeCategory)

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
    setCurrentImage((prev) => (prev + 1) % filteredPhotos.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + filteredPhotos.length) % filteredPhotos.length)
  }

  return (
    <>
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Count */}
          <p className="text-muted-foreground text-sm mb-6">
            {filteredPhotos.length} φωτογραφίες
          </p>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                onClick={() => openLightbox(index)}
                className="relative group overflow-hidden rounded-lg w-full break-inside-avoid"
              >
                <div className={cn(
                  "relative w-full",
                  index % 3 === 0 ? "aspect-[4/5]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                )}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-primary-foreground font-medium text-sm">{photo.alt}</p>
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
              src={filteredPhotos[currentImage]?.src || ""}
              alt={filteredPhotos[currentImage]?.alt || ""}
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
            <p className="text-primary-foreground font-medium">{filteredPhotos[currentImage]?.alt}</p>
            <p className="text-primary-foreground/60 text-sm mt-1">
              {currentImage + 1} / {filteredPhotos.length}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
