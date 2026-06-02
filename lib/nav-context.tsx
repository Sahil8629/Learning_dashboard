'use client'

import { createContext, useContext, useState } from 'react'

export type NavId = 'dashboard' | 'courses' | 'analytics' | 'achievements' | 'settings'

interface NavContextType {
  activeId: NavId
  setActiveId: (id: NavId) => void
}

const NavContext = createContext<NavContextType>({
  activeId: 'dashboard',
  setActiveId: () => {},
})

export function NavProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<NavId>('dashboard')
  return (
    <NavContext.Provider value={{ activeId, setActiveId }}>
      {children}
    </NavContext.Provider>
  )
}

export function useNav() {
  return useContext(NavContext)
}
