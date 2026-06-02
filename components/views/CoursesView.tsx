'use client'

import { motion } from 'framer-motion'
import { Course } from '@/types'
import CourseCard from '../tiles/CourseCard'
import { BookOpen, Search, Filter } from 'lucide-react'
import { useState } from 'react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 28 } },
}

export default function CoursesView({ courses }: { courses: Course[] }) {
  const [search, setSearch] = useState('')
  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0"
      >
        <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">
          Learning
        </p>
        <h1 className="font-display text-2xl font-bold text-white">My Courses</h1>
      </motion.div>

      {/* Search + filter bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-3 mb-6"
      >
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search courses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-bg-elevated border border-border-subtle rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent-cyan/40 transition-colors"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-bg-elevated border border-border-subtle rounded-xl text-sm text-slate-400 hover:text-slate-200 hover:border-accent-cyan/30 transition-colors">
          <Filter className="w-4 h-4" />
          <span>Filter</span>
        </button>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex gap-4 mb-6 text-sm"
      >
        <span className="text-slate-500">
          <span className="text-white font-semibold">{filtered.length}</span> courses
        </span>
        <span className="text-slate-500">
          <span className="text-accent-green font-semibold">
            {filtered.filter((c) => c.progress === 100).length}
          </span> completed
        </span>
        <span className="text-slate-500">
          <span className="text-accent-cyan font-semibold">
            {filtered.filter((c) => c.progress > 0 && c.progress < 100).length}
          </span> in progress
        </span>
      </motion.div>

      {/* Course grid */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500"
        >
          <BookOpen className="w-10 h-10 opacity-30" />
          <p className="text-sm">No courses match your search</p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filtered.map((course) => (
            <motion.div key={course.id} variants={itemVariants}>
              <CourseCard course={course} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  )
}
