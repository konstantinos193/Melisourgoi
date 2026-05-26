"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, ArrowRight, Tag } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface NewsPost {
  id: string
  title: string
  slug: string
  content: string
  excerpt?: string
  category: string
  tags: string[]
  published: boolean
  featured: boolean
  publishedAt?: string
  createdAt: string
  updatedAt: string
  author: {
    id: string
    name?: string
    email: string
  }
  image?: string
}

const categoryMap: Record<string, string> = {
  'EVENTS': 'Εκδηλώσεις',
  'ANNOUNCEMENTS': 'Ανακοινώσεις', 
  'ACTIVITIES': 'Δραστηριότητες',
  'NEWS': 'Νέα'
}

export function NewsList() {
  const [newsPosts, setNewsPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState("Όλα")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    fetchNewsPosts()
  }, [])

  const fetchNewsPosts = async () => {
    try {
      const response = await fetch('/api/news?published=true')
      if (response.ok) {
        const posts = await response.json()
        setNewsPosts(posts)
      }
    } catch (error) {
      console.error('Failed to fetch news posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ["Όλα", "Εκδηλώσεις", "Δραστηριότητες", "Ανακοινώσεις", "Νέα"]

  const filteredNews = newsPosts.filter((news) => {
    const categoryLabel = categoryMap[news.category] || news.category
    const matchesCategory = activeCategory === "Όλα" || categoryLabel === activeCategory
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         news.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredNews = filteredNews.find((news) => news.featured)
  const regularNews = filteredNews.filter((news) => !news.featured)

  if (loading) {
    return (
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Φόρτωση νέων...</p>
          </div>
        </div>
      </section>
    )
  }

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
                {featuredNews.image ? (
                  <Image
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <span className="text-4xl text-primary/30">📰</span>
                  </div>
                )}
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
                    {new Date(featuredNews.createdAt).toLocaleDateString('el-GR')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Tag className="w-4 h-4" />
                    {categoryMap[featuredNews.category] || featuredNews.category}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featuredNews.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {featuredNews.excerpt || featuredNews.content.substring(0, 150)}...
                </p>
                <Link
                  href={`/nea/${featuredNews.slug}`}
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
        {filteredNews.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Δεν βρέθηκαν άρθρα με αυτά τα κριτήρια.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularNews.map((news) => (
              <Card
                key={news.id}
                className="group overflow-hidden bg-card hover:shadow-xl transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {news.image ? (
                    <Image
                      src={news.image}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <span className="text-2xl text-primary/30">📰</span>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium bg-primary text-primary-foreground rounded-full">
                      {categoryMap[news.category] || news.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(news.createdAt).toLocaleDateString('el-GR')}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {news.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                    {news.excerpt || news.content.substring(0, 150)}...
                  </p>
                  <Link
                    href={`/nea/${news.slug}`}
                    className="inline-flex items-center gap-2 text-primary text-sm font-medium hover:gap-3 transition-all"
                  >
                    Περισσότερα
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
