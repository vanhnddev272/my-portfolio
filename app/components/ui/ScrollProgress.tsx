'use client'

import { motion, useScroll, useSpring } from 'framer-motion'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="fixed right-4 top-1/2 z-50 h-32 w-1 -translate-y-1/2 overflow-hidden rounded-full bg-zinc-800/50 backdrop-blur-sm">
      <motion.div
        className="w-full bg-pink-400"
        style={{ scaleY, transformOrigin: 'top' }}
      />
    </div>
  )
}
