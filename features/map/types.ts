import { LucideIcon } from "lucide-react"

export interface PointOfInterest {
  id: number
  name: string
  category: POICategoryType
  description: string
  coordinates?: {
    lat: number
    lng: number
  }
  imageUrl?: string
  website?: string
}

export interface MapLayer {
  id: MapLayerType
  label: string
}

export interface POICategory {
  id: POICategoryType
  label: string
  icon: LucideIcon
  description?: string
}

export type POICategoryType = "churches" | "squares" | "nature" | "food"
export type MapLayerType = "roadmap" | "satellite" | "terrain"
export type POICategoryFilterType = POICategoryType | "all"

export interface MapState {
  activeLayer: MapLayerType
  activeCategory: POICategoryFilterType
  selectedPOI: number | null
  mapCenter?: {
    lat: number
    lng: number
  }
  zoom?: number
}
