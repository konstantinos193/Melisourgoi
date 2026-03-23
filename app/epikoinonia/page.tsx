import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Επικοινωνία | Μελισσουργοί",
  description: "Επικοινωνήστε μαζί μας - Μελισσουργοί, Τζουμέρκα, Νομός Άρτας",
}

const contactInfo = [
  {
    icon: MapPin,
    title: "Διεύθυνση",
    details: ["Μελισσουργοί", "Τ.Κ. 47044, Νομός Άρτας", "Ήπειρος, Ελλάδα"],
  },
  {
    icon: Phone,
    title: "Τηλέφωνο",
    details: ["PLACEHOLDER", "PLACEHOLDER"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["PLACEHOLDER", "PLACEHOLDER"],
  },
  {
    icon: Clock,
    title: "Ώρες Επικοινωνίας",
    details: ["Δευτέρα - Παρασκευή: 09:00 - 17:00", "Σαββατοκύριακο: 10:00 - 14:00"],
  },
]

export default function ContactPage() {
  return (
    <main>
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <span className="text-primary text-sm font-medium tracking-[0.2em] uppercase">
              Επικοινωνήστε μαζί μας
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mt-4 mb-6 text-balance">
              Επικοινωνία
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Έχετε ερωτήσεις ή θέλετε να μάθετε περισσότερα για το χωριό μας; 
              Μη διστάσετε να επικοινωνήσετε μαζί μας.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Στοιχεία Επικοινωνίας
              </h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="bg-card">
                    <CardHeader className="pb-2">
                      <CardTitle className="flex items-center gap-2 text-base font-medium text-foreground">
                        <info.icon className="w-5 h-5 text-primary" />
                        {info.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-muted-foreground text-sm">
                          {detail}
                        </p>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                Φόρμα Επικοινωνίας
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
            Βρείτε μας στον Χάρτη
          </h2>
          <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12345.67890!2d21.1234!3d39.4567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDI3JzI0LjEiTiAyMcKwMDcnMjQuNCJF!5e0!3m2!1sel!2sgr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Χάρτης Μελισσουργών"
              className="absolute inset-0"
            />
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
