"use client"

import { Layers } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { MapLayer, MapLayerType } from "../types"
import { MAP_LAYERS } from "../constants"

interface MapLayersProps {
  activeLayer: MapLayerType
  onLayerChange: (layer: MapLayerType) => void
}

export function MapLayers({ activeLayer, onLayerChange }: MapLayersProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Layers className="w-4 h-4 text-primary" />
          Επίπεδα Χάρτη
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {MAP_LAYERS.map((layer) => (
            <button
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors",
                activeLayer === layer.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {layer.label}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
