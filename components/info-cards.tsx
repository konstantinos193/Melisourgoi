"use client"

import { MapPin, Phone, Mail, Facebook } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { WeatherWidget } from "@/components/weather-widget"
import Link from "next/link"

export function InfoCards() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Location Card */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <MapPin className="w-5 h-5 text-primary" />
                Τοποθεσία
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">
                Μελισσουργοί, Τ.Κ. 47044<br />
                Νομός Άρτας, Ήπειρος<br />
                Ελλάδα
              </p>
              <Button variant="outline" size="sm" asChild className="w-full">
                <Link href="/xartis">Δείτε στο Χάρτη</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Weather Card */}
          <WeatherWidget />

          {/* Contact Card */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Phone className="w-5 h-5 text-primary" />
                Επικοινωνία
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a
                href="tel:+302681012345"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                +30 26810 12345
              </a>
              <a
                href="mailto:info@melissourgoi.gr"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@melissourgoi.gr
              </a>
              <Button variant="outline" size="sm" asChild className="w-full mt-2">
                <Link href="/epikoinonia">Φόρμα Επικοινωνίας</Link>
              </Button>
            </CardContent>
          </Card>

          {/* Social Card */}
          <Card className="bg-card hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-foreground">
                <Facebook className="w-5 h-5 text-primary" />
                Social Media
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm mb-4">
                Ακολουθήστε μας για νέα και ενημερώσεις από το χωριό μας.
              </p>
              <Button asChild className="w-full bg-[#1877F2] hover:bg-[#1877F2]/90">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
