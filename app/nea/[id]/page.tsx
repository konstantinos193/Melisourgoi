import { Metadata } from "next"
import { createMetadata } from "@/lib/metadata"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"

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

async function getNewsPost(slug: string): Promise<NewsPost | null> {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const response = await fetch(`${baseUrl}/api/news/${slug}`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      }
    })
    
    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      console.error('API response not ok:', response.status)
      return null
    }
    
    const post = await response.json()
    return post
  } catch (error) {
    console.error('Failed to fetch news post:', error)
    return null
  }
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const post = await getNewsPost(id)

  if (!post) {
    return {
      title: "Άρθρο δεν βρέθηκε | Μελισσουργοί",
      description: "Το άρθρο που αναζητάτε δεν υπάρχει.",
    }
  }

  const description = post.excerpt || post.content.substring(0, 160).replace(/\s+/g, ' ').trim()
  const slug = post.slug || id

  return createMetadata({
    title: `${post.title} | Μελισσουργοί`,
    description,
    keywords: post.tags?.length ? post.tags : ['νέα', 'Μελισσουργοί', 'Τζουμέρκα'],
    canonical: `/nea/${slug}`,
    ogImage: post.image || undefined,
    author: post.author.name || 'Μελισσουργοί Τζουμέρκων',
    publishedTime: post.publishedAt || post.createdAt,
    modifiedTime: post.updatedAt,
    section: categoryMap[post.category] || post.category,
    tags: post.tags,
  })
}

export default async function NewsItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await getNewsPost(id)

  if (!post) {
    notFound()
  }

  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Link 
              href="/nea" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Επιστροφή στα νέα
            </Link>
            
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 text-sm font-medium bg-primary text-primary-foreground rounded-full">
                {categoryMap[post.category] || post.category}
              </span>
              {post.featured && (
                <span className="px-3 py-1 text-sm font-medium bg-accent text-accent-foreground rounded-full">
                  Προτεινόμενο
                </span>
              )}
            </div>
            
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              {post.title}
            </h1>
            
            <div className="flex items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.createdAt).toLocaleDateString('el-GR')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{new Date(post.createdAt).toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>Από: {post.author.name || post.author.email}</span>
              </div>
            </div>

            {post.tags.length > 0 && (
              <div className="flex items-center gap-2 mt-4">
                <Tag className="w-4 h-4 text-muted-foreground" />
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {post.image && (
              <div className="relative aspect-[16/9] mb-8 rounded-lg overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <Card>
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  {post.excerpt && (
                    <div className="text-lg text-muted-foreground leading-relaxed mb-6 italic">
                      {post.excerpt}
                    </div>
                  )}
                  
                  <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                    {post.content}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Related Posts could go here */}
            <div className="mt-12 pt-8 border-t">
              <Link
                href="/nea"
                className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                Επιστροφή σε όλα τα νέα
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
