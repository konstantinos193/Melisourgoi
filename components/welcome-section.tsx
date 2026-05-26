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
    value: "72χλμ",
    label: "από την Άρτα",
  },
  {
    icon: Users,
    value: "419",
    label: "Κάτοικοι (2011)",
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
                Οι Μελισσουργοί είναι χωριό του νομού Άρτας χτισμένο σε υψόμετρο 870m στις πλαγιές των
                Τζουμέρκων. Είναι το βορειότερο χωριό του νομού και απέχει από την πόλη της Άρτας 72 χλμ.
              </p>
              <p>
                Οι Μελισσουργοί αποτελούσαν μέχρι και το 2010 ξεχωριστή κοινότητα
                που καταλάμβανε έκταση 36,5 km² και συνόρευε με τον δήμο Αγνάντων και με τους νομούς
                Τρικάλων και Ιωαννίνων. Μετά το σχέδιο Καλλικράτης ανήκουν στο Δήμο Κεντρικών Τζουμέρκων
                ως ξεχωριστή δημοτική κοινότητα.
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
