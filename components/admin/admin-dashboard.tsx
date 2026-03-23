"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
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
  Image
} from 'lucide-react'

export function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('events')
  const [showEventEditor, setShowEventEditor] = useState(false)
  const [showNewsEditor, setShowNewsEditor] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [editingNews, setEditingNews] = useState(null)

  const handleLogout = () => {
    localStorage.removeItem('admin_session')
    router.push('/admin/login')
  }

  const handleSaveEvent = (data: any) => {
    console.log('Saving event:', data)
    setShowEventEditor(false)
    setEditingEvent(null)
  }

  const handleSaveNews = (data: any) => {
    console.log('Saving news:', data)
    setShowNewsEditor(false)
    setEditingNews(null)
  }

  const menuItems = [
    { id: 'events', label: 'Εκδηλώσεις', icon: Calendar },
    { id: 'news', label: 'Νέα', icon: Newspaper },
    { id: 'users', label: 'Χρήστες', icon: Users },
    { id: 'media', label: 'Μέσα', icon: Image },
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
      <header className="border-b bg-card">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <span className="text-sm text-muted-foreground">Μελισσουργοί</span>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Αποσύνδεση
          </Button>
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

            {/* News Tab */}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Νέα</h2>
                  <Button onClick={() => setShowNewsEditor(true)}>
                    <Plus className="h-4 w-4 mr-2" />
                    Νέο Άρθρο
                  </Button>
                </div>
                
                <div className="grid gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="text-center text-muted-foreground">
                        <Newspaper className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Δεν υπάρχουν νέα ακόμη</p>
                        <p className="text-sm">Κάντε κλικ στο "Νέο Άρθρο" για να προσθέσετε</p>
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
