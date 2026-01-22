'use client'

import { X } from 'lucide-react'

interface AboutModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-card text-card-foreground shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold">About SeekR</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-muted transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              SeekR is built on the belief that search should be fast, private, and simple. 
              In an era of cluttered interfaces and invasive tracking, we're creating a 
              search engine that puts users first. Our mission is to deliver lightning-fast 
              search results while respecting your privacy and keeping the experience clean 
              and distraction-free.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Our Story</h3>
            <p className="text-muted-foreground leading-relaxed">
              SeekR was born from frustration with existing search engines that prioritize 
              ads and tracking over user experience. We realized that modern technology could 
              deliver search results in milliseconds while maintaining complete privacy. 
              We assembled a team of engineers and designers passionate about rethinking 
              what a search engine can be.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">What Sets Us Apart</h3>
            <ul className="space-y-3">
              <li className="flex gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span><strong>Speed:</strong> Results delivered in milliseconds, not seconds</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span><strong>Privacy:</strong> Zero tracking, zero data collection for advertising</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span><strong>Simplicity:</strong> Clean interface with zero distractions</span>
              </li>
              <li className="flex gap-3 text-muted-foreground">
                <span className="text-primary font-bold">•</span>
                <span><strong>Transparency:</strong> No hidden algorithms or sponsored results</span>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Our Team</h3>
            <p className="text-muted-foreground leading-relaxed">
              We're a dedicated team of engineers, designers, and product builders who believe 
              in creating technology that respects users. We've worked at leading tech companies 
              and are now channeling that experience into building something better.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold mb-3">Get Involved</h3>
            <p className="text-muted-foreground leading-relaxed">
              Want to be part of the SeekR journey? Join our waitlist to get early access to 
              the beta, or reach out to us if you'd like to contribute to our mission. We're 
              always looking for talented individuals who share our vision of a better search engine.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
