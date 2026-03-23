"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { Save, Eye, X } from 'lucide-react'

interface NewsEditorProps {
  initialData?: any
  onSave: (data: any) => void
  onCancel: () => void
}

export function NewsEditor({ initialData, onSave, onCancel }: NewsEditorProps) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
    excerpt: initialData?.excerpt || '',
    category: initialData?.category || 'ΑΝΑΚΟΙΝΩΣΕΙΣ',
    published: initialData?.published || false,
    featured: initialData?.featured || false,
    tags: initialData?.tags || []
  })

  const [newTag, setNewTag] = useState('')

  const categories = ['ΕΚΔΗΛΩΣΕΙΣ', 'ΑΝΑΚΟΙΝΩΣΕΙΣ', 'ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ', 'ΝΕΑ']

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const addTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag]
      }))
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter((tag: string) => tag !== tagToRemove)
    }))
  }

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {initialData ? 'Επεξεργασία Άρθρου' : 'Νέο Άρθρο'}
          <div className="flex space-x-2">
            <Button variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Ακύρωση
            </Button>
            <Button onClick={handleSubmit}>
              <Save className="h-4 w-4 mr-2" />
              Αποθήκευση
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title">Τίτλος</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Εισάγετε τίτλο..."
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Κατηγορία</Label>
              <Select value={formData.category} onValueChange={(value: string) => setFormData(prev => ({ ...prev, category: value }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Περίληψη</Label>
            <Textarea
              id="excerpt"
              value={formData.excerpt}
              onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
              placeholder="Σύντομη περιγραφή για την αρχική σελίδα..."
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Περιεχόμενο</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
              placeholder="Πλήρες κείμενο του άρθρου..."
              rows={12}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Ετικέτες</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {formData.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="cursor-pointer" onClick={() => removeTag(tag)}>
                  {tag} ×
                </Badge>
              ))}
            </div>
            <div className="flex space-x-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Προσθήκη ετικέτας..."
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              />
              <Button type="button" onClick={addTag} variant="outline">
                Προσθήκη
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Switch
                id="published"
                checked={formData.published}
                onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, published: checked }))}
              />
              <Label htmlFor="published">Δημοσίευση</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, featured: checked }))}
              />
              <Label htmlFor="featured">Επιλεγμένο</Label>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Ακύρωση
            </Button>
            <Button type="button" variant="outline">
              <Eye className="h-4 w-4 mr-2" />
              Προεπισκόπηση
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              Αποθήκευση
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
