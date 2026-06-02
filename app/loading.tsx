export default function Loading() {
  return (
    <div className="flex h-screen w-full bg-bg-base overflow-hidden">
      {/* Sidebar skeleton */}
      <aside className="hidden lg:flex w-[72px] xl:w-[240px] flex-col gap-4 p-4 border-r border-border-subtle shrink-0">
        {/* Logo */}
        <div className="skeleton h-10 rounded-xl mb-4" />
        {/* Nav items */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton h-10 rounded-xl" />
        ))}
        <div className="mt-auto skeleton h-12 rounded-xl" />
      </aside>

      {/* Main content skeleton */}
      <main className="flex-1 overflow-y-auto p-4 lg:p-6">
        {/* Header skeleton */}
        <div className="skeleton h-8 w-48 rounded-lg mb-6" />

        {/* Bento grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {/* Hero tile */}
          <div className="skeleton col-span-1 md:col-span-2 h-52 rounded-2xl" />
          {/* Activity tile */}
          <div className="skeleton col-span-1 md:col-span-2 h-52 rounded-2xl" />
          {/* Course tiles */}
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-48 rounded-2xl" />
          ))}
        </div>
      </main>
    </div>
  )
}
