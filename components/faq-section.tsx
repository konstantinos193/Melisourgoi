import { StructuredData } from '@/components/structured-data'

interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  title?: string
  faqs: FAQItem[]
  className?: string
}

export function FAQSection({ title = "Συχνές Ερωτήσεις", faqs, className = "" }: FAQSectionProps) {
  const structuredDataFaqs = faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))

  return (
    <>
      <StructuredData type="FAQPage" data={{ faqs: structuredDataFaqs }} />
      <section className={`faq-section ${className}`}>
        <h2 className="text-2xl font-bold mb-6 text-center">{title}</h2>
        <div className="space-y-4 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-gray-50 transition-colors">
              <summary className="font-semibold text-lg text-gray-800 outline-none select-none">
                {faq.question}
              </summary>
              <div className="mt-3 text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
