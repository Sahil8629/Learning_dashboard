'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  BarChart2,
  Trophy,
  Settings,
  Zap,
  ChevronLeft,
  ChevronRight,
  Bell,
  User,
  Menu,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useNav, type NavId } from '@/lib/nav-context'

const NAV_ITEMS: { id: NavId; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'courses',      label: 'My Courses',   icon: BookOpen },
  { id: 'analytics',   label: 'Analytics',    icon: BarChart2 },
  { id: 'achievements',label: 'Achievements', icon: Trophy },
  { id: 'settings',    label: 'Settings',     icon: Settings },
]

export default function Sidebar() {
  const { activeId, setActiveId } = useNav()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-xl bg-bg-elevated border border-border-subtle text-slate-400"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="lg:hidden fixed left-0 top-0 h-full w-[260px] z-50 bg-bg-surface border-r border-border-subtle flex flex-col p-4"
          >
            <SidebarContent
              activeId={activeId}
              setActiveId={(id) => { setActiveId(id); setMobileOpen(false) }}
              collapsed={false}
              onClose={() => setMobileOpen(false)}
              showClose
            />
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <motion.nav
        animate={{ width: collapsed ? 72 : 240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden lg:flex flex-col shrink-0 bg-bg-surface border-r border-border-subtle relative overflow-hidden"
      >
        <SidebarContent
          activeId={activeId}
          setActiveId={setActiveId}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed(!collapsed)}
        />
      </motion.nav>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-bg-surface/95 backdrop-blur-xl border-t border-border-subtle">
        <div className="flex items-center justify-around px-2 py-2">
          {NAV_ITEMS.slice(0, 4).map((item) => {
            const Icon = item.icon
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors text-xs',
                  isActive ? 'text-accent-cyan' : 'text-slate-500'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-body">{item.label.split(' ')[0]}</span>
              </button>
            )
          })}
        </div>
      </nav>
    </>
  )
}

function SidebarContent({
  activeId,
  setActiveId,
  collapsed,
  onToggleCollapse,
  onClose,
  showClose,
}: {
  activeId: NavId
  setActiveId: (id: NavId) => void
  collapsed: boolean
  onToggleCollapse?: () => void
  onClose?: () => void
  showClose?: boolean
}) {
  return (
    <div className="flex flex-col h-full p-3 gap-1">
      {/* Logo */}
      <div className={cn('flex items-center gap-3 p-3 mb-3', collapsed && 'justify-center')}>
        <div className="relative shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div className="absolute inset-0 rounded-lg bg-accent-cyan/20 blur-md" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <span className="font-display font-bold text-white text-lg tracking-tight">
                Neuro<span className="text-accent-cyan">Pulse</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {showClose && (
          <button onClick={onClose} className="ml-auto text-slate-500 hover:text-slate-300">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav items */}
      <div className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeId === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={cn(
                'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors w-full text-left',
                collapsed && 'justify-center px-0',
                isActive ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-bg"
                  className="absolute inset-0 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}

              <div className={cn('relative z-10 shrink-0', isActive && 'text-accent-cyan')}>
                <Icon className="w-4 h-4" />
              </div>

              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="relative z-10 whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          )
        })}
      </div>

      {/* Bottom actions */}
      <div className="flex flex-col gap-2 pt-3 border-t border-border-subtle">
        <button
          className={cn(
            'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-slate-500 hover:text-slate-300 transition-colors',
            collapsed && 'justify-center px-0'
          )}
        >
          <div className="relative">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-cyan rounded-full" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm font-medium whitespace-nowrap"
              >
                Notifications
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <div className={cn('flex items-center gap-3 rounded-xl px-3 py-2.5', collapsed && 'justify-center px-0')}>
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="overflow-hidden"
              >
                <p className="text-xs font-medium text-slate-200 whitespace-nowrap">Alex Chen</p>
                <p className="text-xs text-slate-500 whitespace-nowrap">Pro Member</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-slate-500 hover:text-slate-300 transition-colors text-sm',
              collapsed && 'justify-center px-0'
            )}
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <>
                <ChevronLeft className="w-4 h-4" />
                <span className="whitespace-nowrap">Collapse</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  )
}
