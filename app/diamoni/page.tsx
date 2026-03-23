import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Bed, Utensils, Coffee, Phone, MapPin, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Διαμονή & Εστίαση | Μελισσουργοί",
  description: "Καταλύματα και ταβέρνες στους Μελισσουργούς - παραδοσιακή φιλοξενία στα Τζουμέρκα",
}

const accommodations = [
  {
    name: "Ξενώνας «Το Λιθόκτιστο»",
    type: "Παραδοσιακός Ξενώνας",
    description: "Πέτρινος ξενώνας με θέα στα βουνά. Δωμάτια με τζάκι, παραδοσιακή διακόσμηση και πλούσιο πρωινό.",
    image: "/images/hero-1.jpg",
    rating: 4.8,
    phone: "+30 26810 12345",
  },
  {
    name: "Αγρόκτημα Τζουμέρκων",
    type: "Αγροτουριστικό Κατάλυμα",
    description: "Γνησιά εμπειρία αγροτουρισμού. Ζήστε τη ζωή στο χωριό, γευτείτε τοπικά προϊόντα από το κτήμα.",
    image: "/images/village-square.jpg",
    rating: 4.6,
    phone: "+30 26810 23456",
  },
]

const restaurants = [
  {
    name: "Ταβέρνα «Ο Πλάτανος»",
    type: "Παραδοσιακή Ταβέρνα",
    description: "Σπιτικά φαγητά με τοπικές συνταγές. Πίτες, κρέατα της ώρας, χωριάτικη σαλάτα με φέτα Τζουμέρκων.",
    image: "/images/village-square.jpg",
    rating: 4.9,
    phone: "+30 26810 34567",
  },
  {
    name: "Καφενείο της Πλατείας",
    type: "Παραδοσιακό Καφενείο",
    description: "Ελληνικός καφές, τσίπουρο με μεζέδες, γλυκά του κουταλιού. Το στέκι των ντόπιων.",
    image: "/images/fountain.jpg",
    rating: 4.7,
    phone: "+30 26810 45678",
  },
]

export default function AccommodationPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Φιλοξενία
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Διαμονή & Εστίαση
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Απολαύστε τη γνήσια ηπειρώτικη φιλοξενία. Παραδοσιακοί ξενώνες, 
              αγροτουριστικά καταλύματα και ταβέρνες με αυθεντικές γεύσεις.
            </p>
          </div>
        </div>
      </section>

      {/* Accommodations Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Bed className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Καταλύματα
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {accommodations.map((place, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-square md:aspect-auto overflow-hidden">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col">
                    <div className="flex items-center gap-1 text-accent mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-medium text-sm">{place.rating}</span>
                    </div>
                    <span className="text-primary text-sm font-medium mb-1">{place.type}</span>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {place.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                      {place.description}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <a href={`tel:${place.phone}`} className="hover:text-primary transition-colors">
                        {place.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Utensils className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Εστιατόρια & Καφενεία
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {restaurants.map((place, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-square md:aspect-auto overflow-hidden">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col">
                    <div className="flex items-center gap-1 text-accent mb-2">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-medium text-sm">{place.rating}</span>
                    </div>
                    <span className="text-primary text-sm font-medium mb-1">{place.type}</span>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {place.name}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                      {place.description}
                    </p>
                    <div className="flex items-center gap-2 mt-4 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4" />
                      <a href={`tel:${place.phone}`} className="hover:text-primary transition-colors">
                        {place.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Local Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Coffee className="w-6 h-6 text-primary" />
            <h2 className="font-serif text-3xl font-bold text-foreground">
              Τοπικά Προϊόντα
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {["Μέλι Τζουμέρκων", "Τυρί Φέτα ΠΟΠ", "Τσίπουρο", "Βότανα Βουνού"].map((product, index) => (
              <Card key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{["🍯", "🧀", "🍶", "🌿"][index]}</span>
                </div>
                <h3 className="font-medium text-foreground">{product}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
