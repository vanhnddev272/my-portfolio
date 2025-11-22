'use client'

import { Code2, Layout, Sparkles, Smartphone } from 'lucide-react'
import { Section } from '../layout/Section'
import { motion } from 'framer-motion'

const skills = [
  {
    icon: <Layout size={22} />,
    title: 'UI Engineering',
    desc: 'Pixel-perfect responsive layouts with Tailwind CSS & design systems.'
  },
  {
    icon: <Code2 size={22} />,
    title: 'Frontend Architecture',
    desc: 'Clean modular code, state management, performance optimization.'
  },
  {
    icon: <Smartphone size={22} />,
    title: 'Micro-interactions',
    desc: 'Smooth animations & transitions with Framer Motion / GSAP.'
  },
  {
    icon: <Sparkles size={22} />,
    title: 'Web3 / Fintech',
    desc: 'dApps, wallet integrations, and data-heavy dashboards.'
  }
]

export function Skills() {
  return (
    <Section id="skills" subtitle="Skills & services" title="">
      <div className="grid gap-4 md:grid-cols-2">
        {skills.map((skill, idx) => (
          <motion.div
            key={skill.title}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-700/40 bg-gradient-to-br from-zinc-900/70 to-black/80 p-4"
          >
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-800 text-rose-300">
              {skill.icon}
            </div>
            <h3 className="text-sm font-medium mb-1">{skill.title}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {skill.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
