'use client'

import { motion } from 'framer-motion'
import { Trophy, Flame, Star, Zap, BookOpen, Target, Award, Lock } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 28 } },
}

const ACHIEVEMENTS = [
  { id: 1, title: 'First Steps', desc: 'Complete your first lesson', icon: BookOpen, color: '#00d4ff', unlocked: true, xp: 50 },
  { id: 2, title: '7-Day Streak', desc: 'Learn 7 days in a row', icon: Flame, color: '#f97316', unlocked: true, xp: 200 },
  { id: 3, title: 'Quick Learner', desc: 'Finish a course in under a week', icon: Zap, color: '#fbbf24', unlocked: true, xp: 300 },
  { id: 4, title: 'Halfway There', desc: 'Reach 50% on any course', icon: Target, color: '#22d3a0', unlocked: true, xp: 100 },
  { id: 5, title: 'Scholar', desc: 'Complete 3 courses', icon: Star, color: '#a855f7', unlocked: false, xp: 500 },
  { id: 6, title: 'Legend', desc: 'Reach a 30-day streak', icon: Trophy, color: '#ec4899', unlocked: false, xp: 1000 },
  { id: 7, title: 'Master', desc: 'Complete all available courses', icon: Award, color: '#00d4ff', unlocked: false, xp: 2000 },
]

export default function AchievementsView() {
  const unlocked = ACHIEVEMENTS.filter((a) => a.unlocked)
  const totalXP = unlocked.reduce((sum, a) => sum + a.xp, 0)

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0"
      >
        <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">Progress</p>
        <h1 className="font-display text-2xl font-bold text-white">Achievements</h1>
      </motion.div>

      {/* XP summary */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4 mb-6 p-4 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/5"
      >
        <div className="p-3 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20">
          <Trophy className="w-6 h-6 text-accent-cyan" />
        </div>
        <div>
          <p className="font-display font-bold text-xl text-white">{totalXP} XP</p>
          <p className="text-xs text-slate-500">
            {unlocked.length} of {ACHIEVEMENTS.length} achievements unlocked
          </p>
        </div>
        {/* XP bar */}
        <div className="flex-1 ml-4 hidden sm:block">
          <div className="h-2 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(unlocked.length / ACHIEVEMENTS.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.3 }}
              className="h-full rounded-full bg-gradient-to-r from-accent-cyan/80 to-accent-cyan"
              style={{ boxShadow: '0 0 10px rgba(0,212,255,0.5)' }}
            />
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        {ACHIEVEMENTS.map((achievement) => {
          const Icon = achievement.unlocked ? achievement.icon : Lock
          return (
            <motion.div
              key={achievement.id}
              variants={itemVariants}
              whileHover={achievement.unlocked ? { scale: 1.03 } : {}}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="relative rounded-2xl border p-5 overflow-hidden"
              style={{
                background: achievement.unlocked
                  ? `linear-gradient(135deg, ${achievement.color}12, #0e1420)`
                  : 'linear-gradient(135deg, #0a0f18, #0e1420)',
                borderColor: achievement.unlocked ? `${achievement.color}30` : '#1e2a3a',
                opacity: achievement.unlocked ? 1 : 0.5,
              }}
            >
              {achievement.unlocked && (
                <div
                  className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-20"
                  style={{ background: achievement.color }}
                />
              )}
              <div
                className="p-2.5 rounded-xl inline-flex mb-3"
                style={
                  achievement.unlocked
                    ? { background: `${achievement.color}18`, border: `1px solid ${achievement.color}30` }
                    : { background: '#1e2a3a', border: '1px solid #2a3a4a' }
                }
              >
                <Icon
                  className="w-5 h-5"
                  style={{ color: achievement.unlocked ? achievement.color : '#475569' }}
                />
              </div>
              <h3 className="font-display font-semibold text-sm text-white mb-1">{achievement.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{achievement.desc}</p>
              <div
                className="text-xs font-mono font-bold"
                style={{ color: achievement.unlocked ? achievement.color : '#475569' }}
              >
                +{achievement.xp} XP
              </div>
              {achievement.unlocked && (
                <div className="absolute top-3 right-3">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: achievement.color, boxShadow: `0 0 6px ${achievement.color}` }}
                  />
                </div>
              )}
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  )
}
