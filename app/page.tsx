import { Suspense } from 'react'
import { createServerClient } from '@/lib/supabase'
import { MOCK_COURSES } from '@/lib/mock-data'
import { Course } from '@/types'
import Sidebar from '@/components/sidebar/Sidebar'
import MainContent from '@/components/MainContent'
import CoursesLoadingSkeleton from '@/components/ui/CoursesLoadingSkeleton'
import { NavProvider } from '@/lib/nav-context'

// Async Server Component that fetches courses
async function CoursesData() {
  let courses: Course[] = []
  let error: string | null = null

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL)

  if (!supabaseUrl || supabaseUrl.includes('your-project-id') || !supabaseKey) {
    courses = MOCK_COURSES
    
    
  } else {
    // try {
    //   const supabase = createServerClient()
    //   const { data, error: dbError } = await supabase
    //     .from('courses')
    //     .select('*')
    //     .order('created_at', { ascending: true })
    //     console.log("DATA:", data)
    //     console.log("DB ERROR:", dbError)

    //     const result = await supabase
    //     .from('courses')
    //      .select('*')

    //     console.log("RESULT:", result)

    //   if (dbError) {
    //     console.error('Supabase error:', dbError)
    //     error = dbError.message
    //     courses = MOCK_COURSES
    //   } else {
    //     courses = data 
    //   }
    // } catch (err) {
    //   console.error('Connection error:', err)
    //   error = 'Database connection failed'
    //   courses = MOCK_COURSES
    // }
    const supabase = createServerClient()
//  const result = await supabase
//   .from('courses')
//   .select('*')
//   .order('created_at', { ascending: true })

//   console.log("ROWS:", result.data?.length)
//   console.log("FIRST ROW:", result.data?.[0])
  const result = await supabase
  .from('courses')
  .select('*')

console.log("RESULT:", JSON.stringify(result, null, 2))



if (result.error) {
  console.log("ERROR:", result.error)
  courses = MOCK_COURSES
} else {
  courses = result.data ?? []
}

console.log("COURSES BEFORE RETURN:", courses)
    
  }

  return <MainContent courses={courses} dbError={error} />
}

export default function DashboardPage() {
  return (
    // NavProvider wraps everything so Sidebar and MainContent share state
    <NavProvider>
      <div className="flex h-screen w-full bg-bg-base overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Main scrollable content */}
        <main className="flex-1 overflow-y-auto relative">
          {/* Background grid pattern */}
          <div
            className="fixed inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Content */}
          <div className="relative z-10 p-4 lg:p-6 xl:p-8 pb-24 lg:pb-8">
            <Suspense fallback={<CoursesLoadingSkeleton />}>
              <CoursesData />
            </Suspense>
          </div>
        </main>
      </div>
    </NavProvider>
  )
}
