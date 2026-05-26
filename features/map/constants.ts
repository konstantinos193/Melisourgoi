import { MapPin, Church, TreePine, Building2, Utensils } from "lucide-react"
import type { MapLayer, POICategory, PointOfInterest } from "./types"

export const MAP_LAYERS: MapLayer[] = [
  { id: "roadmap", label: "Δρόμοι" },
  { id: "satellite", label: "Δορυφόρος" },
  { id: "terrain", label: "Ανάγλυφο" },
]

export const DEFAULT_MAP_CENTER = {
  lat: 39.50805,
  lng: 21.14759,
}

export const DEFAULT_ZOOM = 15

export const GOOGLE_MAPS_CONFIG = {
  baseUrl: "https://www.google.com/maps/embed/v1/view",
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  defaultCenter: DEFAULT_MAP_CENTER,
  defaultZoom: DEFAULT_ZOOM,
}

export const POI_CATEGORIES: POICategory[] = [
  { 
    id: "churches", 
    label: "Εκκλησίες", 
    icon: Church,
    description: "Ιστορικοί ναοί και θρησκευτικά μνημεία"
  },
  { 
    id: "nature", 
    label: "Φύση", 
    icon: TreePine,
    description: "Φυσικά τοπία και σημεία φυσικής ομορφιάς"
  },
  { 
    id: "squares", 
    label: "Πλατείες", 
    icon: Building2,
    description: "Κεντρικοί χώροι συνάντησης"
  },
  { 
    id: "food", 
    label: "Εστίαση", 
    icon: Utensils,
    description: "Ταβέρνες και εστιατόρια παραδοσιακής κουζίνας"
  },
]

export const ALL_CATEGORIES_FILTER = {
  id: "all" as const,
  label: "Όλα", 
  icon: MapPin,
  description: "Όλες οι κατηγορίες σημείων ενδιαφέροντος"
}

export const POINTS_OF_INTEREST: PointOfInterest[] = [
  {
    id: 1,
    name: "Ιερός Ναός Αγίου Μάρκου",
    category: "churches",
    description: "Ο κεντρικός ναός του χωριού, πολιούχος Μελισσουργών. Χτισμένος το 1814 με πελεκητή πέτρα και ξυλόγλυπτο τέμπλο.",
    coordinates: { lat: 39.50815, lng: 21.14745 },
    imageUrl: "/images/church-st-markos.jpg",
  },
  {
    id: 2,
    name: "Κεντρική Πλατεία",
    category: "squares",
    description: "Η καρδιά του χωριού με τον μεγάλο πλάτανο και την κρήνη. Συνάντηση των κατοίκων και κέντρο της κοινωνικής ζωής.",
    coordinates: { lat: 39.50805, lng: 21.14759 },
    imageUrl: "/images/central-square.jpg",
  },
  {
    id: 3,
    name: "Πανοραμική Θέα Τζουμέρκων",
    category: "nature",
    description: "Από την ανατολική άκρη του χωριού προσφέρει εκπληκτική θέα στην οροσειρά των Τζουμέρκων και την κοιλάδα του Άραχθου.",
    coordinates: { lat: 39.4580, lng: 21.1250 },
    imageUrl: "/images/panoramic-view.jpg",
  },
  {
    id: 4,
    name: "Ταβέρνα Ο Πλάτανος",
    category: "food",
    description: "Παραδοσιακή ταβέρνα κάτω από αιωνόβιο πλατάνο. Γνωστή για τις χειροποίητες πίτες και το τοπικό κρασί.",
    coordinates: { lat: 39.4565, lng: 21.1242 },
    website: "https://www.o-platanos-melissourgoi.gr",
  },
  {
    id: 5,
    name: "Πέτρινο Γεφύρι Άραχθου",
    category: "nature",
    description: "Βυζαντινό πέτρινο γεφύρι του 18ου αιώνα. Σημαντικό μνημείο παραδοσιακής αρχιτεκτονικής.",
    coordinates: { lat: 39.4550, lng: 21.1220 },
    imageUrl: "/images/stone-bridge.jpg",
  },
  {
    id: 6,
    name: "Λουτρά Μελισσουργών",
    category: "nature",
    description: "Φυσικές θερμές πηγές με θεραπευτικές ιδιότητες. Γνωστές από την αρχαιότητα για τα οφέλη τους.",
    coordinates: { lat: 39.4520, lng: 21.1280 },
    imageUrl: "/images/hot-springs.jpg",
  },
  {
    id: 7,
    name: "Λαογραφικό Μουσείο",
    category: "squares",
    description: "Μουσείο που στεγάζεται σε παλαιό αρχοντικό. Εκθέτει παραδοσιακά εργαλεία, ενδυμασίες και αντικείμενα καθημερινής ζωής.",
    coordinates: { lat: 39.50810, lng: 21.14752 },
    imageUrl: "/images/folk-museum.jpg",
    website: "https://www.melissourgoi-museum.gr",
  },
]

// Map configuration constants
export const MAP_CONFIG = {
  minZoom: 10,
  maxZoom: 18,
  defaultPitch: 0,
  defaultBearing: 0,
}

export const MAP_STYLES = {
  roadmap: "roadmap",
  satellite: "satellite",
  terrain: "terrain",
  hybrid: "hybrid",
} as const
