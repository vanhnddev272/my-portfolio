'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type SectionProps = {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
  className?: string
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className
}: SectionProps) {
  return (
    <section
      id={id}
      className={`w-full max-w-5xl mx-auto px-4 py-16 md:py-24 ${className ?? ''}`}
    >
      {(title || subtitle) && (
        <div className="mb-8 space-y-2">
          {subtitle && (
            <p className="text-xs tracking-[0.25em] uppercase text-zinc-500">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
              {title}
            </h2>
          )}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </section>
  )
}
