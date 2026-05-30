export default function Loading() {
  return (
    <div className="flex h-screen bg-bg-primary overflow-hidden">
      {/* Sidebar skeleton */}
      <aside className="w-16 md:w-64 border-r border-border-subtle flex flex-col gap-4 p-4 shrink-0">
        <div className="skeleton h-10 w-full rounded-xl mb-6" />
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton h-10 w-full rounded-xl" />
        ))}
      </aside>

      {/* Main content skeleton */}
      <main className="flex-1 p-6 overflow-auto">
        {/* Header */}
        <div className="skeleton h-8 w-48 rounded-lg mb-2" />
        <div className="skeleton h-5 w-64 rounded-lg mb-8" />

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Hero tile */}
          <div className="skeleton rounded-2xl h-52 lg:col-span-2" />

          {/* Activity tile */}
          <div className="skeleton rounded-2xl h-52" />

          {/* Course tiles */}
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton rounded-2xl h-44" />
          ))}
        </div>
      </main>
    </div>
  );
}
