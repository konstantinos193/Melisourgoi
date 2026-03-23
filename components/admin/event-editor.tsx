"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Save, X, Calendar, MapPin } from 'lucide-react'

interface EventEditorProps {
  initialData?: any
  onSave: (data: any) => void
  onCancel: () => void
}

export function EventEditor({ initialData, onSave, onCancel }: EventEditorProps) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    startDate: initialData?.startDate || '',
    endDate: initialData?.endDate || '',
    location: initialData?.location || '',
    featured: initialData?.featured || false,
    recurring: initialData?.recurring || false,
    recurringPattern: initialData?.recurringPattern || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          {initialData ? 'Επεξεργασία Εκδήλωσης' : 'Νέα Εκδήλωση'}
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
          <div className="space-y-2">
            <Label htmlFor="title">Τίτλος Εκδήλωσης</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Εισάγετε τίτλο εκδήλωσης..."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Περιγραφή</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Πλήρης περιγραφή της εκδήλωσης..."
              rows={6}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="startDate">
                <Calendar className="h-4 w-4 inline mr-2" />
                Ημερομηνία Έναρξης
              </Label>
              <Input
                id="startDate"
                type="datetime-local"
                value={formData.startDate}
                onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">
                <Calendar className="h-4 w-4 inline mr-2" />
                Ημερομηνία Λήξης (προαιρετικό)
              </Label>
              <Input
                id="endDate"
                type="datetime-local"
                value={formData.endDate}
                onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">
              <MapPin className="h-4 w-4 inline mr-2" />
              Τοποθεσία
            </Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              placeholder="π.χ. Εκκλησία, Πλατεία, Κοινοτικό γραφείο..."
            />
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, featured: checked }))}
              />
              <Label htmlFor="featured">Επιλεγμένη Εκδήλωση</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="recurring"
                checked={formData.recurring}
                onCheckedChange={(checked: boolean) => setFormData(prev => ({ ...prev, recurring: checked }))}
              />
              <Label htmlFor="recurring">Επαναλαμβανόμενη Εκδήλωση</Label>
            </div>
          </div>

          {formData.recurring && (
            <div className="space-y-2">
              <Label htmlFor="recurringPattern">Μοτίβο Επανάληψης</Label>
              <Input
                id="recurringPattern"
                value={formData.recurringPattern}
                onChange={(e) => setFormData(prev => ({ ...prev, recurringPattern: e.target.value }))}
                placeholder="π.χ. Κάθε μήνα, Κάθε Κυριακή, κλπ."
              />
            </div>
          )}

          <div className="flex justify-end space-x-2 pt-4 border-t">
            <Button variant="outline" onClick={onCancel}>
              <X className="h-4 w-4 mr-2" />
              Ακύρωση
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
