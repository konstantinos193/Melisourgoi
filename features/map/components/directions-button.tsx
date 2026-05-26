"use client"

import { Button } from "@/components/ui/button"
import { Navigation } from "lucide-react"

export function DirectionsButton() {
  return (
    <Button className="w-full" asChild>
      <a
        href="https://www.google.com/maps/dir/?api=1&destination=Melissourgoi,Greece"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Navigation className="w-4 h-4 mr-2" />
        Οδηγίες
      </a>
    </Button>
  )
}
