'use client'


import { AnimatePresence, motion } from 'framer-motion'
import { useNav } from '@/lib/nav-context'
import { Course } from '@/types'
import BentoGrid from '../components/tiles/BentoGrid'
import CoursesView from '../components/views/CoursesView'
import AnalyticsView from '../components/views/AnalyticsView'
import AchievementsView from '../components/views/AchievementsView'
import SettingsView from '../components/views/SettingsView'
import { log } from 'console'

interface MainContentProps {
  courses: Course[]
  dbError: string | null
}

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter:   { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 280, damping: 26 } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.15 } },
}

export default function MainContent({ courses, dbError }: MainContentProps) {
  const { activeId } = useNav()

  console.log("data",courses);
  

  return (
    <>
     
    {/* <pre>{JSON.stringify(courses, null, 2)}</pre> */}
    <AnimatePresence mode="wait">
      <motion.div
        key={activeId}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
      >
        {activeId === 'dashboard'    && <BentoGrid courses={courses} dbError={dbError} />}
        {activeId === 'courses'      && <CoursesView courses={courses} />}
        {activeId === 'analytics'    && <AnalyticsView courses={courses} />}
        {activeId === 'achievements' && <AchievementsView />}
        {activeId === 'settings'     && <SettingsView />}
      </motion.div>
    </AnimatePresence>
    </>
  )
}
