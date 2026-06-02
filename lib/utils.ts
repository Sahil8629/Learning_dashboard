import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Generate mock activity data for the contribution graph
export function generateActivityData() {
  const data = []
  const now = new Date()
  for (let i = 364; i >= 0; i--) {
    const date = new Date(now)
    date.setDate(date.getDate() - i)
    const count = Math.random() > 0.6 ? Math.floor(Math.random() * 8) : 0
    const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 6 ? 3 : 4
    data.push({
      date: date.toISOString().split('T')[0],
      count,
      level: level as 0 | 1 | 2 | 3 | 4,
    })
  }
  return data
}

// Map icon_name strings to component names
export const ICON_MAP: Record<string, string> = {
  Code2: 'Code2',
  Brain: 'Brain',
  Layers: 'Layers',
  Database: 'Database',
  Globe: 'Globe',
  Cpu: 'Cpu',
  Zap: 'Zap',
  Shield: 'Shield',
  BookOpen: 'BookOpen',
  Rocket: 'Rocket',
}
