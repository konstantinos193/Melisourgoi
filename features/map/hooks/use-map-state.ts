"use client"

import { useState } from "react"
import type { MapState, POICategoryFilterType, MapLayerType } from "../types"

const initialState: MapState = {
  activeLayer: "roadmap",
  activeCategory: "all",
  selectedPOI: null,
}

export function useMapState() {
  const [state, setState] = useState<MapState>(initialState)

  const setActiveLayer = (layer: MapLayerType) => {
    setState(prev => ({ ...prev, activeLayer: layer }))
  }

  const setActiveCategory = (category: POICategoryFilterType) => {
    setState(prev => ({ ...prev, activeCategory: category }))
  }

  const setSelectedPOI = (poiId: number | null) => {
    setState(prev => ({ ...prev, selectedPOI: poiId }))
  }

  return {
    ...state,
    setActiveLayer,
    setActiveCategory,
    setSelectedPOI,
  }
}
