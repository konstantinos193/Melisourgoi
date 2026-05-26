"use client"

import { ExternalLink, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { PointOfInterest } from "../types"
import { useGoogleMaps } from "../hooks/use-google-maps"
import { useMapInteractions } from "../hooks/use-map-interactions"

interface POICardProps {
  poi: PointOfInterest
  onClose?: () => void
}

export function POICard({ poi, onClose }: POICardProps) {
  const { generateSearchUrl, generateDirectionsUrl } = useGoogleMaps()
  const { shareLocation } = useMapInteractions()

  const handleShare = () => {
    shareLocation(poi)
  }

  const handleDirections = () => {
    if (poi.coordinates) {
      window.open(generateDirectionsUrl(`${poi.coordinates.lat},${poi.coordinates.lng}`), "_blank")
    } else {
      window.open(generateSearchUrl(poi.name + " Μελισσουργοί"), "_blank")
    }
  }

  return (
    <Card className="mt-4">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {poi.imageUrl && (
            <img
              src={poi.imageUrl}
              alt={poi.name}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = "none"
              }}
            />
          )}
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground mb-2">
              {poi.name}
            </h3>
            
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              {poi.description}
            </p>

            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={handleDirections}>
                <Navigation className="w-4 h-4 mr-2" />
                Οδηγίες
              </Button>
              
              {poi.website && (
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={poi.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ιστοσελίδα
                  </a>
                </Button>
              )}
              
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <ExternalLink className="w-4 h-4 mr-2" />
                Μοίρασμα
              </Button>
              
              {onClose && (
                <Button variant="ghost" size="sm" onClick={onClose}>
                  Κλείσιμο
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
