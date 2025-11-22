'use client'

import Image from 'next/image'
import { Section } from '../layout/Section'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Amnis Finance',
    role: 'Frontend · Web3',
    year: '2024',
    image: '/projects/amnis.png'
  },
  {
    title: 'Onshop Platform',
    role: 'Frontend · E-commerce',
    year: '2023',
    image: '/projects/onshop.png'
  },
  {
    title: 'Material Order System',
    role: 'Frontend · Internal tool',
    year: '2023',
    image: '/projects/material.png'
  }
]

export function Projects() {
  return (
    <Section id="projects" subtitle="Featured projects" title="">
      <div className="space-y-6">
        {projects.map((project, idx) => (
          <motion.article
            key={project.title}
            whileHover={{ y: -4 }}
            className="relative overflow-hidden rounded-3xl border border-zinc-700/40 bg-gradient-to-b from-zinc-900/80 to-black"
          >
            <div className="grid md:grid-cols-[2fr,3fr] gap-0">
              {/* mock image */}
              <div className="relative h-52 md:h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 via-zinc-900 to-black" />
                <div className="absolute inset-4 rounded-2xl border border-zinc-700/40 bg-black/40" />
                {/* nếu có ảnh thật thì dùng:
                <Image src={project.image} alt={project.title} fill className="object-cover" /> */}
              </div>

              <div className="flex flex-col justify-between p-5 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-zinc-500">Case Study · {project.year}</p>
                  <h3 className="text-lg font-semibold">{project.title}</h3>
                  <p className="text-xs text-zinc-400">{project.role}</p>
                </div>

                <button className="inline-flex items-center gap-1 text-xs text-rose-300 hover:text-rose-200">
                  View project
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
