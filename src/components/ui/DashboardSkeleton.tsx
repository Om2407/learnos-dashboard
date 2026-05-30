export function DashboardSkeleton() {
  return (
    <div className="pb-24 md:pb-6 animate-pulse">
      {/* Header */}
      <div className="mb-6">
        <div className="skeleton h-4 w-40 rounded-lg mb-2" />
        <div className="skeleton h-8 w-56 rounded-lg" />
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton h-16 rounded-xl" />
        ))}
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="skeleton rounded-2xl h-52 lg:col-span-2" />
        <div className="skeleton rounded-2xl h-52" />
        {[...Array(3)].map((_, i) => (
          <div key={i} className="skeleton rounded-2xl h-44" />
        ))}
      </div>
    </div>
  );
}
