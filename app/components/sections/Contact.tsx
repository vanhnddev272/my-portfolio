'use client'

import { motion } from 'framer-motion'
import { User, Mail, MessageSquare, Phone, Instagram, Facebook, Twitter } from 'lucide-react'
import Image from 'next/image'

export function Contact() {
  return (
    <section id="contact" className="w-full max-w-xl mx-auto px-4 py-20">
      {/* Green Header Pill */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center justify-between bg-[#69c77e] rounded-full px-6 py-3 mb-4"
      >
        <span className="font-semibold text-black">Contact me</span>
        <span className="hidden sm:block text-xs text-black/70">fill in form below or call</span>
        <span className="font-mono font-medium text-black">(510) 282-5791</span>
      </motion.div>

      {/* Main Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="bg-[#0c0c0c] border border-zinc-800 rounded-4xl p-6 sm:p-8 relative overflow-hidden"
      >
        {/* Status Indicator */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] rounded-full px-3 py-1 mb-3 border border-zinc-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-xs text-red-400 font-medium">Busy</span>
          </div>
          <p className="text-zinc-400 text-sm max-w-xs">
            I&apos;m currently occupied but I&apos;ll try to respond to your message ASAP.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4">
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
            <input 
              type="text" 
              placeholder="Your name"
              className="w-full bg-[#161616] border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
            />
          </div>
          
          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
            <input 
              type="email" 
              placeholder="Your email"
              className="w-full bg-[#161616] border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors"
            />
          </div>

          <div className="relative group">
            <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-zinc-300 transition-colors" />
            <textarea 
              rows={4}
              placeholder="Your message"
              className="w-full bg-[#161616] border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition-colors resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#ffb4b4] text-black font-semibold rounded-full py-4 mt-2 hover:bg-[#ffcaca] transition-colors"
          >
            Send message
          </button>
        </form>
      </motion.div>

      {/* Footer Profile */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="flex flex-col items-center mt-12"
      >
        <div className="w-16 h-16 rounded-full bg-pink-200 mb-4 overflow-hidden border-2 border-zinc-800">
             {/* Placeholder for avatar */}
             <div className="w-full h-full bg-linear-to-br from-pink-200 to-pink-300 flex items-center justify-center text-2xl">
                👨‍💻
             </div>
        </div>
        <h3 className="text-lg font-mono font-semibold text-white">Viet Anh</h3>
        <p className="text-zinc-500 text-sm">Frontend Developer</p>
      </motion.div>

      {/* Bottom Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-20 flex flex-col items-center gap-8"
      >
         <div className="w-full flex items-center justify-between text-zinc-500 text-xs">
            <p>© 2025. All rights Reserved.</p>
            <div className="flex gap-4">
               <Instagram className="w-4 h-4 hover:text-zinc-300 transition-colors cursor-pointer" />
               <Facebook className="w-4 h-4 hover:text-zinc-300 transition-colors cursor-pointer" />
               <Twitter className="w-4 h-4 hover:text-zinc-300 transition-colors cursor-pointer" />
            </div>
         </div>
         <p className="text-zinc-600 text-[10px]">Template by @ilovesardine</p>
      </motion.div>
    </section>
  )
}
