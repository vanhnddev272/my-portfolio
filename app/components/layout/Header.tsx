// components/layout/Header.tsx
'use client'

import { motion } from 'framer-motion'

const links = [
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#process', label: 'Process' },
  { href: '#work', label: 'Journey' },
  { href: '#blog', label: 'Blog' },
  { href: '#contact', label: 'Contact' }
]

export function Header() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 backdrop-blur bg-black/60 border-b border-zinc-800/60"
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-zinc-400">
          Viet Anh
        </span>
        <nav className="hidden md:flex items-center gap-5 text-xs text-zinc-400">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-zinc-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
