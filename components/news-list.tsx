"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowRight, Tag } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const allNews = [
  {
    id: 1,
    title: "Πανηγύρι Αγίου Μάρκου 2026",
    date: "25 Απριλίου 2026",
    excerpt: "Το χωριό μας γιορτάζει τον προστάτη του, Άγιο Μάρκο, με παραδοσιακό πανηγύρι, γλέντι και τοπικά εδέσματα. Όλοι καλεσμένοι στη μεγάλη γιορτή!",
    content: "Το ετήσιο πανηγύρι του Αγίου Μάρκου είναι η μεγαλύτερη εκδήλωση του χωριού μας...",
    image: "/images/hero-2.jpg",
    category: "Εκδηλώσεις",
    featured: true,
  },
  {
    id: 2,
    title: "Ανοιξιάτικες Διαδρομές στα Τζουμέρκα",
    date: "15 Μαρτίου 2026",
    excerpt: "Νέες πεζοπορικές διαδρομές ανοίγουν για τους λάτρεις της φύσης. Εξερευνήστε τα μονοπάτια της περιοχής μας με τους εξειδικευμένους οδηγούς μας.",
    image: "/images/hero-3.jpg",
    category: "Δραστηριότητες",
    featured: false,
  },
  {
    id: 3,
    title: "Αποκατάσταση Πέτρινης Βρύσης",
    date: "1 Μαρτίου 2026",
    excerpt: "Ολοκληρώθηκε η αναστήλωση της ιστορικής βρύσης στο κέντρο του χωριού, διατηρώντας την παραδοσιακή της μορφή.",
    image: "/images/fountain.jpg",
    category: "Έργα",
    featured: false,
  },
  {
    id: 4,
    title: "Χειμερινό Φεστιβάλ Γαστρονομίας",
    date: "20 Φεβρουαρίου 2026",
    excerpt: "Γευστικές απολαύσεις από την τοπική κουζίνα μας. Πίτες, κρέατα της ώρας και παραδοσιακά γλυκά σας περιμένουν.",
    image: "/images/village-square.jpg",
    category: "Εκδηλώσεις",
    featured: false,
  },
  {
    id: 5,
    title: "Νέο Πολιτιστικό Κέντρο",
    date: "10 Ιανουαρίου 2026",
    excerpt: "Εγκαινιάστηκε το νέο πολιτιστικό κέντρο του χωριού που θα φιλοξενεί εκδηλώσεις και δράσεις όλο το χρόνο.",
    image: "/images/hero-1.jpg",
    category: "Ανακοινώσεις",
    featured: false,
  },
  {
    id: 6,
    title: "Εθελοντικός Καθαρισμός Μονοπατιών",
    date: "5 Δεκεμβρίου 2025",
    excerpt: "Πραγματοποιήθηκε επιτυχημένη δράση καθαρισμού και σήμανσης των πεζοπορικών μονοπατιών της περιοχής.",
    image: "/images/hero-3.jpg",
    category: "Δραστηριότητες",
    featured: false,
  },
]

const categories = ["Όλα", "Εκδηλώσεις", "Δραστηριότητες", "Έργα", "Ανακοινώσεις"]

export function NewsList() {
  const [activeCategory, setActiveCategory] = useState("Όλα")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredNews = allNews.filter((news) => {
    const matchesCategory = activeCategory === "Όλα" || news.category === activeCategory
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredNews = allNews.find((news) => news.featured)
  const regularNews = filteredNews.filter((news) => !news.featured)

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <Input
            placeholder="Αναζήτηση άρθρων..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-sm"
          />
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {featuredNews && activeCategory === "Όλα" && !searchQuery && (
          <Card className="mb-12 overflow-hidden group">
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-video md:aspect-auto">
                <Image
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-accent text-accent-foreground rounded-full">
                    Προτεινόμενο
                  </span>
                </div>
              </div>
              <CardContent className="p-8 flex flex-col justify-center">
                <div className="flex items-center gap-4 text-muted-foreground text-sm mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {featuredNews.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag className="w-4 h-4" />
                    {featuredNews.category}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featuredNews.excerpt}
                </p>
                <Link
                  href={`/nea/${featuredNews.id}`}
                  className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
                >
                  Διαβάστε περισσότερα
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </CardContent>
            </div>
          </Card>
        )}

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularNews.map((news) => (
            <Card
              key={news.id}
              className="group overflow-hidden bg-card hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                    {news.category}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{news.date}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {news.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                  {news.excerpt}
                </p>
                <Link
                  href={`/nea/${news.id}`}
                  className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all"
                >
                  Περισσότερα
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Δεν βρέθηκαν άρθρα με αυτά τα κριτήρια.</p>
          </div>
        )}
      </div>
    </section>
  )
}
