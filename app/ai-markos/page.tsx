import { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, MapPin, Church } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Ο Άγιος Μάρκος | Μελισσουργοί",
  description: "Ο προστάτης του χωριού μας, Άγιος Μάρκος ο Ευαγγελιστής - ιστορία, παράδοση και πανηγύρι",
}

export default function AiMarkosPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Προστάτης του Χωριού
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Ο Άγιος Μάρκος
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Ο Άγιος Μάρκος ο Ευαγγελιστής είναι ο προστάτης του χωριού μας. 
              Η εκκλησία του, κτισμένη τον 18ο αιώνα, αποτελεί το πνευματικό κέντρο της κοινότητας.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Image */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/church.jpg"
                alt="Ιερός Ναός Αγίου Μάρκου"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Ιστορία & Παράδοση
              </h2>
              <div className="prose prose-lg text-muted-foreground space-y-4">
                <p>
                  Ο Ιερός Ναός του Αγίου Μάρκου αποτελεί το σημαντικότερο θρησκευτικό μνημείο 
                  του χωριού μας. Χτισμένος τον 18ο αιώνα με τοπική πέτρα, ο ναός διατηρεί 
                  σπουδαίες αγιογραφίες και ξυλόγλυπτο τέμπλο.
                </p>
                <p>
                  Ο Άγιος Μάρκος, ένας από τους τέσσερις Ευαγγελιστές, είναι ο συγγραφέας 
                  του δεύτερου Ευαγγελίου της Καινής Διαθήκης. Η μνήμη του τιμάται στις 25 Απριλίου.
                </p>
                <p>
                  Κάθε χρόνο, η κοινότητα γιορτάζει με λαμπρότητα την εορτή του Αγίου, 
                  με πανηγύρι που προσελκύει κόσμο από όλη την περιοχή.
                </p>
              </div>

              {/* Info Cards */}
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Εορτή</p>
                      <p className="text-sm text-muted-foreground">25 Απριλίου</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Τοποθεσία</p>
                      <p className="text-sm text-muted-foreground">Κέντρο χωριού</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="sm:col-span-2">
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Church className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Αρχιτεκτονικό Στυλ</p>
                      <p className="text-sm text-muted-foreground">Βυζαντινός ρυθμός, 18ος αιώνας</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Festival Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
              Το Πανηγύρι του Αϊ-Μάρκου
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Κάθε 25 Απριλίου, το χωριό μας γεμίζει ζωή με το παραδοσιακό πανηγύρι. 
              Μετά τη Θεία Λειτουργία, οι κάτοικοι και οι επισκέπτες συγκεντρώνονται 
              στην πλατεία για παραδοσιακό γλέντι με ζωντανή μουσική, χορό και 
              τοπικά εδέσματα.
            </p>
            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-xl bg-card">
                <p className="font-serif text-3xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground mt-1">Χρόνια παράδοσης</p>
              </div>
              <div className="p-6 rounded-xl bg-card">
                <p className="font-serif text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground mt-1">Επισκέπτες ετησίως</p>
              </div>
              <div className="p-6 rounded-xl bg-card">
                <p className="font-serif text-3xl font-bold text-primary">25</p>
                <p className="text-sm text-muted-foreground mt-1">Απριλίου</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
