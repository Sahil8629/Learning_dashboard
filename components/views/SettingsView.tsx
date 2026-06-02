'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { User, Bell, Shield, Palette, Moon, Volume2, Globe } from 'lucide-react'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 28 } },
}

function Toggle({ enabled, onChange }: { enabled: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="relative w-10 h-6 rounded-full transition-colors duration-200 focus:outline-none"
      style={{ background: enabled ? '#00d4ff' : '#1e2a3a' }}
    >
      <motion.div
        animate={{ x: enabled ? 18 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
      />
    </button>
  )
}

export default function SettingsView() {
  const [settings, setSettings] = useState({
    notifications: true,
    soundEffects: false,
    darkMode: true,
    publicProfile: true,
    emailDigest: true,
    streakReminders: true,
  })

  const toggle = (key: keyof typeof settings) =>
    setSettings((s) => ({ ...s, [key]: !s[key] }))

  const SECTIONS = [
    {
      title: 'Profile',
      icon: User,
      color: '#00d4ff',
      items: [
        { label: 'Public Profile', desc: 'Allow others to see your progress', key: 'publicProfile' as const },
      ],
      extra: (
        <div className="flex items-center gap-4 p-4 rounded-xl bg-bg-hover border border-border-subtle">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium text-white text-sm">Alex Chen</p>
            <p className="text-xs text-slate-500">alex.chen@example.com</p>
          </div>
          <button className="ml-auto text-xs text-accent-cyan border border-accent-cyan/30 px-3 py-1.5 rounded-lg hover:bg-accent-cyan/10 transition-colors">
            Edit
          </button>
        </div>
      ),
    },
    {
      title: 'Notifications',
      icon: Bell,
      color: '#a855f7',
      items: [
        { label: 'Push Notifications', desc: 'Get notified about course updates', key: 'notifications' as const },
        { label: 'Email Digest', desc: 'Weekly learning summary to your inbox', key: 'emailDigest' as const },
        { label: 'Streak Reminders', desc: 'Daily reminder to keep your streak going', key: 'streakReminders' as const },
      ],
    },
    {
      title: 'Appearance',
      icon: Palette,
      color: '#22d3a0',
      items: [
        { label: 'Dark Mode', desc: 'Use dark theme (always on for this dashboard)', key: 'darkMode' as const },
        { label: 'Sound Effects', desc: 'Play sounds on XP and achievements', key: 'soundEffects' as const },
      ],
    },
  ]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0"
      >
        <p className="text-xs font-mono text-accent-cyan/60 uppercase tracking-[0.2em] mb-1">Preferences</p>
        <h1 className="font-display text-2xl font-bold text-white">Settings</h1>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-2xl space-y-4"
      >
        {SECTIONS.map((section) => {
          const Icon = section.icon
          return (
            <motion.section
              key={section.title}
              variants={itemVariants}
              className="rounded-2xl border border-border-subtle overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0e1420, #141c2a)' }}
            >
              {/* Section header */}
              <div
                className="flex items-center gap-3 px-5 py-4 border-b border-border-subtle"
              >
                <div
                  className="p-1.5 rounded-lg"
                  style={{ background: `${section.color}18`, border: `1px solid ${section.color}30` }}
                >
                  <Icon className="w-4 h-4" style={{ color: section.color }} />
                </div>
                <h2 className="font-display font-semibold text-white text-sm">{section.title}</h2>
              </div>

              {/* Extra content (e.g. profile card) */}
              {section.extra && <div className="px-5 pt-4">{section.extra}</div>}

              {/* Toggle items */}
              <div className="divide-y divide-border-subtle">
                {section.items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between px-5 py-4">
                    <div>
                      <p className="text-sm font-medium text-slate-200">{item.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                    <Toggle enabled={settings[item.key]} onChange={() => toggle(item.key)} />
                  </div>
                ))}
              </div>
            </motion.section>
          )
        })}
      </motion.div>
    </div>
  )
}
