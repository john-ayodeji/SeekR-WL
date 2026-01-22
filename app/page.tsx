'use client'

import React from "react"

import { useState, useRef } from 'react'
import { ArrowRight, Zap, Globe, Mail, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FAQModal } from '@/components/modals/faq-modal'
import { FeaturesModal } from '@/components/modals/features-modal'
import { AboutModal } from '@/components/modals/about-modal'
import { PrivacyModal } from '@/components/modals/privacy-modal'
import { TermsModal } from '@/components/modals/terms-modal'

export default function Home() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const footerRef = useRef<HTMLDivElement>(null)

  // Modal states
  const [faqOpen, setFaqOpen] = useState(false)
  const [featuresOpen, setFeaturesOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [termsOpen, setTermsOpen] = useState(false)

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email')
      setIsError(true)
      setTimeout(() => setMessage(''), 3000)
      return
    }

    setIsLoading(true)
    setMessage('')
    setIsError(false)

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.error || 'Something went wrong')
        setIsError(true)
      } else {
        setMessage(data.message || 'Successfully added to waitlist!')
        setIsError(false)
        setEmail('')
      }
    } catch (error) {
      setMessage('Failed to add to waitlist. Please try again.')
      setIsError(true)
    } finally {
      setIsLoading(false)
      setTimeout(() => setMessage(''), 5000)
    }
  }

  return (
    <div className="dark min-h-screen bg-background text-foreground overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-900/20 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-cyan-900/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 backdrop-blur-md bg-background/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center font-bold text-background text-sm sm:text-base">
              S
            </div>
            <span className="text-lg sm:text-xl font-bold">SeekR</span>
          </div>
          <button
            onClick={scrollToFooter}
            className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-20 pb-8">
        <div className="max-w-4xl mx-auto text-center space-y-8 sm:space-y-12 w-full">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-border/50 bg-card/50 backdrop-blur-sm">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-400" />
            <span className="text-xs sm:text-sm text-muted-foreground">Coming Soon</span>
          </div>

          {/* Main Heading */}
          <div className="space-y-4 sm:space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
              The Fastest Search Engine
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto px-2">
              Lightning-fast results. Zero clutter. Pure search.
            </p>
          </div>

          {/* Newsletter Signup */}
          <form onSubmit={handleSubscribe} className="w-full px-2">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                className="flex-1 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-card border border-border focus:border-muted focus:outline-none focus:ring-2 focus:ring-muted/20 transition-all placeholder:text-muted-foreground text-foreground disabled:opacity-50 text-sm sm:text-base"
              />
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 whitespace-nowrap group disabled:opacity-50 text-sm sm:text-base px-4 sm:px-6"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 mr-2 animate-spin" />
                    <span className="hidden sm:inline">Loading...</span>
                    <span className="inline sm:hidden">...</span>
                  </>
                ) : (
                  <>
                    <span className="hidden sm:inline">Notify Me</span>
                    <span className="inline sm:hidden">Notify</span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1 sm:ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
            </div>
          </form>

          {message && (
            <p className={`text-xs sm:text-sm animate-pulse ${isError ? 'text-red-400' : 'text-cyan-400'}`}>
              {isError ? '✕' : '✓'} {message}
            </p>
          )}

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8 w-full px-2">
            <div className="space-y-3 p-4 sm:p-6 rounded-lg border border-border/30 bg-card/30 backdrop-blur hover:border-border/60 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg">Instant Results</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Get answers in milliseconds with our quantum-fast infrastructure
              </p>
            </div>

            <div className="space-y-3 p-4 sm:p-6 rounded-lg border border-border/30 bg-card/30 backdrop-blur hover:border-border/60 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg">Global Coverage</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Search the entire web with zero privacy concerns
              </p>
            </div>

            <div className="space-y-3 p-4 sm:p-6 rounded-lg border border-border/30 bg-card/30 backdrop-blur hover:border-border/60 transition-colors">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-cyan-400" />
              </div>
              <h3 className="font-semibold text-base sm:text-lg">Ultra Simple</h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                One search box. No bloat. No distractions.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-wrap gap-2 sm:gap-4 justify-center pt-6 sm:pt-8 px-2">
            <button
              onClick={() => setFeaturesOpen(true)}
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Features
            </button>
            <button
              onClick={() => setFaqOpen(true)}
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </button>
            <button
              onClick={() => setAboutOpen(true)}
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="border-t border-border/30 bg-background/80 backdrop-blur-md"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-sm sm:text-base mb-3 sm:mb-4">SeekR</h4>
              <p className="text-xs sm:text-sm text-muted-foreground">
                The fastest search engine, launching soon.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3">Product</h5>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <button
                    onClick={() => setFeaturesOpen(true)}
                    className="hover:text-foreground transition-colors"
                  >
                    Features
                  </button>
                </li>
                <li>
                  <a
                    href="https://blog.johnayodeji.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setFaqOpen(true)}
                    className="hover:text-foreground transition-colors"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3">Company</h5>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <button
                    onClick={() => setAboutOpen(true)}
                    className="hover:text-foreground transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setPrivacyOpen(true)}
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setTermsOpen(true)}
                    className="hover:text-foreground transition-colors"
                  >
                    Terms
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-xs sm:text-sm mb-2 sm:mb-3">Social</h5>
              <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <a
                    href="https://twitter.com/deji_devv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/john-ayodeji"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/johnayodeji08"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border/30 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-muted-foreground">
              © 2026 SeekR. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built for speed. Designed for you.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <FAQModal isOpen={faqOpen} onClose={() => setFaqOpen(false)} />
      <FeaturesModal isOpen={featuresOpen} onClose={() => setFeaturesOpen(false)} />
      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
      <PrivacyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <TermsModal isOpen={termsOpen} onClose={() => setTermsOpen(false)} />
    </div>
  )
}
