'use client'

import { motion } from 'framer-motion'
import { Layers, TrendingUp, BookOpen, Zap } from 'lucide-react'

const ICONS: Record<string, React.ElementType> = {
  Layers, TrendingUp, BookOpen, Zap,
}

const COLORS: Record<string, { bg: string; border: string; text: string; glow: string }> = {
  cyan: {
    bg: 'bg-accent-cyan/10',
    border: 'border-accent-cyan/20',
    text: 'text-accent-cyan',
    glow: 'rgba(0,212,255,0.15)',
  },
  purple: {
    bg: 'bg-accent-purple/10',
    border: 'border-accent-purple/20',
    text: 'text-accent-purple',
    glow: 'rgba(168,85,247,0.15)',
  },
  green: {
    bg: 'bg-accent-green/10',
    border: 'border-accent-green/20',
    text: 'text-accent-green',
    glow: 'rgba(34,211,160,0.15)',
  },
}

interface StatsTileProps {
  label: string
  value: string
  suffix: string
  icon: string
  color: 'cyan' | 'purple' | 'green'
}

export default function StatsTile({ label, value, suffix, icon, color }: StatsTileProps) {
  const Icon = ICONS[icon] || Layers
  const c = COLORS[color]

  return (
    <motion.article
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-32 rounded-2xl overflow-hidden border border-border-subtle grain-overlay cursor-default"
      style={{ background: 'linear-gradient(135deg, #0e1420 0%, #141c2a 100%)' }}
    >
      {/* Hover glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{ boxShadow: `0 0 0 1px ${c.glow}, 0 0 20px ${c.glow}` }}
      />

      <div className="relative z-10 p-5 h-full flex flex-col justify-between">
        <div className={`p-1.5 rounded-lg ${c.bg} border ${c.border} self-start`}>
          <Icon className={`w-4 h-4 ${c.text}`} />
        </div>

        <div>
          <div className="flex items-baseline gap-0.5">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`font-display font-bold text-3xl text-white`}
            >
              {value}
            </motion.span>
            {suffix && (
              <span className={`font-display font-bold text-xl ${c.text}`}>{suffix}</span>
            )}
          </div>
          <p className="text-xs text-slate-500 font-mono">{label}</p>
        </div>
      </div>
    </motion.article>
  )
}
