import { Course } from '@/types'

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    progress: 75,
    icon_name: 'Code2',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Machine Learning Fundamentals',
    progress: 42,
    icon_name: 'Brain',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'System Design Mastery',
    progress: 88,
    icon_name: 'Layers',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Database Architecture',
    progress: 30,
    icon_name: 'Database',
    created_at: new Date().toISOString(),
  },
]

// SQL to seed your Supabase database:
export const SEED_SQL = `
-- Create the courses table
CREATE TABLE IF NOT EXISTS courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Seed with mock data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns', 75, 'Code2'),
  ('Machine Learning Fundamentals', 42, 'Brain'),
  ('System Design Mastery', 88, 'Layers'),
  ('Database Architecture', 30, 'Database');
`
