'use client'

import { X, Zap, Shield, Search, Globe, Code2, Sparkles } from 'lucide-react'

interface FeaturesModalProps {
  isOpen: boolean
  onClose: () => void
}

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Get search results in 50-100ms with our optimized infrastructure and intelligent caching.',
  },
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'No tracking, no data selling, no behavioral profiling. Your searches belong to you.',
  },
  {
    icon: Search,
    title: 'Advanced Search',
    description: 'Smart filters, boolean operators, and natural language understanding for better results.',
  },
  {
    icon: Globe,
    title: 'Global Coverage',
    description: 'Search billions of pages across the globe with results delivered from servers near you.',
  },
  {
    icon: Sparkles,
    title: 'Clean Interface',
    description: 'Distraction-free design with a minimal, beautiful interface focused on search.',
  },
  {
    icon: Code2,
    title: 'Developer API',
    description: 'Integrate fast search into your applications with our clean, well-documented API.',
  },
]

export function FeaturesModal({ isOpen, onClose }: FeaturesModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-card text-card-foreground shadow-xl">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-6">
          <h2 className="text-2xl font-bold">SeekR Features</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 hover:bg-muted transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <div
                  key={index}
                  className="p-6 border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
