import { Suspense } from "react";
import { getCourses } from "@/lib/supabase-server";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { DashboardSkeleton } from "@/components/ui/DashboardSkeleton";

// Mock user profile — in production, fetch from Supabase auth
const USER_PROFILE = {
  name: "Arjun",
  streak: 14,
  level: 7,
  xp: 3240,
  nextLevelXp: 4000,
};

async function DashboardContent() {
  const courses = await getCourses();

  return <BentoGrid courses={courses} user={USER_PROFILE} />;
}

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-bg-primary overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="p-4 md:p-6 lg:p-8 min-h-full">
          <Suspense fallback={<DashboardSkeleton />}>
            <DashboardContent />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
