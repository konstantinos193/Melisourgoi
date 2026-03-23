"use client"

import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const newsItems = [
  {
    id: 1,
    title: "Πανηγύρι Αγίου Μάρκου 2026",
    date: "25 Απριλίου 2026",
    excerpt: "Το χωριό μας γιορτάζει τον προστάτη του, Άγιο Μάρκο, με παραδοσιακό πανηγύρι, γλέντι και τοπικά εδέσματα.",
    image: "/images/hero-2.jpg",
    category: "Εκδηλώσεις",
  },
  {
    id: 2,
    title: "Ανοιξιάτικες Διαδρομές στα Τζουμέρκα",
    date: "15 Μαρτίου 2026",
    excerpt: "Νέες πεζοπορικές διαδρομές ανοίγουν για τους λάτρεις της φύσης. Εξερευνήστε τα μονοπάτια της περιοχής μας.",
    image: "/images/hero-3.jpg",
    category: "Δραστηριότητες",
  },
  {
    id: 3,
    title: "Αποκατάσταση Πέτρινης Βρύσης",
    date: "1 Μαρτίου 2026",
    excerpt: "Ολοκληρώθηκε η αναστήλωση της ιστορικής βρύσης στο κέντρο του χωριού, διατηρώντας την παραδοσιακή της μορφή.",
    image: "/images/village-square.jpg",
    category: "Έργα",
  },
]

export function NewsSection() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Ενημέρωση
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 text-balance">
              Νέα & Εκδηλώσεις
            </h2>
          </div>
          <Button variant="outline" asChild className="w-fit">
            <Link href="/nea" className="flex items-center gap-2">
              Περισσότερα Νέα
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden bg-card hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  <Link href={`/nea/${item.id}`}>{item.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                  {item.excerpt}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
