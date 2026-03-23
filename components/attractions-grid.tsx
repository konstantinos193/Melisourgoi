"use client"

import { useState } from "react"
import Image from "next/image"
import { Church, TreePine, Droplets, Building2, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", label: "Όλα", icon: MapPin },
  { id: "nature", label: "Φυσικά Αξιοθέατα", icon: TreePine },
  { id: "churches", label: "Εκκλησίες & Μοναστήρια", icon: Church },
  { id: "fountains", label: "Βρύσες & Γεφύρια", icon: Droplets },
  { id: "squares", label: "Πλατείες & Μνημεία", icon: Building2 },
]

const attractions = [
  {
    id: 1,
    title: "Ιερός Ναός Αγίου Μάρκου",
    category: "churches",
    description: "Ο προστάτης του χωριού μας. Βυζαντινής αρχιτεκτονικής με σπουδαίες αγιογραφίες του 18ου αιώνα.",
    image: "/images/church.jpg",
    location: "Κέντρο χωριού",
  },
  {
    id: 2,
    title: "Πέτρινο Γεφύρι του Ρέματος",
    category: "fountains",
    description: "Παραδοσιακό μονότοξο γεφύρι κατασκευασμένο το 1850 από τοπικούς τεχνίτες.",
    image: "/images/stone-bridge.jpg",
    location: "Νότια είσοδος",
  },
  {
    id: 3,
    title: "Βρύση της Πλατείας",
    category: "fountains",
    description: "Η κεντρική βρύση του χωριού, σημείο συνάντησης για γενιές κατοίκων.",
    image: "/images/fountain.jpg",
    location: "Κεντρική πλατεία",
  },
  {
    id: 4,
    title: "Μονοπάτι των Τζουμέρκων",
    category: "nature",
    description: "Σημασμένο μονοπάτι 8χλμ με εκπληκτική θέα στα βουνά και τη φύση της περιοχής.",
    image: "/images/hero-3.jpg",
    location: "Βόρεια πλαγιά",
  },
  {
    id: 5,
    title: "Πανοραμική Θέα",
    category: "nature",
    description: "Σημείο με απέραντη θέα προς τα Τζουμέρκα και την κοιλάδα του Αράχθου.",
    image: "/images/hero-1.jpg",
    location: "Ανατολική άκρη",
  },
  {
    id: 6,
    title: "Πλατεία Χωριού",
    category: "squares",
    description: "Η καρδιά του χωριού με τον αιωνόβιο πλάτανο και το παραδοσιακό καφενείο.",
    image: "/images/village-square.jpg",
    location: "Κέντρο χωριού",
  },
]

export function AttractionsGrid() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredAttractions = activeCategory === "all"
    ? attractions
    : attractions.filter((a) => a.category === activeCategory)

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all",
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

        {/* Attractions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAttractions.map((attraction) => (
            <Card
              key={attraction.id}
              className="group overflow-hidden bg-card hover:shadow-xl transition-all duration-300"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={attraction.image}
                  alt={attraction.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-medium bg-background/90 text-foreground rounded-full backdrop-blur-sm">
                    {categories.find((c) => c.id === attraction.category)?.label}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                  <MapPin className="w-4 h-4" />
                  <span>{attraction.location}</span>
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {attraction.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {attraction.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
