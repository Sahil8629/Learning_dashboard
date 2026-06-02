'use client'

import { motion } from 'framer-motion'
import { Course } from '@/types'
import { TrendingUp, Clock, Zap, Target } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 28 } },
}

const ACCENT_COLORS = ['#00d4ff', '#a855f7', '#22d3a0', '#f97316', '#ec4899']

export default function AnalyticsView({ courses }: { courses: Course[] }) {
  const avgProgress = Math.round(
    courses.reduce((a, c) => a + c.progress, 0) / (courses.length || 1)
  )

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0"
      >
        <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">Insights</p>
        <h1 className="font-display text-2xl font-bold text-white">Analytics</h1>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >
        {[
          { label: 'Total Courses', value: courses.length, icon: Target, color: '#00d4ff' },
          { label: 'Avg Progress', value: `${avgProgress}%`, icon: TrendingUp, color: '#a855f7' },
          { label: 'Hours This Week', value: '4.2h', icon: Clock, color: '#22d3a0' },
          { label: 'Streak Days', value: '12', icon: Zap, color: '#f97316' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="relative rounded-2xl border border-border-subtle p-5 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0e1420, #141c2a)' }}
            >
              <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full blur-2xl opacity-30"
                style={{ background: stat.color }} />
              <div className="p-1.5 rounded-lg self-start mb-3 inline-flex"
                style={{ background: `${stat.color}18`, border: `1px solid ${stat.color}30` }}>
                <Icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <p className="font-display font-bold text-2xl text-white">{stat.value}</p>
              <p className="text-xs text-slate-500 font-mono mt-0.5">{stat.label}</p>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Progress breakdown */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="rounded-2xl border border-border-subtle p-6"
        style={{ background: 'linear-gradient(135deg, #0e1420, #141c2a)' }}
      >
        <h2 className="font-display font-semibold text-white mb-5">Course Progress Breakdown</h2>
        <div className="space-y-4">
          {courses.map((course, i) => (
            <div key={course.id}>
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-sm text-slate-300 font-medium">{course.title}</span>
                <span className="text-xs font-mono" style={{ color: ACCENT_COLORS[i % ACCENT_COLORS.length] }}>
                  {course.progress}%
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.2 + i * 0.08 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${ACCENT_COLORS[i % ACCENT_COLORS.length]}99, ${ACCENT_COLORS[i % ACCENT_COLORS.length]})`,
                    boxShadow: `0 0 8px ${ACCENT_COLORS[i % ACCENT_COLORS.length]}66`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
