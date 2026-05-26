"use client"

import { MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { POICategory, POICategoryFilterType } from "../types"
import { POI_CATEGORIES, ALL_CATEGORIES_FILTER } from "../constants"

interface POICategoriesProps {
  activeCategory: POICategoryFilterType
  onCategoryChange: (category: POICategoryFilterType) => void
}

export function POICategories({ activeCategory, onCategoryChange }: POICategoriesProps) {
  const allCategories = [ALL_CATEGORIES_FILTER, ...POI_CATEGORIES]

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <MapPin className="w-4 h-4 text-primary" />
          Κατηγορίες
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {allCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-left transition-colors",
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              <cat.icon className="w-4 h-4" />
              {cat.label}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
