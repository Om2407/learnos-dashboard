"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import * as LucideIcons from "lucide-react";
import { Course } from "@/types";

interface CourseCardProps {
  course: Course;
}

// Map of gradient colors per course (cycles through)
const CARD_GRADIENTS = [
  { from: "from-blue-500/10", glow: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.2)", bar: "from-blue-500 to-cyan-400" },
  { from: "from-violet-500/10", glow: "rgba(139,92,246,0.12)", border: "rgba(139,92,246,0.2)", bar: "from-violet-500 to-purple-400" },
  { from: "from-emerald-500/10", glow: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.2)", bar: "from-emerald-500 to-teal-400" },
  { from: "from-amber-500/10", glow: "rgba(245,158,11,0.12)", border: "rgba(245,158,11,0.2)", bar: "from-amber-500 to-orange-400" },
];

function getDynamicIcon(iconName: string) {
const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;  // Convert snake_case or kebab-case to PascalCase
  const pascalCase = iconName
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

  return icons[pascalCase] || icons["BookOpen"];
}

export function CourseCard({ course }: CourseCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Deterministic gradient based on course id char code
  const gradientIdx =
    course.id.charCodeAt(0) % CARD_GRADIENTS.length;
  const gradient = CARD_GRADIENTS[gradientIdx];

  const Icon = getDynamicIcon(course.icon_name);

  return (
    <motion.article
      ref={ref}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl overflow-hidden bg-bg-card border border-border-subtle p-5 h-44 noise-overlay group cursor-pointer"
    >
      {/* Gradient mesh */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl pointer-events-none translate-x-1/2 -translate-y-1/2`}
        style={{ background: gradient.glow }}
      />

      {/* Hover border glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100"
        style={{
          border: `1px solid ${gradient.border}`,
          boxShadow: `inset 0 0 30px ${gradient.glow}`,
          transition: "opacity 0.3s ease",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          {/* Icon */}
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
            style={{ background: gradient.glow, border: `1px solid ${gradient.border}` }}
          >
            <Icon className="w-5 h-5 text-white/80" />
          </div>

          {/* Title */}
          <h3 className="font-display font-semibold text-white text-sm leading-snug line-clamp-2">
            {course.title}
          </h3>
        </div>

        {/* Progress */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500 font-body">Progress</span>
            <span className="text-xs font-mono text-slate-400">
              {course.progress}%
            </span>
          </div>
          <div className="w-full h-1 bg-bg-primary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: `${course.progress}%` } : { width: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className={`h-full rounded-full bg-gradient-to-r ${gradient.bar}`}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
