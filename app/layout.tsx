import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'QR Code Generator - Create Custom QR Codes Free | QRify Pro',
  description: 'Generate professional, high-quality QR codes for free. Customize colors, add logos, create WiFi, WhatsApp, vCard QR codes. 100% private - all processing happens in your browser.',
  keywords: 'QR code generator, free QR code, custom QR code, WiFi QR code, WhatsApp QR code, vCard QR code, QR code with logo',
  authors: [{ name: 'QRify Pro' }],
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-icon.png',
    shortcut: '/icon-light-32x32.png',
  },
  openGraph: {
    title: 'QR Code Generator - Create Custom QR Codes Free',
    description: 'Generate professional, high-quality QR codes for free. 100% private - all processing happens in your browser.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QR Code Generator - Create Custom QR Codes Free',
    description: 'Generate professional, high-quality QR codes for free.',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f8fafc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
