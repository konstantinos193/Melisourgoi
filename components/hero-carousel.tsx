"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const slides = [
  {
    image: "/images/hero/hero-1.jpg",
    title: "Μελισσουργοί",
    subtitle: "Τζουμέρκα • Νομός Άρτας",
    description: "Ένα ορεινό χωριό στις πλαγιές των Τζουμέρκων, σε υψόμετρο 870 μέτρων",
  },
  {
    image: "/images/hero/hero-6.jpg",
    title: "Η Πλατεία μας",
    subtitle: "Παράδοση • Αρχιτεκτονική",
    description: "Η πλακόστρωτη πλατεία με τα πλατάνια και τις βρύσες, καρδιά του χωριού",
  },
  {
    image: "/images/hero/hero-7.jpg",
    title: "Οι Βρύσες",
    subtitle: "Νερό • Φύση • Ζωή",
    description: "Πολλές βρύσες με τρεχούμενο νερό μέσα στο χωριό και αρκετά ρέματα γύρω του",
  },
  {
    image: "/images/hero/hero-3.jpg",
    title: "Φυσική Ομορφιά",
    subtitle: "Βουνά • Φύση • Περιπέτεια",
    description: "Ανάμεσα στα Τζουμέρκα και την Πίνδο, με την Κακαρδίτσα στα 2.429 μέτρα",
  },
  {
    image: "/images/hero/hero-11.jpg",
    title: "Χειμωνιάτικη Μαγεία",
    subtitle: "Χιόνι • Βουνό • Γαλήνη",
    description: "Οι Μελισσουργοί χιονισμένοι — ένα τοπίο βγαλμένο από παραμύθι",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  const prevSlide = useCallback(() => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsAnimating(false), 500)
  }, [isAnimating])

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000)
    return () => clearInterval(timer)
  }, [nextSlide])

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-opacity duration-700",
            index === currentSlide ? "opacity-100" : "opacity-0"
          )}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-foreground/20 to-foreground/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={cn(
                "absolute inset-0 flex flex-col items-center justify-center transition-all duration-700",
                index === currentSlide
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
            >
              <span className="text-primary-foreground/80 text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in">
                {slide.subtitle}
              </span>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 text-balance">
                {slide.title}
              </h1>
              <p className="text-primary-foreground/90 text-lg md:text-xl max-w-2xl mb-8 text-pretty">
                {slide.description}
              </p>
              <Button
                size="lg"
                onClick={scrollToContent}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Εξερευνήστε
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm transition-all"
        aria-label="Προηγούμενη εικόνα"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm transition-all"
        aria-label="Επόμενη εικόνα"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "w-3 h-3 rounded-full transition-all",
              index === currentSlide
                ? "bg-primary-foreground w-8"
                : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
            )}
            aria-label={`Μετάβαση στη διαφάνεια ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary-foreground/80 hover:text-primary-foreground animate-bounce"
        aria-label="Κύλιση προς τα κάτω"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  )
}
