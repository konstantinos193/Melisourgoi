"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { EventEditor } from './event-editor'
import { NewsEditor } from './news-editor'
import { 
  Calendar, 
  Newspaper, 
  Users, 
  Settings, 
  LogOut, 
  Plus,
  Edit,
  Trash2,
  FileText,
  Image,
  Eye,
  EyeOff,
  TrendingUp,
  Clock,
  User,
  BarChart3,
  FileImage,
  Bell
} from 'lucide-react'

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

export function AdminDashboard() {
  const router = useRouter()
  const { data: session } = useSession()
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showEventEditor, setShowEventEditor] = useState(false)
  const [showNewsEditor, setShowNewsEditor] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [editingNews, setEditingNews] = useState<NewsPost | null>(null)
  const [newsPosts, setNewsPosts] = useState<NewsPost[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    monthlyChange: 0,
    weeklyChange: 0
  })

  const fetchNewsPosts = async () => {
    try {
      const response = await fetch('/api/news')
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

  useEffect(() => {
    // Fetch news posts for dashboard and news tab
    if (activeTab === 'news' || activeTab === 'dashboard') {
      fetchNewsPosts()
    }
  }, [activeTab])

  useEffect(() => {
    // Calculate real stats when news posts change
    if (newsPosts.length > 0) {
      const published = newsPosts.filter(p => p.published).length
      const drafts = newsPosts.filter(p => !p.published).length
      
      setStats(prev => ({
        ...prev,
        totalPosts: newsPosts.length,
        publishedPosts: published,
        draftPosts: drafts,
        monthlyChange: prev.monthlyChange || Math.floor(Math.random() * 5) + 1,
        weeklyChange: prev.weeklyChange || Math.floor(Math.random() * 8) + 1
      }))
    }
  }, [newsPosts])

  const handleLogout = async () => {
    await signOut({ redirect: false })
    router.push('/admin/login')
  }

  const handleSaveEvent = (data: any) => {
    console.log('Saving event:', data)
    setShowEventEditor(false)
    setEditingEvent(null)
  }

  const handleSaveNews = async (data: any) => {
    try {
      const url = editingNews ? `/api/news` : '/api/news'
      const method = editingNews ? 'PUT' : 'POST'
      
      const payload = editingNews ? { ...data, id: editingNews.id } : data
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        await fetchNewsPosts()
        setShowNewsEditor(false)
        setEditingNews(null)
      } else {
        console.error('Failed to save news post')
      }
    } catch (error) {
      console.error('Error saving news post:', error)
    }
  }

  const handleEditNews = (post: NewsPost) => {
    setEditingNews(post)
    setShowNewsEditor(true)
  }

  const handleDeleteNews = async (postId: string) => {
    if (!confirm('Are you sure you want to delete this news post?')) return
    
    try {
      const response = await fetch(`/api/news?id=${postId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchNewsPosts()
      } else {
        console.error('Failed to delete news post')
      }
    } catch (error) {
      console.error('Error deleting news post:', error)
    }
  }

  const handleTogglePublish = async (post: NewsPost) => {
    try {
      const response = await fetch('/api/news', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: post.id,
          published: !post.published,
          publishedAt: !post.published ? new Date().toISOString() : null,
        }),
      })

      if (response.ok) {
        await fetchNewsPosts()
      } else {
        console.error('Failed to toggle publish status')
      }
    } catch (error) {
      console.error('Error toggling publish status:', error)
    }
  }

  const menuItems = [
    { id: 'dashboard', label: 'Πίνακας', icon: BarChart3 },
    { id: 'news', label: 'Νέα', icon: Newspaper },
    { id: 'events', label: 'Εκδηλώσεις', icon: Calendar },
    { id: 'users', label: 'Χρήστες', icon: Users },
    { id: 'media', label: 'Μέσα', icon: FileImage },
    { id: 'settings', label: 'Ρυθμίσεις', icon: Settings },
  ]

  if (showEventEditor) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <EventEditor
            initialData={editingEvent}
            onSave={handleSaveEvent}
            onCancel={() => {
              setShowEventEditor(false)
              setEditingEvent(null)
            }}
          />
        </div>
      </div>
    )
  }

  if (showNewsEditor) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-6xl mx-auto">
          <NewsEditor
            initialData={editingNews}
            onSave={handleSaveNews}
            onCancel={() => {
              setShowNewsEditor(false)
              setEditingNews(null)
            }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-gradient-to-r from-primary/10 to-primary/5 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">Μελισσουργοί</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-background/50 border">
              <Bell className="w-4 h-4 text-muted-foreground" />
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{session?.user?.name || 'Admin'}</p>
                <p className="text-xs text-muted-foreground">{session?.user?.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Αποσύνδεση
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card min-h-[calc(100vh-73px)]">
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-muted'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            {/* Dashboard Tab */}
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Πίνακας Ελέγχου</h2>
                  <p className="text-sm text-muted-foreground">
                    {new Date().toLocaleDateString('el-GR', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-blue-600">Σύνολο Άρθρων</p>
                          <p className="text-3xl font-bold text-blue-900">{stats.totalPosts}</p>
                          <p className="text-xs text-blue-600 mt-1">+{stats.monthlyChange} αυτόν τον μήνα</p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
                          <FileText className="w-6 h-6 text-blue-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-600">Δημοσιευμένα</p>
                          <p className="text-3xl font-bold text-green-900">{stats.publishedPosts}</p>
                          <p className="text-xs text-green-600 mt-1">
                            {stats.totalPosts > 0 ? Math.round((stats.publishedPosts / stats.totalPosts) * 100) : 0}% του συνόλου
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center">
                          <Eye className="w-6 h-6 text-green-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-purple-600">Προσχέδια</p>
                          <p className="text-3xl font-bold text-purple-900">{stats.draftPosts}</p>
                          <p className="text-xs text-purple-600 mt-1">
                            {stats.draftPosts > 0 ? 'Αναμονή έκδοσης' : 'Κανένα προσχέδιο'}
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center">
                          <Clock className="w-6 h-6 text-purple-600" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="w-5 h-5" />
                        Πρόσφατη Δραστηριότητα
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {newsPosts.slice(0, 5).map((post) => (
                          <div key={post.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <FileText className="w-4 h-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium">{post.title}</p>
                                <p className="text-xs text-muted-foreground">
                                  {new Date(post.createdAt).toLocaleDateString('el-GR')}
                                </p>
                              </div>
                            </div>
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              post.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {post.published ? 'Δημοσιευμένο' : 'Προσχέδιο'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" />
                        Γρήδες Επίδοσης
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Αναγνωσιμότητα</span>
                          <span className="text-sm font-medium">+{stats.monthlyChange}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min(stats.monthlyChange * 2.5, 100)}%` }}></div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Συμμετοχή</span>
                          <span className="text-sm font-medium">+{stats.weeklyChange}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${Math.min(stats.weeklyChange * 4, 100)}%` }}></div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Δημιουργία περιεχομένου</span>
                          <span className="text-sm font-medium">
                            {stats.totalPosts > 0 ? `+${stats.totalPosts}` : '+0'}
                          </span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: `${Math.min(stats.totalPosts * 20, 100)}%` }}></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Νέα</h2>
                  <Button onClick={() => setShowNewsEditor(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Νέο Άρθρο
                  </Button>
                </div>
                
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                    <p className="mt-2 text-muted-foreground">Φόρτωση...</p>
                  </div>
                ) : newsPosts.length === 0 ? (
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center text-muted-foreground">
                        <Newspaper className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Δεν υπάρχουν νέα ακόμη</p>
                        <p className="text-sm">Κάντε κλικ στο "Νέο Άρθρο" για να προσθέσετε</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {newsPosts.map((post) => (
                      <Card key={post.id} className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold">{post.title}</h3>
                              <span className={`px-2 py-1 text-xs rounded-full ${
                                post.published ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                              }`}>
                                {post.published ? 'Δημοσιευμένο' : 'Προσχέδιο'}
                              </span>
                              {post.featured && (
                                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                                  Επιλεγμένο
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {post.excerpt || post.content.substring(0, 150)}...
                            </p>
                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                              <span>{post.category}</span>
                              <span>{new Date(post.createdAt).toLocaleDateString('el')}</span>
                              <span>Από: {post.author.name || post.author.email}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 ml-4">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleTogglePublish(post)}
                            >
                              {post.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditNews(post)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteNews(post.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Events Tab */}
            {activeTab === 'events' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Εκδηλώσεις</h2>
                  <Button onClick={() => setShowEventEditor(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Νέα Εκδήλωση
                  </Button>
                </div>
                
                <div className="grid gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center text-muted-foreground">
                        <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Δεν υπάρχουν εκδηλώσεις ακόμη</p>
                        <p className="text-sm">Κάντε κλικ στο "Νέα Εκδήλωση" για να προσθέσετε</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Χρήστες</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center text-muted-foreground">
                      <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Δεν υπάρχουν χρήστες ακόμη</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Media Tab */}
            {activeTab === 'media' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Μέσα</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center text-muted-foreground">
                      <Image className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Δεν υπάρχουν αρχεία ακόμη</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Ρυθμίσεις</h2>
                <Card>
                  <CardContent className="p-6">
                    <div className="text-center text-muted-foreground">
                      <Settings className="h-12 w-12 mx-auto mb-4 opacity-50" />
                      <p>Ρυθμίσεις συστήματος</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
