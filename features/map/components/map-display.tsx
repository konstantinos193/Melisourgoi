"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "lucide-react"
import type { PointOfInterest } from "../types"

interface MapDisplayProps {
  mapUrl: string
  selectedPOI: PointOfInterest | undefined
}

export function MapDisplay({ mapUrl, selectedPOI }: MapDisplayProps) {
  return (
    <div className="lg:col-span-3">
      <div className="relative aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-border">
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Διαδραστικός Χάρτης Μελισσουργών"
          className="absolute inset-0"
        />
      </div>
      
      {selectedPOI && (
        <Card className="mt-4">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <selectedPOI.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedPOI.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPOI.description}</p>
                </div>
              </div>
              <Button variant="outline" size="sm" asChild>
                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(selectedPOI.name + " Melissourgoi Greece")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Άνοιγμα στο Google Maps
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
