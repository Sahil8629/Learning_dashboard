'use client'

import { motion } from 'framer-motion'
import { Course } from '@/types'
import HeroTile from './HeroTile'
import CourseCard from './CourseCard'
import ActivityTile from './ActivityTile'
import StatsTile from './StatsTile'
import { AlertTriangle } from 'lucide-react'

interface BentoGridProps {
  courses: Course[]
  dbError: string | null
}

// Stagger container variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

const tileVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 28,
    },
  },
}

export default function BentoGrid({ courses, dbError }: BentoGridProps) {
  return (
    <div>
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0"
      >
        <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">
          Dashboard
        </p>
        <h1 className="font-display text-2xl font-bold text-white">
          Learning Hub
        </h1>
      </motion.div>

      {/* DB error banner */}
      {dbError && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mb-4 flex items-center gap-2 px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm"
        >
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Supabase connection issue — showing demo data.{' '}
            <span className="text-yellow-300/70">{dbError}</span>
          </span>
        </motion.div>
      )}

      {/* Bento grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-auto"
      >
        {/* Hero tile — spans 2 cols */}
        <motion.div
          variants={tileVariants}
          className="col-span-1 md:col-span-2 row-span-1"
        >
          <HeroTile streak={12} />
        </motion.div>

        {/* Activity tile — spans 2 cols */}
        <motion.div
          variants={tileVariants}
          className="col-span-1 md:col-span-2 row-span-1"
        >
          <ActivityTile />
        </motion.div>

        {/* Stats tiles */}
        <motion.div variants={tileVariants} className="col-span-1">
          <StatsTile label="Courses Active" value={courses.length.toString()} suffix="" icon="Layers" color="cyan" />
        </motion.div>
        <motion.div variants={tileVariants} className="col-span-1">
          <StatsTile
            label="Avg Progress"
            value={Math.round(courses.reduce((a, c) => a + c.progress, 0) / (courses.length || 1)).toString()}
            suffix="%"
            icon="TrendingUp"
            color="purple"
          />
        </motion.div>

        {/* Course cards — each spans 1 col */}
        {courses.map((course) => (
          <motion.div key={course.id} variants={tileVariants} className="col-span-1">
            <CourseCard course={course} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
