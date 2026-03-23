import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Νέα | Μελισσουργοί",
  description: "Λεπτομέρειες για την ανακοίνωση από το χωριό Μελισσουργοί",
}

export default function NewsItemPage({ params }: { params: { id: string } }) {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <Link 
              href="/nea" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Επιστροφή στα νέα
            </Link>
            
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Τίτλος Νέου #{params.id}
            </h1>
            
            <div className="flex items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>25 Απριλίου 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>10:30</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="p-8">
                <div className="prose prose-lg max-w-none">
                  <p>
                    Αυτό είναι ένα προσωρινό περιεχόμενο για το νέο με ID #{params.id}. 
                    Εδώ θα εμφανίζονται οι πλήρεις λεπτομέρειες της ανακοίνωσης όταν το περιεχόμενο 
                    είναι διαθέσιμο.
                  </p>
                  <p>
                    Το περιεχόμενο αυτό θα πρέπει να αντλείται από μια βάση δεδομένων ή από 
                    αρχεία markdown που περιέχουν τις πλήρεις ανακοινώσεις του χωριού.
                  </p>
                  <h2>Επόμενα Βήματα</h2>
                  <ul>
                    <li>Υλοποίηση δυναμικής ανάλωσης περιεχομένου</li>
                    <li>Σύνδεση με βάση δεδομένων για τα νέα</li>
                    <li>Προσθήκη εικόνων και πολυμέσων</li>
                    <li>Σύστημα σχολίων και αλληλεπίδρασης</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
