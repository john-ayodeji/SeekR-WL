'use client'

import { X } from 'lucide-react'

interface TermsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TermsModal({ isOpen, onClose }: TermsModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-card text-card-foreground shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold">Terms of Service</h2>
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
            <h3 className="text-lg font-semibold mb-3">1. Acceptance of Terms</h3>
            <p className="text-muted-foreground leading-relaxed">
              By accessing and using SeekR, you accept and agree to be bound by the terms and 
              provision of this agreement. If you do not agree to abide by the above, please 
              do not use this service.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">2. Use License</h3>
            <p className="text-muted-foreground leading-relaxed mb-2">
              Permission is granted to temporarily download one copy of the materials (information 
              or software) on SeekR for personal, non-commercial transitory viewing only. This is 
              the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-4">
              <li>• Modifying or copying the materials</li>
              <li>• Using the materials for any commercial purpose or for any public display</li>
              <li>• Attempting to decompile or reverse engineer any software contained on SeekR</li>
              <li>• Removing any copyright or other proprietary notations from the materials</li>
              <li>• Transferring the materials to another person or "mirroring" the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">3. Disclaimer</h3>
            <p className="text-muted-foreground leading-relaxed">
              The materials on SeekR are provided on an 'as is' basis. SeekR makes no warranties, 
              expressed or implied, and hereby disclaims and negates all other warranties including, 
              without limitation, implied warranties or conditions of merchantability, fitness for 
              a particular purpose, or non-infringement of intellectual property or other violation 
              of rights.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">4. Limitations</h3>
            <p className="text-muted-foreground leading-relaxed">
              In no event shall SeekR or its suppliers be liable for any damages (including, without 
              limitation, damages for loss of data or profit, or due to business interruption) arising 
              out of the use or inability to use the materials on SeekR.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">5. Accuracy of Materials</h3>
            <p className="text-muted-foreground leading-relaxed">
              The materials appearing on SeekR could include technical, typographical, or photographic 
              errors. SeekR does not warrant that any of the materials on the site are accurate, complete, 
              or current. SeekR may make changes to the materials contained on its site at any time without notice.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">6. Links</h3>
            <p className="text-muted-foreground leading-relaxed">
              SeekR has not reviewed all of the sites linked to its website and is not responsible for 
              the contents of any such linked site. The inclusion of any link does not imply endorsement 
              by SeekR of the site. Use of any such linked website is at the user's own risk.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">7. Modifications</h3>
            <p className="text-muted-foreground leading-relaxed">
              SeekR may revise these terms of service for its website at any time without notice. 
              By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-semibold mb-3">8. Governing Law</h3>
            <p className="text-muted-foreground leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws 
              of the jurisdiction in which SeekR operates, and you irrevocably submit to the exclusive 
              jurisdiction of the courts in that location.
            </p>
          </section>

          <p className="text-xs text-muted-foreground mt-8">
            Last updated: January 2026. These terms may be updated as our service evolves.
          </p>
        </div>
      </div>
    </div>
  )
}
