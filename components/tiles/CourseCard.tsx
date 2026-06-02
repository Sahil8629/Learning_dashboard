'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Code2, Brain, Layers, Database, Globe, Cpu,
  Zap, Shield, BookOpen, Rocket, ArrowRight,
} from 'lucide-react'
import { Course } from '@/types'

const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Brain, Layers, Database, Globe, Cpu,
  Zap, Shield, BookOpen, Rocket,
}

const GRADIENT_MAP: Record<string, { from: string; to: string; glow: string }> = {
  Code2: { from: '#00d4ff22', to: '#00d4ff05', glow: '#00d4ff' },
  Brain: { from: '#a855f722', to: '#a855f705', glow: '#a855f7' },
  Layers: { from: '#22d3a022', to: '#22d3a005', glow: '#22d3a0' },
  Database: { from: '#f9731622', to: '#f9731605', glow: '#f97316' },
  Globe: { from: '#00d4ff22', to: '#00d4ff05', glow: '#00d4ff' },
  Cpu: { from: '#ec489922', to: '#ec489905', glow: '#ec4899' },
  Zap: { from: '#fbbf2422', to: '#fbbf2405', glow: '#fbbf24' },
  Shield: { from: '#22d3a022', to: '#22d3a005', glow: '#22d3a0' },
  BookOpen: { from: '#a855f722', to: '#a855f705', glow: '#a855f7' },
  Rocket: { from: '#f9731622', to: '#f9731605', glow: '#f97316' },
}

interface CourseCardProps {
  course: Course
}

export default function CourseCard({ course }: CourseCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const Icon = ICON_MAP[course.icon_name] || BookOpen
  const gradient = GRADIENT_MAP[course.icon_name] || GRADIENT_MAP['BookOpen']

  return (
    <motion.article
      ref={ref}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-48 rounded-2xl overflow-hidden border border-border-subtle grain-overlay cursor-pointer group"
      style={{
        background: `linear-gradient(135deg, ${gradient.from} 0%, #0e142099 50%, #0e1420 100%), #0e1420`,
      }}
    >
      {/* Hover border glow */}
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity"
        style={{
          boxShadow: `inset 0 0 0 1px ${gradient.glow}33, 0 0 20px ${gradient.glow}11`,
        }}
      />

      {/* Subtle noise/grain mesh bg */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(ellipse at 80% 20%, ${gradient.glow}18 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 p-5 h-full flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div
            className="p-2 rounded-xl"
            style={{
              background: `${gradient.glow}18`,
              border: `1px solid ${gradient.glow}30`,
            }}
          >
            <Icon className="w-5 h-5" style={{ color: gradient.glow }} />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="flex items-center gap-1 text-xs text-slate-400"
          >
            <span>Open</span>
            <ArrowRight className="w-3 h-3" />
          </motion.div>
        </div>

        {/* Title */}
        <div>
          <h3 className="font-display font-semibold text-white text-sm leading-snug mb-3 line-clamp-2">
            {course.title}
          </h3>

          {/* Progress bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                Progress
              </span>
              <span
                className="text-xs font-mono font-bold"
                style={{ color: gradient.glow }}
              >
                {course.progress}%
              </span>
            </div>

            {/* Track */}
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={isInView ? { width: `${course.progress}%` } : { width: '0%' }}
                transition={{
                  type: 'spring',
                  stiffness: 60,
                  damping: 15,
                  delay: 0.3,
                }}
                className="h-full rounded-full relative"
                style={{
                  background: `linear-gradient(90deg, ${gradient.glow}99, ${gradient.glow})`,
                  boxShadow: `0 0 8px ${gradient.glow}66`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
