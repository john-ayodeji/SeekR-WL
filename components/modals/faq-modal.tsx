'use client'

import { useState } from 'react'
import { X, ChevronDown } from 'lucide-react'

interface FAQModalProps {
  isOpen: boolean
  onClose: () => void
}

const faqs = [
  {
    question: 'What makes SeekR different from Google?',
    answer:
      'SeekR is built from the ground up for speed. Our lightweight architecture, optimized algorithms, and distributed infrastructure deliver results in milliseconds. Plus, we prioritize user privacy and a clean, distraction-free interface.',
  },
  {
    question: 'How fast is SeekR compared to other search engines?',
    answer:
      'SeekR averages 50-100ms response times, which is 2-5x faster than traditional search engines. Our backend is optimized for minimal latency, and we cache popular results intelligently.',
  },
  {
    question: 'Is SeekR free to use?',
    answer:
      'Yes! SeekR is completely free. Our business model focuses on providing the best search experience first, with sustainable monetization strategies that don\'t compromise user privacy.',
  },
  {
    question: 'How does SeekR handle my data?',
    answer:
      'Your privacy is paramount. We don\'t track your searches, sell your data, or use behavioral profiling for ads. We use HTTPS encryption for all queries and minimal logging.',
  },
  {
    question: 'When will SeekR launch?',
    answer:
      'We\'re in active development and will be launching our beta soon! Join our waitlist to get early access and be notified the moment we go live.',
  },
  {
    question: 'Can I use SeekR on mobile?',
    answer:
      'Yes! SeekR works seamlessly on all devices - desktop, tablet, and mobile. We\'re optimizing for mobile-first experiences with a lightning-fast PWA.',
  },
  {
    question: 'How can I report a bug or suggest a feature?',
    answer:
      'We\'d love your feedback! You can reach us through our contact page or email us directly at contact@seekr.d.',
  },
  {
    question: 'Will SeekR have an API?',
    answer:
      'Yes, we\'re planning to release a public API after launch, allowing developers to integrate SeekR\'s fast search capabilities into their applications.',
  },
]

export function FAQModal({ isOpen, onClose }: FAQModalProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-card text-card-foreground shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-muted transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-4 hover:bg-muted transition-colors"
              >
                <span className="text-left font-semibold">{faq.question}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 transition-transform ${
                    expandedIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {expandedIndex === index && (
                <div className="border-t border-border bg-muted px-4 py-3">
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
