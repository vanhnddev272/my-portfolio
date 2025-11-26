'use client'

import { FolderClosed, Palette } from 'lucide-react'
import { motion } from 'framer-motion'

const skills = [
  {
    title: 'Frontend\ndevelopment',
    iconColor: 'text-white',
    fillColor: 'fill-white',
  },
  {
    title: 'Mobile app\ndevelopment',
    iconColor: 'text-emerald-400',
    fillColor: 'fill-emerald-400',
  },
  {
    title: 'Wearables app\ndevelopment',
    iconColor: 'text-emerald-400',
    fillColor: 'fill-emerald-400',
  },
  {
    title: 'Backend\ndevelopment',
    iconColor: 'text-white',
    fillColor: 'fill-white',
  },
]

export function Skills() {
  return (
    <section id="skills" className="w-full max-w-4xl mx-auto px-4 py-20">
      {/* Header */}
      <div className="mb-12 flex flex-col items-center text-center">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400">
          <Palette size={18} />
        </div>
        <h2 className="font-mono mb-2 text-2xl font-bold md:text-3xl">
          <span className="text-zinc-600 mr-2">&gt;</span>
          <span className="text-pink-300">Skills</span>{' '}
          <span className="text-white">& services</span>
        </h2>
        <p className="text-xs text-zinc-500">Things I can help you with</p>
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="group relative flex aspect-square flex-col items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 text-center transition-colors hover:bg-zinc-900/50"
          >
            <FolderClosed
              size={100}
              className={`mb-6 ${skill.iconColor} ${skill.fillColor}`}
              strokeWidth={1.5}
            />
            <h3 className="whitespace-pre-line text-lg font-medium text-zinc-200">
              {skill.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
