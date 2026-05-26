import type { MapLayerType } from "../types"
import { GOOGLE_MAPS_CONFIG, DEFAULT_MAP_CENTER, DEFAULT_ZOOM } from "../constants"

export function useMapUrl(activeLayer: MapLayerType) {
  const getMapUrl = () => {
    const params = new URLSearchParams({
      key: GOOGLE_MAPS_CONFIG.apiKey,
      center: `${DEFAULT_MAP_CENTER.lat},${DEFAULT_MAP_CENTER.lng}`,
      zoom: DEFAULT_ZOOM.toString(),
      maptype: activeLayer,
      language: "el",
      region: "GR",
    })
    
    return `${GOOGLE_MAPS_CONFIG.baseUrl}?${params.toString()}`
  }

  return { getMapUrl }
}
