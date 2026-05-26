"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "lucide-react"
import type { PointOfInterest } from "../types"
import { POI_CATEGORIES } from "../constants"

interface SimpleMapProps {
  center?: { lat: number; lng: number }
  zoom?: number
  selectedPOI?: PointOfInterest | null
  className?: string
}

export function SimpleMap({ 
  center = { lat: 39.50815, lng: 21.14745 },
  zoom = 15,
  selectedPOI,
  className 
}: SimpleMapProps) {
  // Get icon for selected POI
  const getPOIIcon = () => {
    if (!selectedPOI) return Navigation
    const category = POI_CATEGORIES.find(cat => cat.id === selectedPOI.category)
    return category?.icon || Navigation
  }

  const POIIcon = getPOIIcon()
  // Use OpenStreetMap embed for reliable rendering
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    center.lng - 0.01
  },${
    center.lat - 0.01
  },${
    center.lng + 0.01
  },${
    center.lat + 0.01
  }&layer=mapnik&marker=${center.lat},${center.lng}`

  return (
    <div className={`relative ${className}`}>
      <div className="aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-border bg-gray-100">
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Διαδραστικός Χάρτης Μελισσουργών"
          className="absolute inset-0"
        />
      </div>
      
      {/* Selected POI Info */}
      {selectedPOI && (
        <Card className="absolute bottom-4 left-4 right-4 z-10 bg-white/95 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <POIIcon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedPOI.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedPOI.description}</p>
                </div>
              </div>
              <button
                onClick={() => window.open(
                  `https://www.google.com/maps/search/${encodeURIComponent(selectedPOI.name + " Melissourgoi Greece")}`,
                  "_blank"
                )}
                className="px-3 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Navigation className="w-4 h-4" />
              </button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
