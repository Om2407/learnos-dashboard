"use client";

import { motion } from "framer-motion";
import { Course, UserProfile } from "@/types";
import { HeroTile } from "./HeroTile";
import { CourseCard } from "./CourseCard";
import { ActivityTile } from "./ActivityTile";
import { StatsBar } from "./StatsBar";

interface BentoGridProps {
  courses: Course[];
  user: UserProfile;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const tileVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 280,
      damping: 24,
    },
  },
};

export function BentoGrid({ courses, user }: BentoGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="pb-24 md:pb-6"
    >
      {/* Page header */}
      <motion.div variants={tileVariants} className="mb-6">
        <p className="text-slate-500 text-sm font-body">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-white mt-0.5">
          Welcome back, {user.name} 👋
        </h1>
      </motion.div>

      {/* Stats bar */}
      <motion.div variants={tileVariants} className="mb-4">
        <StatsBar user={user} />
      </motion.div>

      {/* Main bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Hero tile - spans 2 cols on large */}
        <motion.div variants={tileVariants} className="lg:col-span-2">
          <HeroTile user={user} />
        </motion.div>

        {/* Activity tile */}
        <motion.div variants={tileVariants}>
          <ActivityTile />
        </motion.div>

        {/* Course tiles */}
        {courses.length === 0 ? (
          <motion.div
            variants={tileVariants}
            className="md:col-span-2 lg:col-span-3"
          >
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-8 text-center">
              <p className="text-slate-500 text-sm">
                No courses found. Add some rows to your Supabase{" "}
                <code className="text-accent-blue font-mono">courses</code>{" "}
                table.
              </p>
            </div>
          </motion.div>
        ) : (
          courses.map((course) => (
            <motion.div key={course.id} variants={tileVariants}>
              <CourseCard course={course} />
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
