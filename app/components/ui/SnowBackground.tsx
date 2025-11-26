'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function SnowBackground() {
  const [snowflakes, setSnowflakes] = useState<{ id: number; x: number; delay: number; duration: number; size: number }[]>([])

  useEffect(() => {
    const flakes = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10, // 10-20s duration
      size: Math.random() * 3 + 1, // 1-4px size
    }))
    setSnowflakes(flakes)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-10">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.x}%`,
            width: flake.size,
            height: flake.size,
          }}
          initial={{ top: -20, opacity: 0 }}
          animate={{
            top: '110%',
            opacity: [0, 0.3, 0], // Fade in then out, max opacity 0.3
          }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            delay: flake.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
