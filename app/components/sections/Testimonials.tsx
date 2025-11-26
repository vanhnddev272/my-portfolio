'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react'
import { SnowBackground } from '@/components/ui/SnowBackground'

const testimonials = [
  {
    id: 1,
    name: 'Myrtle Leffler',
    role: 'Sr. Creative Ass., Nikolaus Inc.',
    quote:
      'Exceptional work and an highly intelligent person, exceeds my expectations on every level!',
    avatar: '/placeholder-avatar.jpg',
  },
  {
    id: 2,
    name: 'John Doe',
    role: 'CTO, TechStart',
    quote:
      'Incredible attention to detail and performance. The animations are buttery smooth.',
    avatar: '/placeholder-avatar-2.jpg',
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  return (
    <section id="testimonials" className="w-full max-w-5xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="mb-12 flex flex-col items-center text-center">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400">
          <MessageSquare size={18} />
        </div>
        <h2 className="font-mono mb-2 text-2xl font-bold md:text-3xl">
          <span className="text-zinc-600 mr-2">&gt;</span>
          <span className="text-pink-300">Testimonials</span>
        </h2>
        <p className="text-xs text-zinc-500">Words of trust from my clients</p>
      </div>

      {/* Laptop Container */}
      <div className="relative mx-auto max-w-4xl">
        {/* Screen Frame */}
        <div className="relative z-10 mx-auto aspect-16/10 w-full max-w-4xl overflow-hidden rounded-t-2xl border-12 border-zinc-800 bg-black shadow-2xl md:rounded-t-3xl">
          {/* Camera Dot */}
          <div className="absolute left-1/2 top-2 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-zinc-800/50" />

          {/* Screen Content */}
          <div className="relative flex h-full w-full items-center justify-center bg-[#0a0a0a] p-8 md:p-16">            
            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-zinc-800/50 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white md:left-8"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-zinc-800/50 p-2 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white md:right-8"
            >
              <ChevronRight size={24} />
            </button>

            {/* Testimonial Content */}
            <div className="flex max-w-lg flex-col items-center text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center"
                >
                  {/* Avatar */}
                  <div className="mb-6 h-16 w-16 overflow-hidden rounded-full border-2 border-zinc-700 bg-zinc-800">
                     {/* Using a generic placeholder if no image is available */}
                     <div className="h-full w-full bg-zinc-700" /> 
                  </div>

                  {/* Quote */}
                  <p className="mb-6 text-lg font-medium leading-relaxed text-zinc-100 md:text-xl">
                    {testimonials[currentIndex].quote}
                  </p>

                  {/* Author */}
                  <div>
                    <h4 className="font-semibold text-zinc-200">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-sm text-zinc-500">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Laptop Base */}
        <div className="relative z-0 mx-auto h-4 w-full max-w-208 rounded-b-xl bg-zinc-700 shadow-lg md:h-6">
          <div className="absolute left-1/2 top-0 h-2 w-16 -translate-x-1/2 rounded-b-lg bg-zinc-600" />
        </div>
      </div>
    </section>
  )
}
