import React from "react"
import type { Metadata, Viewport } from 'next'
import { Outfit, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThadamProvider } from '@/lib/thadam-context'
import { AppWrapper } from '@/components/thadam/app-wrapper'
import './globals.css'

const _outfit = Outfit({ subsets: ["latin"], variable: '--font-outfit' });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: '#0D021F',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'THADAM - Your Intelligent Safety Companion',
  description: 'AI-powered safety app for women and elderly with silent SOS, danger detection, and smart geofencing',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ThadamProvider>
          {children}
        </ThadamProvider>
        <Analytics />
      </body>
    </html>
  )
}
