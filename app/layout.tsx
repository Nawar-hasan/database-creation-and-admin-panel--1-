import React from "react"
import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const cairo = Cairo({ 
  subsets: ["arabic", "latin"],
  variable: "--font-cairo"
});
const tajawal = Tajawal({ 
  weight: ["400", "500", "700"],
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal"
});

export const metadata: Metadata = {
  title: 'مركز النجم | صناعة وتلبيس الكابلات والأسلاك الكهربائية',
  description: 'مركز النجم من المراكز الصناعية الرائدة في صناعة وتلبيس الكابلات والأسلاك الكهربائية في مدينة حلب. جودة عالية ISO ومطابقة للمعايير الصناعية.',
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
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${tajawal.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
