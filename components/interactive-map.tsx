"use client"

import { useState } from "react"
import { MapPin, Church, TreePine, Building2, Utensils, Navigation, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const mapLayers = [
  { id: "roadmap", label: "Δρόμοι" },
  { id: "satellite", label: "Δορυφόρος" },
  { id: "terrain", label: "Ανάγλυφο" },
]

const pointsOfInterest = [
  {
    id: 1,
    name: "Ιερός Ναός Αγίου Μάρκου",
    category: "churches",
    icon: Church,
    description: "Προστάτης του χωριού",
  },
  {
    id: 2,
    name: "Κεντρική Πλατεία",
    category: "squares",
    icon: Building2,
    description: "Καρδιά του χωριού",
  },
  {
    id: 3,
    name: "Πανοραμική Θέα",
    category: "nature",
    icon: TreePine,
    description: "Θέα στα Τζουμέρκα",
  },
  {
    id: 4,
    name: "Ταβέρνα «Ο Πλάτανος»",
    category: "food",
    icon: Utensils,
    description: "Παραδοσιακή κουζίνα",
  },
  {
    id: 5,
    name: "Πέτρινο Γεφύρι",
    category: "nature",
    icon: MapPin,
    description: "Ιστορικό μνημείο",
  },
]

const categories = [
  { id: "all", label: "Όλα", icon: MapPin },
  { id: "churches", label: "Εκκλησίες", icon: Church },
  { id: "nature", label: "Φύση", icon: TreePine },
  { id: "squares", label: "Πλατείες", icon: Building2 },
  { id: "food", label: "Εστίαση", icon: Utensils },
]

export function InteractiveMap() {
  const [activeLayer, setActiveLayer] = useState("roadmap")
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedPOI, setSelectedPOI] = useState<number | null>(null)

  const filteredPOI = activeCategory === "all"
    ? pointsOfInterest
    : pointsOfInterest.filter((poi) => poi.category === activeCategory)

  const getMapUrl = () => {
    const baseUrl = "https://www.google.com/maps/embed"
    const params = new URLSearchParams({
      pb: "!1m18!1m12!1m3!1d12345.67890!2d21.1234!3d39.4567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDI3JzI0LjEiTiAyMcKwMDcnMjQuNCJF!5e0!3m2!1sel!2sgr!4v1234567890",
    })
    
    if (activeLayer === "satellite") {
      params.set("pb", params.get("pb")!.replace("!5e0", "!5e1"))
    } else if (activeLayer === "terrain") {
      params.set("pb", params.get("pb")!.replace("!5e0", "!5e2"))
    }
    
    return `${baseUrl}?${params.toString()}`
  }

  return (
    <section className="py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Map Layers */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Layers className="w-4 h-4 text-primary" />
                  Επίπεδα Χάρτη
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {mapLayers.map((layer) => (
                    <button
                      key={layer.id}
                      onClick={() => setActiveLayer(layer.id)}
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

            {/* Categories */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <MapPin className="w-4 h-4 text-primary" />
                  Κατηγορίες
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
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

            {/* Points of Interest */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Σημεία Ενδιαφέροντος ({filteredPOI.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                  {filteredPOI.map((poi) => (
                    <button
                      key={poi.id}
                      onClick={() => setSelectedPOI(poi.id)}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg text-left transition-colors",
                        selectedPOI === poi.id
                          ? "bg-primary/10 border border-primary"
                          : "bg-secondary/50 hover:bg-secondary"
                      )}
                    >
                      <poi.icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-sm text-foreground">{poi.name}</p>
                        <p className="text-xs text-muted-foreground">{poi.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Directions Button */}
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
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <div className="relative aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden shadow-lg border border-border">
              <iframe
                src={getMapUrl()}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Διαδραστικός Χάρτης Μελισσουργών"
                className="absolute inset-0"
              />
            </div>
            
            {/* Selected POI Info */}
            {selectedPOI && (
              <Card className="mt-4">
                <CardContent className="p-4">
                  {(() => {
                    const poi = pointsOfInterest.find((p) => p.id === selectedPOI)
                    if (!poi) return null
                    return (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <poi.icon className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-foreground">{poi.name}</h3>
                            <p className="text-sm text-muted-foreground">{poi.description}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a
                            href={`https://www.google.com/maps/search/${encodeURIComponent(poi.name + " Melissourgoi Greece")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Άνοιγμα στο Google Maps
                          </a>
                        </Button>
                      </div>
                    )
                  })()}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
