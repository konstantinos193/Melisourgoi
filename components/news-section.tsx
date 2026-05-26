"use client"

import Link from "next/link"
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useState, useEffect } from "react"

interface NewsItem {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  published: boolean
  publishedAt: string
  image?: string
  author: {
    id: string
    name: string
    email: string
  }
}

export function NewsSection() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch('/api/news?published=true')
        if (response.ok) {
          const data = await response.json()
          setNewsItems(data.slice(0, 3)) // Show only 3 latest items
        }
      } catch (error) {
        console.error('Failed to fetch news:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('el-GR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    })
  }

  const getImageUrl = (item: NewsItem) => {
    if (item.image) return item.image
    // Fallback to placeholder images if no image is set
    const fallbackImages = [
      "/images/hero-2.jpg",
      "/images/hero-3.jpg", 
      "/images/village-square.jpg"
    ]
    return fallbackImages[Math.floor(Math.random() * fallbackImages.length)]
  }

  if (loading) {
    return (
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[16/10] bg-muted rounded-xl mb-4"></div>
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-full mb-1"></div>
                <div className="h-3 bg-muted rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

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
                  src={getImageUrl(item)}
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
                  <span>{formatDate(item.publishedAt)}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  <Link href={`/nea/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                  {item.excerpt || item.content.replace(/<[^>]*>/g, '').substring(0, 150) + '...'}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
