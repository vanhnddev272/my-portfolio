import type { Metadata } from 'next'
import './globals.css'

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
      <body className="bg-[#050608] text-zinc-100 antialiased">
        <div className="min-h-screen bg-gradient-to-b from-black via-[#050608] to-black">
          {children}
        </div>
      </body>
    </html>
  )
}
