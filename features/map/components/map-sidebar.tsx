"use client"

import { MapLayers } from "./map-layers"
import { POICategories } from "./poi-categories"
// import { POIList } from "./poi-list"
import { DirectionsButton } from "./directions-button"
import type { MapLayerType, POICategoryFilterType, PointOfInterest } from "../types"

interface MapSidebarProps {
  activeLayer: MapLayerType
  activeCategory: POICategoryFilterType
  filteredPOIs: PointOfInterest[]
  selectedPOI: number | null
  onLayerChange: (layer: MapLayerType) => void
  onCategoryChange: (category: POICategoryFilterType) => void
  onPOISelect: (poiId: number) => void
}

export function MapSidebar({
  activeLayer,
  activeCategory,
  filteredPOIs,
  selectedPOI,
  onLayerChange,
  onCategoryChange,
  onPOISelect,
}: MapSidebarProps) {
  return (
    <div className="space-y-6">
      <MapLayers
        activeLayer={activeLayer}
        onLayerChange={onLayerChange}
      />

      <POICategories
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
      />

      <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm">
        <div className="px-6 pb-2">
          <div className="leading-none font-semibold text-base">
            Σημεία Ενδιαφέροντος ({filteredPOIs?.length || 0})
          </div>
        </div>
        <div className="px-6">
          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
            {filteredPOIs?.map((poi) => (
              <button
                key={poi.id}
                onClick={() => onPOISelect(poi.id)}
                className={`flex items-start gap-3 p-3 rounded-lg text-left transition-colors ${
                  selectedPOI === poi.id
                    ? "bg-primary/10 border border-primary"
                    : "bg-secondary/50 hover:bg-secondary"
                }`}
              >
                <div className="w-5 h-5 bg-primary/20 rounded flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm text-foreground">{poi.name}</p>
                  <p className="text-xs text-muted-foreground">{poi.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <DirectionsButton />
    </div>
  )
}
