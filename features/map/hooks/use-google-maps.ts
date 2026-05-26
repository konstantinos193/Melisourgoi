"use client"

import { useMemo } from "react"
import type { MapLayerType, PointOfInterest } from "../types"
import { GOOGLE_MAPS_CONFIG, MAP_CONFIG } from "../constants"

interface MapUrlOptions {
  center?: { lat: number; lng: number }
  zoom?: number
  layer?: MapLayerType
  selectedPOI?: PointOfInterest
}

export function useGoogleMaps() {
  const generateMapUrl = (options: MapUrlOptions = {}) => {
    const {
      center = GOOGLE_MAPS_CONFIG.defaultCenter,
      zoom = GOOGLE_MAPS_CONFIG.defaultZoom,
      layer = "roadmap",
      selectedPOI,
    } = options

    const params = new URLSearchParams({
      key: GOOGLE_MAPS_CONFIG.apiKey,
      center: `${center.lat},${center.lng}`,
      zoom: zoom.toString(),
      maptype: layer,
      language: "el",
      region: "GR",
    })

    // Add marker if POI is selected
    if (selectedPOI?.coordinates) {
      params.append(
        "markers",
        `color:red|label:•|${selectedPOI.coordinates.lat},${selectedPOI.coordinates.lng}`
      )
    }

    return `${GOOGLE_MAPS_CONFIG.baseUrl}?${params.toString()}`
  }

  const generateDirectionsUrl = (destination: string) => {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`
  }

  const generateSearchUrl = (query: string) => {
    return `https://www.google.com/maps/search/${encodeURIComponent(query)}`
  }

  return {
    generateMapUrl,
    generateDirectionsUrl,
    generateSearchUrl,
  }
}
