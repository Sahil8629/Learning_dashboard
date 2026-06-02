'use client'

import { motion } from 'framer-motion'
import { Flame, Star, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeroTileProps {
  streak: number
}

export default function HeroTile({ streak }: HeroTileProps) {
  const hour = new Date().getHours()
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <motion.article
      whileHover={{ scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-52 rounded-2xl overflow-hidden border border-border-subtle grain-overlay cursor-default"
      style={{ background: 'linear-gradient(135deg, #0e1420 0%, #141c2a 100%)' }}
    >
      {/* Glowing orbs */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-8 left-8 w-32 h-32 bg-accent-purple/10 rounded-full blur-2xl pointer-events-none" />

      {/* Animated border glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        whileHover={{ opacity: 1 }}
        initial={{ opacity: 0 }}
        style={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.08) 0%, transparent 60%)',
          boxShadow: '0 0 0 1px rgba(0,212,255,0.15)',
        }}
      />

      <div className="relative z-10 p-6 h-full flex flex-col justify-between">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
              {greeting},<br />
              <span className="text-glow-cyan text-accent-cyan">Sahil</span> 👋
            </h2>
          </div>

          {/* Streak badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 400 }}
            className="flex flex-col items-center gap-1 bg-orange-500/10 border border-orange-500/20 rounded-2xl px-4 py-3"
          >
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            >
              <Flame className="w-6 h-6 text-orange-400" />
            </motion.div>
            <span className="font-display font-bold text-xl text-orange-300 leading-none">
              {streak}
            </span>
            <span className="text-[10px] text-orange-400/70 uppercase tracking-wider font-mono">
              day streak
            </span>
          </motion.div>
        </div>

        {/* Bottom row */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-accent-cyan/60" />
            <span>4.2 hrs this week</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Star className="w-3.5 h-3.5 text-yellow-400/70" />
            <span>1,240 XP earned</span>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
