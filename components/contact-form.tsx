"use client"

import { useState } from "react"
import { Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <CheckCircle className="w-16 h-16 text-primary mb-4" />
          <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
            Ευχαριστούμε!
          </h3>
          <p className="text-muted-foreground max-w-md">
            Το μήνυμά σας στάλθηκε επιτυχώς. Θα επικοινωνήσουμε μαζί σας το συντομότερο δυνατό.
          </p>
          <Button
            variant="outline"
            className="mt-6"
            onClick={() => setIsSubmitted(false)}
          >
            Νέο Μήνυμα
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name">Ονοματεπώνυμο *</Label>
              <Input
                id="name"
                name="name"
                placeholder="Το όνομά σας"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Το email σας"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="phone">Τηλέφωνο</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Ο αριθμός τηλεφώνου σας"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Θέμα *</Label>
              <Input
                id="subject"
                name="subject"
                placeholder="Θέμα μηνύματος"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Μήνυμα *</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Γράψτε το μήνυμά σας εδώ..."
              rows={6}
              required
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              required
              className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
            />
            <Label htmlFor="consent" className="text-sm text-muted-foreground font-normal">
              Συμφωνώ με την επεξεργασία των προσωπικών μου δεδομένων *
            </Label>
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="w-full md:w-auto"
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin mr-2">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </span>
                Αποστολή...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Αποστολή Μηνύματος
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
