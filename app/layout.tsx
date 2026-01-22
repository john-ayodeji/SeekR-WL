import React from "react"
import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import SpeedInsightsClient from '@/components/SpeedInsightsClient'
import './globals.css'

const geistSans = Poppins({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800', '900'],
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'SeekR — The Fastest, Privacy‑First Search',
  description: 'SeekR is coming soon. The fastest search engine built for speed and simplicity.',
  keywords: ['SeekR', 'Search Engine', 'Fast Search', 'Privacy First', 'Instant Results'],
  authors: [{ name: 'SeekR Team' }],
  creator: 'John Ayodeji Oloruntodasimi',
  publisher: 'SeekR',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon (3).png',
    shortcut: '/favicon (3).png',
    apple: '/favicon (3).png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://seekr.tech',
    siteName: 'SeekR',
    title: 'SeekR — The Fastest, Privacy‑First Search',
    description: 'SeekR is coming soon. The fastest search engine built for speed and simplicity.',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'SeekR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SeekR — The Fastest, Privacy‑First Search',
    description: 'Lightning-fast search with a clean, privacy-first design.',
    creator: '@deji_devv',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  themeColor: '#6f1cd7',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'SeekR — The Fastest, Privacy‑First Search',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>
        {children}
        {/* Vercel Speed Insights (client-only) */}
        <SpeedInsightsClient />
        {/* Vercel Analytics (client-only) */}
        <Analytics />
      </body>
    </html>
  )
}
