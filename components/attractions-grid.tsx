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
  { id: "museums", label: "Μουσεία & Μνημεία", icon: Building2 },
  { id: "fountains", label: "Βρύσες & Γεφύρια", icon: Droplets },
  { id: "squares", label: "Πλατείες", icon: MapPin },
]

const attractions = [
  {
    id: 1,
    title: "Τζουμέρκα & Πίνδος",
    category: "nature",
    description: "Ανάμεσα σε δύο υπέροχα βουνά, οι Μελισσουργοί έχουν πολλά να μας προσφέρουν. Από τη μια πλευρά στέκουν καμαρωτά τα Τζουμέρκα και από την άλλη η Πίνδος, με την κορυφή της, την Κακαρδίτσα, να ορθώνεται στα 2.429 μέτρα.",
    image: "/images/attractions/vouna-1.jpg",
    location: "Γύρω από το χωριό",
  },
  {
    id: 2,
    title: "Καταρράκτης Κεφαλόβρυσο",
    category: "nature",
    description: "Αξίζει να περπατήσουμε μέχρι τον 350 μέτρων καταρράκτη, το Κεφαλόβρυσο. Πανέμορφος είναι και ο καταρράκτης στο Κρυονέρι, με την διαδρομή να μας μαγεύει.",
    image: "/images/attractions/vouna-2.jpg",
    location: "Μονοπάτι στο βουνό",
  },
  {
    id: 3,
    title: "Μοναστήρι Παναγίας",
    category: "churches",
    description: "Σε λιγότερο από 30 λεπτά πεζοπορίας, κτισμένο στη θέση βυζαντινής μονής, σώζεται επισκευασμένο το καθολικό της μονής (κτίσμα του 1745) με τοιχογραφίες του 1761.",
    image: "/images/attractions/ekklisia-1.jpg",
    location: "30 λεπτά από το χωριό",
  },
  {
    id: 4,
    title: "Ιερός Ναός Αγ. Νικολάου",
    category: "churches",
    description: "Τρίκλιτη θολωτή βασιλική χωρίς τρούλλο. Κτίστηκε το 1778, ανακατασκευάστηκε μετά την πυρπόληση του 1821. Εσωτερικά κατάγραφος από τοιχογραφίες του 1846 με θαυμάσιο ξυλόγλυπτο τέμπλο.",
    image: "/images/hero/hero-8.jpg",
    location: "Κέντρο χωριού",
  },
  {
    id: 5,
    title: "Εκκλησία Αγ. Μάρκου",
    category: "churches",
    description: "Μέσα στο χωριό και με πρόσβαση από πανέμορφα πλακόστρωτα μονοπάτια, η Εκκλησία του Αγ. Μάρκου αποτελεί τον προστάτη του χωριού μας.",
    image: "/images/hero/hero-6.jpg",
    location: "Κέντρο χωριού",
  },
  {
    id: 6,
    title: "Ιερός Ναός Πάτερ Κοσμά",
    category: "churches",
    description: "Σε προνομιακή θέση και με μοναδική, πανοραμική θέα, βρίσκεται ο Ιερός Ναός του Πάτερ Κοσμά.",
    image: "/images/attractions/vouna-3.jpg",
    location: "Πάνω μέρος χωριού",
  },
  {
    id: 7,
    title: "Ιερός Ναός Προφήτη Ηλία",
    category: "churches",
    description: "Μέσα από ένα υπέροχο ελατόδασος, περίπου 1 ώρα από το χωριό, υπάρχει ο Ιερός Ναός του Προφήτη Ηλία.",
    image: "/images/hero/hero-3.jpg",
    location: "1 ώρα από το χωριό",
  },
  {
    id: 8,
    title: "Μουσείο Εθνικής Αντίστασης",
    category: "museums",
    description: "Βρίσκεται δίπλα στην κεντρική πλατεία του χωριού και στεγάζει τεκμήρια από την περίοδο της Εθνικής Αντίστασης.",
    image: "/images/attractions/mouseio-2.jpg",
    location: "Κεντρική πλατεία",
  },
  {
    id: 9,
    title: "Λαογραφικό Μουσείο",
    category: "museums",
    description: "Στην πλατεία της Παναγιάς, φιλοξενεί αντικείμενα και εργαλεία της παραδοσιακής ζωής του χωριού.",
    image: "/images/attractions/mouseio-1.jpg",
    location: "Πλατεία Παναγιάς",
  },
  {
    id: 10,
    title: "Μνημεία του Χωριού",
    category: "museums",
    description: "Στο Αλώνι υπάρχει το άγαλμα του στρατιώτη για τους Αγωνιστές της Εθνικής Αντίστασης. Στην Παναγιά η προτομή της Μάνας. Πάνω από τον Άι Μάρκο το μνημείο «Έπεσαν Υπέρ Πατρίδος» με τον επιβλητικό αετό.",
    image: "/images/hero/hero-4.jpg",
    location: "Διάφορα σημεία",
  },
  {
    id: 11,
    title: "Βρύσες του Χωριού",
    category: "fountains",
    description: "Το νερό είναι ένα δώρο που η φύση δεν το τσιγκουνεύτηκε στους Μελισσουργούς. Πολλές είναι οι βρύσες με τρεχούμενο νερό μέσα στο χωριό και αρκετά τα ρέματα γύρω του.",
    image: "/images/attractions/vrysi-1.jpg",
    location: "Σε όλο το χωριό",
  },
  {
    id: 12,
    title: "Γεφύρι Κοφερίτας",
    category: "fountains",
    description: "Το πετρόκτιστο γεφύρι της Κοφερίτας στέκει αγέροχο κόντρα στο χρόνο και στα δύσκολα καιρικά φαινόμενα.",
    image: "/images/attractions/gefyri-1.jpg",
    location: "Κοφερίτα",
  },
  {
    id: 13,
    title: "Πλατεία Εθνικής Αντίστασης",
    category: "squares",
    description: "Στο κέντρο του χωριού, η πλακόστρωτη πλατεία (Μαγαζιά) με τις βρύσες και τα πλατάνια. Εκεί υπάρχουν οι ταβέρνες του χωριού για καφέ, ποτό και φαγητό.",
    image: "/images/attractions/plateia-1.jpg",
    location: "Κέντρο χωριού",
  },
  {
    id: 14,
    title: "Πλατεία Κάμπου",
    category: "squares",
    description: "Λίγο πιο πάνω, η πλακόστρωτη πλατεία του Κάμπου, με τις βρύσες και την ταβέρνα.",
    image: "/images/attractions/plateia-2.jpg",
    location: "Κάμπος",
  },
  {
    id: 15,
    title: "Πλατεία Παναγιάς",
    category: "squares",
    description: "Στο κάτω μέρος του χωριού, με το φυσικό γρασίδι της και το παραδοσιακό τουριστικό περίπτερο – αναψυκτήριο.",
    image: "/images/attractions/plateia-3.jpg",
    location: "Κάτω μέρος χωριού",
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
