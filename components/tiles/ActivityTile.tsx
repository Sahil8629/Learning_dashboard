// 'use client'

// import { motion } from 'framer-motion'
// import { useMemo } from 'react'
// import { Activity } from 'lucide-react'
// import { generateActivityData } from '@/lib/utils'

// const LEVEL_COLORS = [
//   'bg-white/5',
//   'bg-accent-cyan/20',
//   'bg-accent-cyan/40',
//   'bg-accent-cyan/70',
//   'bg-accent-cyan',
// ]

// export default function ActivityTile() {
//   const activityData = useMemo(() => generateActivityData(), [])

//   // Take last 15 weeks × 7 days for compact view
//   const weeks = useMemo(() => {
//     const last105 = activityData.slice(-105)
//     const result: typeof activityData[] = []
//     for (let i = 0; i < last105.length; i += 7) {
//       result.push(last105.slice(i, i + 7))
//     }
//     return result
//   }, [activityData])

//   const totalContributions = activityData.filter((d) => d.count > 0).length

//   return (
//     <motion.article
//       whileHover={{ scale: 1.015 }}
//       transition={{ type: 'spring', stiffness: 300, damping: 20 }}
//       className="relative h-52 rounded-2xl overflow-hidden border border-border-subtle grain-overlay"
//       style={{ background: 'linear-gradient(135deg, #0e1420 0%, #141c2a 100%)' }}
//     >
//       {/* Glow accent */}
//       <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent-green/10 rounded-full blur-2xl pointer-events-none" />

//       {/* Hover glow border */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         whileHover={{ opacity: 1 }}
//         className="absolute inset-0 rounded-2xl pointer-events-none"
//         style={{ boxShadow: '0 0 0 1px rgba(34,211,160,0.15), 0 0 20px rgba(34,211,160,0.05)' }}
//       />

//       <div className="relative z-10 p-5 h-full flex flex-col justify-between">
//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="p-1.5 rounded-lg bg-accent-green/10 border border-accent-green/20">
//               <Activity className="w-4 h-4 text-accent-green" />
//             </div>
//             <div>
//               <h3 className="font-display font-semibold text-white text-sm">Activity</h3>
//               <p className="text-[10px] font-mono text-slate-500">
//                 {totalContributions} active days
//               </p>
//             </div>
//           </div>

//           {/* Legend */}
//           <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
//             <span>Less</span>
//             {LEVEL_COLORS.map((cls, i) => (
//               <div key={i} className={`w-2.5 h-2.5 rounded-sm ${cls}`} />
//             ))}
//             <span>More</span>
//           </div>
//         </div>

//         {/* Contribution grid */}
//         <div className="flex gap-0.5 overflow-hidden">
//           {weeks.map((week, wi) => (
//             <div key={wi} className="flex flex-col gap-0.5">
//               {week.map((day, di) => (
//                 <motion.div
//                   key={di}
//                   initial={{ opacity: 0, scale: 0 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   transition={{
//                     delay: (wi * 7 + di) * 0.003,
//                     type: 'spring',
//                     stiffness: 400,
//                     damping: 20,
//                   }}
//                   title={`${day.date}: ${day.count} activities`}
//                   className={`w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125 ${LEVEL_COLORS[day.level]}`}
//                 />
//               ))}
//             </div>
//           ))}
//         </div>

//         {/* Month labels */}
//         <div className="flex gap-0.5 overflow-hidden">
//           {weeks.map((week, wi) => {
//             const date = new Date(week[0].date)
//             const isFirstOfMonth = date.getDate() <= 7
//             return (
//               <div key={wi} className="w-3 text-[8px] font-mono text-slate-600 overflow-hidden">
//                 {isFirstOfMonth
//                   ? date.toLocaleDateString('en-US', { month: 'short' })
//                   : ''}
//               </div>
//             )
//           })}
//         </div>
//       </div>
//     </motion.article>
//   )
// }

'use client'

import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Activity } from 'lucide-react'
import { generateActivityData } from '@/lib/utils'

const LEVEL_COLORS = [
  'bg-white/5',
  'bg-accent-cyan/20',
  'bg-accent-cyan/40',
  'bg-accent-cyan/70',
  'bg-accent-cyan',
]

export default function ActivityTile() {
  const [activityData, setActivityData] = useState<any[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setActivityData(generateActivityData())
    setMounted(true)
  }, [])

  const weeks = useMemo(() => {
    if (!activityData.length) return []

    const last105 = activityData.slice(-105)
    const result = []

    for (let i = 0; i < last105.length; i += 7) {
      result.push(last105.slice(i, i + 7))
    }

    return result
  }, [activityData])

  const totalContributions = useMemo(() => {
    return activityData.filter((d) => d.count > 0).length
  }, [activityData])

  if (!mounted) {
    return (
      <article
        className="relative h-52 rounded-2xl overflow-hidden border border-border-subtle"
        style={{
          background:
            'linear-gradient(135deg, #0e1420 0%, #141c2a 100%)',
        }}
      >
        <div className="h-full flex items-center justify-center text-slate-500">
          Loading Activity...
        </div>
      </article>
    )
  }

  return (
    <motion.article
      whileHover={{ scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative h-52 rounded-2xl overflow-hidden border border-border-subtle grain-overlay"
      style={{
        background:
          'linear-gradient(135deg, #0e1420 0%, #141c2a 100%)',
      }}
    >
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent-green/10 rounded-full blur-2xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow:
            '0 0 0 1px rgba(34,211,160,0.15), 0 0 20px rgba(34,211,160,0.05)',
        }}
      />

      <div className="relative z-10 p-5 h-full flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-accent-green/10 border border-accent-green/20">
              <Activity className="w-4 h-4 text-accent-green" />
            </div>

            <div>
              <h3 className="font-display font-semibold text-white text-sm">
                Activity
              </h3>

              <p className="text-[10px] font-mono text-slate-500">
                {totalContributions} active days
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
            <span>Less</span>

            {LEVEL_COLORS.map((cls, i) => (
              <div
                key={i}
                className={`w-2.5 h-2.5 rounded-sm ${cls}`}
              />
            ))}

            <span>More</span>
          </div>
        </div>

        {/* Grid */}
        <div className="flex gap-0.5 overflow-hidden">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-0.5">
              {week.map((day: any, di: number) => (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: (wi * 7 + di) * 0.003,
                    type: 'spring',
                    stiffness: 400,
                    damping: 20,
                  }}
                  title={`${day.date}: ${day.count} activities`}
                  className={`w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125 ${
                    LEVEL_COLORS[day.level]
                  }`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Month Labels */}
        <div className="flex gap-0.5 overflow-hidden">
          {weeks.map((week, wi) => {
            const date = new Date(week[0].date)
            const isFirstOfMonth = date.getDate() <= 7

            return (
              <div
                key={wi}
                className="w-3 text-[8px] font-mono text-slate-600 overflow-hidden"
              >
                {isFirstOfMonth
                  ? date.toLocaleDateString('en-US', {
                      month: 'short',
                    })
                  : ''}
              </div>
            )
          })}
        </div>
      </div>
    </motion.article>
  )
}