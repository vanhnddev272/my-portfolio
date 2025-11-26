'use client'

import { Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'

const workHistory = [
  {
    year: '2025',
    jobs: [
      {
        company: 'Consola Solutions',
        role: 'Staff Frontend Engineer',
        period: '2024 - present',
      },
    ],
  },
  {
    year: '2024',
    jobs: [
      {
        company: 'Orbital Labs',
        role: 'Lead Frontend Engineer',
        period: '2023 - 2024',
      },
    ],
  },
  {
    year: '2023',
    jobs: [
      {
        company: 'Synapse Systems',
        role: 'Sr. Frontend Engineer',
        period: '2023',
      },
      {
        company: 'Synapse Systems',
        role: 'Frontend Engineer',
        period: '2022 - 2023',
      },
    ],
  },
  {
    year: '2022',
    jobs: [
      {
        company: 'InnovateAI Inc',
        role: 'Frontend Engineer',
        period: '2022',
      },
    ],
  },
  {
    year: '2020',
    jobs: [
      {
        company: 'InnovateAI Inc',
        role: 'Jr. Frontend Engineer',
        period: '2020 - 2022',
      },
    ],
  },
]

export function WorkJourney() {
  return (
    <section id="journey" className="mx-auto w-full max-w-2xl px-4 py-20">
      {/* Header */}
      <div className="mb-12 flex flex-col items-center text-center">
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-zinc-400">
          <Briefcase size={18} />
        </div>
        <h2 className="font-mono mb-2 text-2xl font-bold md:text-3xl">
          <span className="mr-2 text-zinc-600">&gt;</span>
          <span className="text-pink-300">Work</span>{' '}
          <span className="text-white">journey</span>
        </h2>
        <p className="text-xs text-zinc-500">
          My employment history, for trust purposes
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-8">
        {workHistory.map((item, i) => (
          <motion.div
            key={item.year}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            {/* Year Pill */}
            <div className="mb-4 flex items-center justify-center rounded-full bg-[#86efac] py-2 text-sm font-bold text-black shadow-[0_0_10px_rgba(134,239,172,0.2)]">
              {item.year}
            </div>

            {/* Jobs */}
            <div className="space-y-2">
              {item.jobs.map((job, j) => (
                <div
                  key={j}
                  className="flex flex-col items-start justify-between gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/30 px-6 py-4 transition-colors hover:bg-zinc-900/50 sm:flex-row sm:items-center"
                >
                  <div className="font-bold text-zinc-100 sm:w-1/3">
                    {job.company}
                  </div>
                  <div className="text-xs font-medium text-zinc-400 sm:w-1/3 sm:text-center">
                    {job.role}
                  </div>
                  <div className="text-xs text-zinc-500 sm:w-1/3 sm:text-right">
                    {job.period}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
