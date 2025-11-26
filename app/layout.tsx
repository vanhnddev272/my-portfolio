import type { Metadata } from 'next'
import './globals.css'
import { SnowBackground } from '@/components/ui/SnowBackground'
import { ScrollMask } from '@/components/ui/ScrollMask'
import ScrollProgressIndicator from '@/components/ui/ScrollProgressIndicator'
import { SmoothScroll } from '@/components/ui/SmoothScroll'
import { Space_Grotesk } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300','400','500','600','700'],
  variable: '--font-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Viet Anh – Frontend Developer',
  description: 'Transforming ideas into intelligent code.'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`bg-[#050608] text-zinc-100 antialiased ${spaceGrotesk.className}`}>
        <SmoothScroll />
        <SnowBackground />
        <ScrollProgressIndicator />
        <ScrollMask />
        <div className="min-h-screen bg-linear-to-b from-black via-[#050608] to-black">
          {children}
        </div>
      </body>
    </html>
  )
}
