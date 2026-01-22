'use client'

import { X } from 'lucide-react'

interface PrivacyModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-card text-card-foreground shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold">Privacy Policy</h2>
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
            <h3 className="text-lg font-semibold mb-3">1. Overview</h3>
            <p className="text-muted-foreground leading-relaxed">
              At SeekR, your privacy is paramount. We believe that search should not require 
              surveillance. This privacy policy outlines how we handle information and what we 
              commit to regarding your privacy.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">2. Information We Collect</h3>
            <p className="text-muted-foreground leading-relaxed mb-2">
              <strong>Minimal Data Collection:</strong> We collect only what's necessary for search:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-4">
              <li>• Your search query (encrypted in transit)</li>
              <li>• Your IP address (to serve geographically relevant results)</li>
              <li>• Basic usage statistics (to improve performance)</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">3. What We Don't Do</h3>
            <ul className="space-y-2 text-muted-foreground ml-4">
              <li>✓ We don't track your browsing history</li>
              <li>✓ We don't build a profile of your interests</li>
              <li>✓ We don't sell your data to advertisers</li>
              <li>✓ We don't use behavioral profiling for targeting</li>
              <li>✓ We don't retain your search history long-term</li>
              <li>✓ We don't use third-party trackers</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">4. Data Retention</h3>
            <p className="text-muted-foreground leading-relaxed">
              Search queries are processed and discarded immediately after serving results. 
              We retain minimal aggregate statistics for performance optimization, which are 
              automatically deleted after 90 days.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">5. Encryption</h3>
            <p className="text-muted-foreground leading-relaxed">
              All communication between your device and SeekR servers is encrypted using HTTPS 
              with TLS 1.3. Your queries are never transmitted in plain text.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">6. Waitlist Data</h3>
            <p className="text-muted-foreground leading-relaxed">
              When you join our waitlist, we collect your email address solely for the purpose 
              of notifying you about SeekR's launch and important updates. We will never share 
              your email with third parties or use it for marketing without your consent.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">7. Your Rights</h3>
            <p className="text-muted-foreground leading-relaxed mb-2">
              You have the right to:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-4">
              <li>• Request deletion of your data</li>
              <li>• Access any data we hold about you</li>
              <li>• Opt-out of waitlist communications</li>
              <li>• Port your data to another service</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">8. Contact Us</h3>
            <p className="text-muted-foreground leading-relaxed">
              Questions about our privacy practices? Contact us at privacy@seekr.tech
            </p>
          </section>

          <p className="text-xs text-muted-foreground mt-8">
            Last updated: January 2026. This policy may be updated as our service evolves.
          </p>
        </div>
      </div>
    </div>
  )
}
