export default function CoursesLoadingSkeleton() {
  return (
    <div>
      {/* Header skeleton */}
      <div className="mb-6 pt-2 lg:pt-0 pl-14 lg:pl-0">
        <div className="skeleton h-3 w-20 rounded mb-2" />
        <div className="skeleton h-7 w-36 rounded" />
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* Hero */}
        <div className="skeleton col-span-1 md:col-span-2 h-52 rounded-2xl" />
        {/* Activity */}
        <div className="skeleton col-span-1 md:col-span-2 h-52 rounded-2xl" />
        {/* Stats */}
        <div className="skeleton h-32 rounded-2xl" />
        <div className="skeleton h-32 rounded-2xl" />
        {/* Courses */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="skeleton h-48 rounded-2xl" />
        ))}
      </div>
    </div>
  )
}
