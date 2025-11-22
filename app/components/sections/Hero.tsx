'use client'

import { motion } from 'framer-motion'
import { MessageSquare, MapPin, Star } from 'lucide-react'

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[80vh] flex flex-col items-center justify-center pt-20 pb-10 px-4">
      {/* Top Avatar & Nav (simulated based on image) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-6 mb-12"
      >
        <div className="w-12 h-12 rounded-full bg-pink-200 overflow-hidden border-2 border-zinc-800">
           {/* Placeholder for avatar */}
           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex items-center gap-4 text-zinc-500">
          {/* Icons placeholder */}
          <div className="w-8 h-8 flex items-center justify-center hover:text-zinc-300 cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M14.31 8l5.74 9.94M9.69 8h11.48M7.38 12l5.74-9.94M9.69 16L3.95 6.06M14.31 16H2.83M16.62 12l-5.74 9.94"/></svg>
          </div>
          <div className="w-8 h-8 flex items-center justify-center hover:text-zinc-300 cursor-pointer">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
          </div>
          <div className="w-8 h-8 flex items-center justify-center hover:text-zinc-300 cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </div>
           <div className="w-8 h-8 flex items-center justify-center hover:text-zinc-300 cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
          </div>
        </div>

        <button className="bg-pink-200 text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-pink-300 transition-colors">
          Hire me
        </button>
      </motion.div>

      {/* Terminal Window */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="w-full max-w-3xl bg-[#0c0c0c] rounded-xl border border-zinc-800/50 overflow-hidden shadow-2xl"
      >
        {/* Terminal Header */}
        <div className="bg-zinc-900/50 px-4 py-2 flex items-center gap-2 border-b border-zinc-800/50">
           <div className="flex gap-1.5">
             <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
             <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
           </div>
           <div className="ml-4 text-[10px] text-zinc-600 font-mono">
             Macrohard Doors [Version 10.0.22621.4317]
           </div>
        </div>
        
        <div className="p-8 md:p-16 flex flex-col items-center text-center">
           <div className="text-zinc-600 text-xs font-mono mb-4 self-start md:self-center">
             (c) Macrohard Corporation. All rights reserved.
             <br /><br />
             <span className="text-emerald-500">Celsius@Billy</span> <span className="text-pink-400">MAXGW64</span> ~
           </div>

           <motion.div
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="font-mono text-3xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-12"
           >
             <div className="text-zinc-500 mb-2 text-left md:text-center w-full">
               $ git commit -m
             </div>
             <div className="text-white">
               "Transforming ideas
             </div>
             <div className="text-pink-200">
               into intelligent code"
             </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="flex flex-wrap justify-center gap-4 mb-16"
           >
             <button className="bg-pink-200 text-black px-8 py-3 rounded-full font-semibold hover:bg-pink-300 transition-all flex items-center gap-2 group">
               Hire me
               <MessageSquare size={16} className="group-hover:scale-110 transition-transform" />
             </button>
             <button className="bg-zinc-800/50 text-zinc-300 px-8 py-3 rounded-full font-medium hover:bg-zinc-800 transition-all border border-zinc-700/50">
               View my work
             </button>
           </motion.div>

           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.4 }}
             className="flex items-center gap-2 text-zinc-500 text-sm"
           >
             <MapPin size={14} />
             From <span className="text-zinc-300">Jakarta</span>. For the <span className="text-zinc-300">world</span>.
           </motion.div>
        </div>
      </motion.div>

      {/* Footer / Social Proof */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 flex flex-col items-center gap-6"
      >
        <div className="flex items-center gap-2 bg-zinc-900/50 px-4 py-2 rounded-full border border-zinc-800/50">
           <span className="text-zinc-400 text-xs font-medium">30+</span>
           <div className="flex gap-0.5">
             {[1,2,3,4,5].map(i => (
               <Star key={i} size={10} className="fill-emerald-500 text-emerald-500" />
             ))}
           </div>
           <span className="text-zinc-400 text-xs">happy clients</span>
        </div>

        <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Logo Placeholders */}
          <div className="h-6 flex items-center text-zinc-300 font-bold text-lg gap-1">
            <div className="w-5 h-5 bg-zinc-300 rounded-sm"></div> Logoipsum
          </div>
          <div className="h-6 flex items-center text-zinc-300 font-bold text-lg gap-1">
             LII!!!
          </div>
          <div className="h-6 flex items-center text-zinc-300 font-bold text-lg gap-1">
             IPSUM
          </div>
          <div className="h-6 flex items-center text-zinc-300 font-bold text-lg gap-1">
             <div className="w-5 h-5 border-2 border-zinc-300 rounded-full"></div> Logo
          </div>
        </div>
      </motion.div>
    </section>
  )
}
