"use client"

interface POIListProps {
  pois: any[] | undefined
  selectedPOI: number | null
  onPOISelect: (poiId: number) => void
}

export function POIList({ pois, selectedPOI, onPOISelect }: POIListProps) {
  return (
    <div>
      <div>
        <div>
          Σημεία Ενδιαφέροντος (0)
        </div>
      </div>
      <div>
        <div>
          Test POI 1
        </div>
        <div>
          Test POI 2
        </div>
      </div>
    </div>
  )
}
