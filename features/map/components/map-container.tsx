"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ZoomIn, ZoomOut, Layers, Navigation } from "lucide-react"
import type { PointOfInterest, MapLayerType } from "../types"

interface MapContainerProps {
  center?: { lat: number; lng: number }
  zoom?: number
  layer: MapLayerType
  selectedPOI?: PointOfInterest
  className?: string
}

export function MapContainer({ 
  center = { lat: 39.50815, lng: 21.14745 }, // Updated coordinates
  zoom = 15, 
  layer, 
  selectedPOI, 
  className 
}: MapContainerProps) {
  const [currentZoom, setCurrentZoom] = useState(15) // Use consistent initial value
  const [currentCenter, setCurrentCenter] = useState({ lat: 39.50815, lng: 21.14745 }) // Use consistent initial value
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)
  const tilesRef = useRef<{ [key: string]: HTMLImageElement }>({})

  // Initialize props values on client side to prevent hydration mismatch
  useEffect(() => {
    setCurrentZoom(zoom)
    setCurrentCenter(center)
    setIsLoaded(true)
  }, [zoom, center])

  // Modern map tile URLs
  const tileUrls = {
    roadmap: "https://tile.openstreetmap.org",
    satellite: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile",
    terrain: "https://stamen-tiles-a.a.ssl.fastly.net/terrain"
  }

  const currentTileUrl = tileUrls[layer] || tileUrls.roadmap

  // Convert lat/lng to tile coordinates
  const latLngToTile = useCallback((lat: number, lng: number, zoom: number) => {
    const n = Math.pow(2, zoom)
    const x = (lng + 180) / 360 * n
    const y = (1 - Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)) / Math.PI) / 2 * n
    return { x: Math.floor(x), y: Math.floor(y) }
  }, [])

  // Convert tile coordinates to lat/lng
  const tileToLatLng = useCallback((x: number, y: number, zoom: number) => {
    const n = Math.pow(2, zoom)
    const lng = x / n * 360 - 180
    const latRad = Math.atan(Math.sinh(Math.PI * (1 - 2 * y / n)))
    const lat = latRad * 180 / Math.PI
    return { lat, lng }
  }, [])

  // Get visible tiles
  const getVisibleTiles = useCallback(() => {
    if (!mapRef.current) return []
    
    const width = mapRef.current.offsetWidth
    const height = mapRef.current.offsetHeight
    const centerTile = latLngToTile(currentCenter.lat, currentCenter.lng, currentZoom)
    
    const tiles = []
    const tilesX = Math.ceil(width / 256) + 2
    const tilesY = Math.ceil(height / 256) + 2
    const startX = centerTile.x - Math.floor(tilesX / 2)
    const startY = centerTile.y - Math.floor(tilesY / 2)
    
    for (let dy = 0; dy < tilesY; dy++) {
      for (let dx = 0; dx < tilesX; dx++) {
        const tileX = startX + dx
        const tileY = startY + dy
        tiles.push({ x: tileX, y: tileY, dx, dy })
      }
    }
    
    return tiles
  }, [currentCenter, currentZoom, latLngToTile])

  // Smooth zoom
  const handleZoom = useCallback((delta: number) => {
    const newZoom = Math.max(1, Math.min(18, currentZoom + delta))
    if (newZoom !== currentZoom) {
      setCurrentZoom(newZoom)
    }
  }, [currentZoom])

  // Smooth pan
  const handlePan = useCallback((dx: number, dy: number) => {
    const centerTile = latLngToTile(currentCenter.lat, currentCenter.lng, currentZoom)
    const newCenterTile = {
      x: centerTile.x - dx / 256,
      y: centerTile.y - dy / 256
    }
    const newCenter = tileToLatLng(newCenterTile.x, newCenterTile.y, currentZoom)
    setCurrentCenter(newCenter)
  }, [currentCenter, currentZoom, latLngToTile, tileToLatLng])

  // Mouse handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
    e.preventDefault()
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return
    
    const dx = e.clientX - dragStart.x
    const dy = e.clientY - dragStart.y
    
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      handlePan(dx, dy)
      setDragStart({ x: e.clientX, y: e.clientY })
    }
  }, [isDragging, dragStart, handlePan])

  const handleMouseUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  // Touch handlers for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setIsDragging(true)
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
    }
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return
    
    const dx = e.touches[0].clientX - dragStart.x
    const dy = e.touches[0].clientY - dragStart.y
    
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      handlePan(dx, dy)
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY })
    }
  }, [isDragging, dragStart, handlePan])

  // Wheel zoom
  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -1 : 1
    handleZoom(delta)
  }, [handleZoom])

  // Reset to center
  const resetToCenter = useCallback(() => {
    setCurrentCenter(center)
    setCurrentZoom(zoom)
    setMapOffset({ x: 0, y: 0 })
  }, [center, zoom])

  const tiles = getVisibleTiles()

  return (
    <div className={`relative ${className}`}>
      <div className="aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-border bg-gray-100">
        <div 
          ref={mapRef}
          className="relative w-full h-full overflow-hidden"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
          onWheel={handleWheel}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          {/* Map Tiles */}
          <div className="absolute inset-0">
            {tiles.map(({ x, y, dx, dy }) => {
              const tileUrl = `${currentTileUrl}/${currentZoom}/${x}/${y}.png`
              return (
                <div
                  key={`${x}-${y}`}
                  className="absolute transition-all duration-300"
                  style={{
                    left: `${dx * 256}px`,
                    top: `${dy * 256}px`,
                    width: '256px',
                    height: '256px'
                  }}
                >
                  <img
                    src={tileUrl}
                    alt={`Map tile ${x},${y}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                    onLoad={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.opacity = '1'
                    }}
                    style={{ opacity: 0, transition: 'opacity 0.3s' }}
                  />
                </div>
              )
            })}
          </div>

          {/* POI Markers */}
          {selectedPOI && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative">
                <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-white shadow-lg animate-pulse"></div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white px-3 py-1 rounded-lg text-sm font-medium shadow-lg whitespace-nowrap">
                  {selectedPOI.name}
                </div>
              </div>
            </div>
          )}

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => handleZoom(1)}
              className="bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => handleZoom(-1)}
              className="bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={resetToCenter}
              className="bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
            >
              <Navigation className="w-4 h-4" />
            </Button>
          </div>

          {/* Layer Indicator */}
          <div className="absolute top-4 left-4 z-20">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-3 text-sm">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  <span className="font-medium">
                    {layer === 'roadmap' && 'Δρόμοι'}
                    {layer === 'satellite' && 'Δορυφόρος'}
                    {layer === 'terrain' && 'Ανάγλυφο'}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Zoom Level */}
          <div className="absolute bottom-4 left-4 z-20">
            <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-2 text-sm">
                <span className="font-medium">Zoom: {currentZoom}</span>
              </CardContent>
            </Card>
          </div>

          {/* Loading indicator */}
          {!isLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading map...</p>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Map attribution */}
      <div className="absolute bottom-4 right-4 z-20">
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-2 text-xs text-gray-600">
            Powered by OpenStreetMap
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
