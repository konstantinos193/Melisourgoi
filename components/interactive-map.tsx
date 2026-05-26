"use client"

import {
  MapSidebar,
  SimpleMap,
  POICard,
  useMapState,
  useFilteredPOI,
  DEFAULT_MAP_CENTER,
  DEFAULT_ZOOM,
} from "@/features/map"

export function InteractiveMap() {
  const {
    activeLayer,
    activeCategory,
    selectedPOI,
    setActiveLayer,
    setActiveCategory,
    setSelectedPOI,
  } = useMapState()

  const { filteredPOI, getPOIById } = useFilteredPOI(activeCategory)
  const selectedPOIData = selectedPOI ? getPOIById(selectedPOI) : undefined

  const handlePOIClose = () => {
    setSelectedPOI(null)
  }

  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <MapSidebar
              activeLayer={activeLayer}
              activeCategory={activeCategory}
              filteredPOIs={filteredPOI}
              selectedPOI={selectedPOI}
              onLayerChange={setActiveLayer}
              onCategoryChange={setActiveCategory}
              onPOISelect={setSelectedPOI}
            />
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <SimpleMap
              center={DEFAULT_MAP_CENTER}
              zoom={DEFAULT_ZOOM}
              selectedPOI={selectedPOIData}
            />
            
            {/* Selected POI Card */}
            {selectedPOIData && (
              <POICard
                poi={selectedPOIData}
                onClose={handlePOIClose}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
