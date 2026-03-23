import { NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST() {
  try {
    // Insert sample news posts
    await query(`
      INSERT INTO news_posts (title, content, category, author, published, image) VALUES 
      ('Εγκαίνια νέου πέτρινου μονοπατιού', 'Με μεγάλη χαρά σας ανακοινώνουμε τα εγκαίνια του νέου πέτρινου μονοπατιού που συνδέει το χωριό με το εξωκκλήσι του Αγίου Νικολάου.', 'Εκδηλώσεις', 'Δημήτρης Παππάς', true, '/images/village-square.jpg'),
      ('Πανηγύρι του Αγίου Γεωργίου', 'Το παραδοσιακό πανηγύρι του Αγίου Γεωργίου θα πραγματοποιηθεί στις 23 Απριλίου στην πλατεία του χωριού.', 'Εκδηλώσεις', 'Ελένη Παπαδοπούλου', true, '/images/church.jpg'),
      ('Επιτυχημένη ετήσια γιορτή', 'Η ετήσια γιορτή του χωριού μας πραγματοποιήθηκε με μεγάλη επιτυχία και συμμετοχή από όλους τους κατοίκους.', 'Εκδηλώσεις', 'Γιώργος Νικολάου', true, '/images/village-square.jpg')
    `)

    // Insert sample events
    await query(`
      INSERT INTO events (title, description, date, time, location, category, recurring, published) VALUES 
      ('Πανηγύρι Αγίου Γεωργίου', 'Παραδοσιακό πανηγύρι με φαγητό, κρασί και ζωντανή μουσική', '2024-04-23', '18:00', 'Πλατεία Μελισσουργών', 'Πανηγύρι', false, true),
      ('Συνάντηση Πολιτιστικού Συλλόγου', 'Μηνιαία συνάντηση για τον προγραμματισμό εκδηλώσεων', '2024-03-25', '19:00', 'Κοινοτικό Γραφείο', 'Συνάντηση', true, true),
      ('Χριστουγεννιάτικη γιορτή', 'Παραδοσιακή γιορτή με δώρα για τα παιδιά του χωριού', '2024-12-24', '20:00', 'Πλατεία Μελισσουργών', 'Γιορτή', false, true)
    `)

    // Insert sample gallery images
    await query(`
      INSERT INTO gallery_images (title, description, url, category, tags, featured) VALUES 
      ('Πλατεία Μελισσουργών', 'Η κεντρική πλατεία του χωριού με τον παραδοσιακό πλατανό', '/images/village-square.jpg', 'Αρχιτεκτονική', ARRAY['πλατεία', 'πλατανός', 'κέντρο'], true),
      ('Εκκλησία Αγίου Νικολάου', 'Η ιστορική εκκλησία του χωριού', '/images/church.jpg', 'Εκκλησίες', ARRAY['εκκλησία', 'άγιος νικόλαος', 'βυζαντινή'], true),
      ('Πέτρινη Βρύση', 'Παραδοσιακή πέτρινη βρύση στην είσοδο του χωριού', '/images/fountain.jpg', 'Βρύσες', ARRAY['βρύση', 'πέτρα', 'νερό'], false),
      ('Πέτρινο Γεφύρι', 'Το παλιό γεφύρι που συνδέει τις δύο όχθες του ποταμού', '/images/stone-bridge.jpg', 'Γεφύρια', ARRAY['γεφύρι', 'ποταμός', 'πέτρα'], true)
    `)

    return NextResponse.json({ 
      success: true, 
      message: 'Sample data seeded successfully' 
    })
  } catch (error) {
    console.error('Seeding error:', error)
    return NextResponse.json({ 
      error: 'Failed to seed data' 
    }, { status: 500 })
  }
}
