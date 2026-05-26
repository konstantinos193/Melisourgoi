import type { POICategoryFilterType, PointOfInterest } from "../types"
import { POINTS_OF_INTEREST } from "../constants"

export function useFilteredPOI(activeCategory: POICategoryFilterType) {
  const filteredPOI = activeCategory === "all"
    ? POINTS_OF_INTEREST
    : POINTS_OF_INTEREST.filter((poi) => poi.category === activeCategory)

  const getPOIById = (id: number): PointOfInterest | undefined => {
    return POINTS_OF_INTEREST.find((poi) => poi.id === id)
  }

  return { filteredPOI, getPOIById }
}
