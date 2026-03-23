"use client"

import Image from "next/image"
import { MapPin, Mountain, Users, Compass } from "lucide-react"

const stats = [
  {
    icon: Mountain,
    value: "870μ",
    label: "Υψόμετρο",
  },
  {
    icon: MapPin,
    value: "45χλμ",
    label: "από την Άρτα",
  },
  {
    icon: Users,
    value: "~200",
    label: "Κάτοικοι",
  },
  {
    icon: Compass,
    value: "Ήπειρος",
    label: "Περιφέρεια",
  },
]

export function WelcomeSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Καλωσήρθατε
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6 text-balance">
              Ανακαλύψτε τους Μελισσουργούς
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Οι Μελισσουργοί είναι ένα γραφικό ορεινό χωριό στις πλαγιές των Τζουμέρκων, 
                στον νομό Άρτας. Με πλούσια ιστορία που χρονολογείται από τη βυζαντινή εποχή, 
                το χωριό μας συνδυάζει την παραδοσιακή αρχιτεκτονική με την απαράμιλλη φυσική ομορφιά.
              </p>
              <p>
                Περπατήστε στα καλντερίμια, επισκεφθείτε τις πέτρινες εκκλησίες, 
                απολαύστε τη θέα στα βουνά και γνωρίστε τη φιλοξενία των κατοίκων. 
                Εδώ ο χρόνος κυλά με τον δικό του ρυθμό.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="font-serif text-2xl font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/village-square.jpg"
                alt="Πλατεία Μελισσουργών"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10" />
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/10 rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
