"use client"

import { useCallback } from "react"
import type { PointOfInterest } from "../types"
import { DEFAULT_MAP_CENTER } from "../constants"

export function useMapInteractions() {
  const focusOnPOI = useCallback((poi: PointOfInterest) => {
    if (!poi.coordinates) return

    // In a real implementation, this would:
    // 1. Center the map on the POI coordinates
    // 2. Zoom to an appropriate level
    // 3. Show a popup/marker
    // 4. Update URL state for shareability
    
    const mapElement = document.querySelector("iframe")
    if (mapElement) {
      // For iframe implementation, we might need to postMessage
      // or use a proper map library like Mapbox/Leaflet
      console.log("Focusing on POI:", poi.name, poi.coordinates)
    }
  }, [])

  const resetMapView = useCallback(() => {
    // Reset map to default center and zoom
    console.log("Resetting map view to:", DEFAULT_MAP_CENTER)
  }, [])

  const shareLocation = useCallback((poi: PointOfInterest) => {
    if (!poi.coordinates) return

    const shareData = {
      title: poi.name,
      text: poi.description,
      url: `${window.location.origin}/xartis?poi=${poi.id}`,
    }

    if (navigator.share) {
      navigator.share(shareData)
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareData.url)
    }
  }, [])

  return {
    focusOnPOI,
    resetMapView,
    shareLocation,
  }
}
