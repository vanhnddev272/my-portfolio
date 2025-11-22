// app/page.tsx
'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Hero } from '@/components/sections/Hero'
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  ChevronRight,
  Star,
  Quote,
  CheckCircle,
} from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * i,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
}

const sectionTitle =
  'text-sm tracking-[0.25em] uppercase text-zinc-400 mb-3 flex items-center gap-2'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507] text-zinc-100">
      <div className="relative mx-auto flex max-w-5xl flex-col gap-24 px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        {/* ============ HERO (Replaces Header + Old Hero) ============ */}
        <Hero />

        {/* ============ SKILLS & SERVICES ============ */}
        <section id="skills">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Skills &amp; services
            </motion.p>

            <motion.p
              custom={1}
              variants={fadeUp}
              className="mb-6 max-w-md text-sm text-zinc-400"
            >
              I combine design sense and engineering to ship performant, clean
              interfaces for modern web apps.
            </motion.p>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Frontend architecture',
                  desc: 'Scalable React / Next.js architecture with clean folder structure, reusable UI.',
                },
                {
                  title: 'UI implementation',
                  desc: 'Pixel-perfect responsive UI using TailwindCSS, ShadCN, MUI, Ant Design.',
                },
                {
                  title: 'Animation & UX',
                  desc: 'Smooth micro-interactions & page transitions with Framer Motion / GSAP.',
                },
                {
                  title: 'Performance optimization',
                  desc: 'Lighthouse audits, code-splitting, caching, lazy-loading, React Query tuning.',
                },
                {
                  title: 'API integration',
                  desc: 'REST / GraphQL integration, error handling, auth, secure data flows.',
                },
                {
                  title: 'Frontend mentoring',
                  desc: 'Code reviews, refactoring, setting best practices for teams.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  custom={1 + i}
                  variants={fadeUp}
                  className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 hover:border-pink-400/60 hover:bg-zinc-900/70"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-800 text-xs text-pink-300">
                    <ChevronRight className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs text-zinc-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ============ FEATURED PROJECTS ============ */}
        <section id="projects">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Featured projects
            </motion.p>

            <div className="grid gap-6">
              {/* Project 1 - Big */}
              <motion.div
                custom={0}
                variants={fadeUp}
                className="flex flex-col gap-6 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/70 to-black p-5 md:flex-row"
              >
                <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900/80">
                  {/* Thay các src / alt bằng hình thật khi bạn có */}
                  <div className="flex items-center justify-center py-10 text-xs text-zinc-500">
                    Project preview image
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <h3 className="text-lg font-semibold">
                    DeFi Dashboard &amp; Staking Platform
                  </h3>
                  <p className="mt-3 text-xs text-zinc-400">
                    Analytics dashboard with real-time charts, token staking,
                    liquidity pools and wallet integration. Built with Next.js,
                    Wagmi, Viem and TailwindCSS.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 text-[10px]">
                    {['Next.js', 'TypeScript', 'Tailwind', 'Wagmi', 'React Query'].map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-zinc-900 px-3 py-1 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3 text-xs">
                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-pink-300 hover:text-pink-200"
                    >
                      Live demo
                      <ArrowRight className="h-3 w-3" />
                    </a>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1 text-zinc-400 hover:text-zinc-200"
                    >
                      GitHub
                      <Github className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* Project 2 + 3 small cards */}
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: 'E-commerce Admin Dashboard',
                    desc: 'Order management, material requests, permission system, charts.',
                  },
                  {
                    title: 'Creative Portfolio Landing',
                    desc: 'High-contrast animated portfolio with custom cursor and smooth scroll.',
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    custom={1 + i}
                    variants={fadeUp}
                    className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4"
                  >
                    <div className="relative mb-3 h-32 overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900">
                      <div className="flex h-full items-center justify-center text-[11px] text-zinc-500">
                        Thumbnail
                      </div>
                    </div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-2 text-xs text-zinc-400">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ============ TESTIMONIALS ============ */}
        <section id="testimonials">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Testimonials
            </motion.p>

            <motion.div
              custom={1}
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900/70 to-black p-6"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800">
                  <Quote className="h-5 w-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Product Manager</p>
                  <p className="text-xs text-zinc-400">
                    FinTech startup · 2024
                  </p>
                </div>
              </div>
              <p className="text-sm text-zinc-300">
                “Viet Anh delivered a complex dashboard faster than we expected.
                Animations feel delightful, performance is solid and the code
                base is clean enough for the team to extend easily.”
              </p>
              <div className="mt-4 flex gap-1 text-pink-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-pink-400" />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ============ CREATIVE PROCESS ============ */}
        <section id="process">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Creative process
            </motion.p>

            <div className="space-y-3">
              {[
                {
                  step: '01',
                  title: 'Discovery',
                  desc: 'Understand goals, audience, success metrics and constraints.',
                },
                {
                  step: '02',
                  title: 'Wireframe & UX',
                  desc: 'Define user flows, information hierarchy, and layout structure.',
                },
                {
                  step: '03',
                  title: 'Visual design & prototype',
                  desc: 'High-fidelity UI, motion exploration, interactive prototype.',
                },
                {
                  step: '04',
                  title: 'Build & launch',
                  desc: 'Implement with clean code, test thoroughly and ship.',
                },
              ].map((item, i) => (
                <motion.div
                  key={item.step}
                  custom={i}
                  variants={fadeUp}
                  className="flex items-start gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4"
                >
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-pink-400 text-xs font-semibold text-black">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="mt-1 text-xs text-zinc-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ============ WORK JOURNEY ============ */}
        <section id="journey">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Work journey
            </motion.p>

            <div className="space-y-3">
              {[
                {
                  year: '2025',
                  role: 'Senior Frontend Developer · Product team',
                },
                {
                  year: '2024',
                  role: 'Frontend Developer · FinTech / Web3',
                },
                {
                  year: '2023',
                  role: 'Frontend Developer · E-commerce platform',
                },
                { year: '2022', role: 'Junior Frontend Developer' },
                { year: '2021', role: 'Freelance & side projects' },
              ].map((item, i) => (
                <motion.div
                  key={item.year}
                  custom={i}
                  variants={fadeUp}
                  className="flex items-center justify-between rounded-full bg-zinc-900/60 px-4 py-3 text-xs"
                >
                  <span className="rounded-full bg-emerald-400 px-3 py-1 text-[11px] font-semibold text-black">
                    {item.year}
                  </span>
                  <p className="ml-3 flex-1 text-zinc-300">{item.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ============ PRICING ============ */}
        <section id="pricing">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Project pricing
            </motion.p>

            <motion.div
              custom={1}
              variants={fadeUp}
              className="mx-auto max-w-md rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900/70 to-black p-6 text-center"
            >
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-zinc-400">
                Most popular
              </p>
              <h3 className="text-lg font-semibold">Regular</h3>
              <p className="mt-2 text-xs text-zinc-400">
                Ideal for landing pages, portfolios or small dashboards.
              </p>

              <div className="mt-5 flex flex-col gap-2 text-xs text-zinc-300">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Up to 3 pages with smooth animations</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Responsive layout for mobile & desktop</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>Basic SEO & performance optimization</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400" />
                  <span>1 month of support after launch</span>
                </div>
              </div>

              <div className="mt-6 text-3xl font-semibold text-pink-300">
                <span className="text-sm align-super">$</span>
                799
              </div>
              <p className="mt-1 text-[10px] text-zinc-500">
                Pricing can be adjusted depending on project scope.
              </p>

              <button className="mt-5 inline-flex items-center justify-center rounded-full bg-pink-400 px-6 py-2 text-xs font-semibold text-black shadow-lg shadow-pink-500/40 hover:bg-pink-300">
                Start a project
              </button>
            </motion.div>
          </motion.div>
        </section>

        {/* ============ STATS ============ */}
        <section id="stats">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              custom={0}
              variants={fadeUp}
              className="grid grid-cols-3 gap-4 text-center text-xs"
            >
              <div className="rounded-2xl bg-zinc-900/70 p-4">
                <p className="text-2xl font-semibold text-pink-300">30+</p>
                <p className="mt-1 text-[11px] text-zinc-400">
                  Projects completed
                </p>
              </div>
              <div className="rounded-2xl bg-zinc-900/70 p-4">
                <p className="text-2xl font-semibold text-pink-300">5+</p>
                <p className="mt-1 text-[11px] text-zinc-400">Years coding</p>
              </div>
              <div className="rounded-2xl bg-zinc-900/70 p-4">
                <p className="text-2xl font-semibold text-pink-300">7</p>
                <p className="mt-1 text-[11px] text-zinc-400">
                  Long-term clients
                </p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* ============ BLOG ============ */}
        <section id="blog">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Blog
            </motion.p>

            <div className="space-y-3 text-xs">
              {[
                {
                  title: 'Optimizing React & Next.js apps for smooth UX',
                  tag: 'Frontend',
                },
                {
                  title: 'Practical guide to React Query in real projects',
                  tag: 'React Query',
                },
                {
                  title: 'Building animated portfolios with Framer Motion',
                  tag: 'Animation',
                },
              ].map((post, i) => (
                <motion.div
                  key={post.title}
                  custom={i}
                  variants={fadeUp}
                  className="flex items-center justify-between rounded-2xl bg-zinc-900/60 px-4 py-3"
                >
                  <div>
                    <p className="text-zinc-200">{post.title}</p>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {post.tag} · 5 min read
                    </p>
                  </div>
                  <button className="rounded-full border border-zinc-700 px-3 py-1 text-[11px] text-zinc-300 hover:border-pink-400 hover:text-pink-200">
                    Read
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="pb-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-6"
          >
            <motion.p className={sectionTitle} variants={fadeUp}>
              &gt; Contact
            </motion.p>

            <motion.div
              custom={1}
              variants={fadeUp}
              className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-5"
            >
              <p className="text-sm text-zinc-200">
                Have a project in mind? Let&apos;s build something smooth and
                delightful together.
              </p>

              <form className="mt-4 space-y-3 text-xs">
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    placeholder="Your name"
                    className="rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-xs outline-none focus:border-pink-400"
                  />
                  <input
                    placeholder="Email"
                    className="rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-xs outline-none focus:border-pink-400"
                  />
                </div>
                <input
                  placeholder="Project type / company"
                  className="w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-xs outline-none focus:border-pink-400"
                />
                <textarea
                  placeholder="Describe your project, timeline and budget..."
                  rows={4}
                  className="w-full rounded-xl border border-zinc-700 bg-black/40 px-3 py-2 text-xs outline-none focus:border-pink-400"
                />
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-pink-400 px-6 py-2 text-xs font-semibold text-black shadow-lg shadow-pink-500/40 hover:bg-pink-300"
                >
                  Send message
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <span>Or reach me directly:</span>
                <a
                  href="mailto:you@example.com"
                  className="inline-flex items-center gap-1 hover:text-zinc-100"
                >
                  <Mail className="h-4 w-4" />
                  you@example.com
                </a>
                <a
                  href="https://github.com/"
                  target="_blank"
                  className="inline-flex items-center gap-1 hover:text-zinc-100"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  className="inline-flex items-center gap-1 hover:text-zinc-100"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </motion.div>

            <motion.div
              custom={2}
              variants={fadeUp}
              className="flex flex-col items-center justify-between gap-2 border-t border-zinc-900 pt-4 text-[11px] text-zinc-500 sm:flex-row"
            >
              <p>© {new Date().getFullYear()} Viet Anh · Frontend Developer</p>
              <p>Built with Next.js · TailwindCSS · Framer Motion</p>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </main>
  )
}
