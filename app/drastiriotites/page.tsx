import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Footprints, Mountain, Camera, Bike, TreePine, Bird } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Δραστηριότητες | Μελισσουργοί",
  description: "Πεζοπορία, ορειβασία, φωτογραφία φύσης και άλλες δραστηριότητες στα Τζουμέρκα",
}

const activities = [
  {
    icon: Footprints,
    title: "Πεζοπορία",
    description: "Σημασμένα μονοπάτια διαφόρων επιπέδων δυσκολίας, από εύκολες διαδρομές για οικογένειες μέχρι απαιτητικές διαδρομές για έμπειρους πεζοπόρους.",
    image: "/images/hero-3.jpg",
  },
  {
    icon: Mountain,
    title: "Ορειβασία",
    description: "Αναρριχηθείτε στις κορυφές των Τζουμέρκων και απολαύστε την απέραντη θέα. Οργανωμένες εκδρομές με πιστοποιημένους οδηγούς.",
    image: "/images/hero-1.jpg",
  },
  {
    icon: Camera,
    title: "Φωτογραφία Φύσης",
    description: "Ιδανικές συνθήκες για φωτογραφία τοπίου, άγριας ζωής και αστροφωτογραφία. Μοναδικά σημεία λήψης.",
    image: "/images/village-square.jpg",
  },
  {
    icon: Bird,
    title: "Παρατήρηση Πουλιών",
    description: "Η περιοχή φιλοξενεί σπάνια είδη πουλιών. Ιδανική για birdwatching σε όλες τις εποχές.",
    image: "/images/hero-3.jpg",
  },
  {
    icon: Bike,
    title: "Ποδηλασία Βουνού",
    description: "Χωματόδρομοι και μονοπάτια κατάλληλα για mountain bike. Ενοικίαση ποδηλάτων διαθέσιμη.",
    image: "/images/hero-1.jpg",
  },
  {
    icon: TreePine,
    title: "Βοτανολογικές Διαδρομές",
    description: "Γνωρίστε τα αρωματικά φυτά και βότανα της περιοχής με τη βοήθεια εξειδικευμένων ξεναγών.",
    image: "/images/village-square.jpg",
  },
]

export default function ActivitiesPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Περιπέτεια
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Δραστηριότητες
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Τα Τζουμέρκα προσφέρουν ατελείωτες δυνατότητες για υπαίθριες δραστηριότητες. 
              Από ήπιες βόλτες μέχρι έντονη περιπέτεια, θα βρείτε κάτι για κάθε γούστο.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={activity.image}
                    alt={activity.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <div className="p-2 rounded-full bg-primary-foreground/20 backdrop-blur-sm">
                      <activity.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {activity.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {activity.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Έτοιμοι για Περιπέτεια;
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-primary-foreground/80">
            Επικοινωνήστε μαζί μας για να οργανώσουμε τη δική σας εμπειρία στα Τζουμέρκα. 
            Προσφέρουμε οργανωμένες εκδρομές και εξατομικευμένα προγράμματα.
          </p>
          <a
            href="/epikoinonia"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary-foreground text-primary font-medium hover:bg-primary-foreground/90 transition-colors"
          >
            Επικοινωνήστε μαζί μας
          </a>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
