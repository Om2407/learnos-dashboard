"use client";

import { motion } from "framer-motion";
import { Flame, Star, Clock, TrendingUp } from "lucide-react";
import { UserProfile } from "@/types";

interface StatsBarProps {
  user: UserProfile;
}

const STATS = (user: UserProfile) => [
  {
    icon: Flame,
    label: "Day Streak",
    value: `${user.streak}`,
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Star,
    label: "Total XP",
    value: `${user.xp.toLocaleString()}`,
    color: "text-accent-blue",
    bg: "bg-accent-blue/10",
    border: "border-accent-blue/20",
  },
  {
    icon: Clock,
    label: "Hours This Week",
    value: "12.4",
    color: "text-accent-cyan",
    bg: "bg-accent-cyan/10",
    border: "border-accent-cyan/20",
  },
  {
    icon: TrendingUp,
    label: "Completion Rate",
    value: "87%",
    color: "text-accent-emerald",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },
];

export function StatsBar({ user }: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {STATS(user).map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`flex items-center gap-3 rounded-xl border ${stat.border} ${stat.bg} px-4 py-3 cursor-default`}
          >
            <div className={`${stat.color} shrink-0`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-white font-display font-bold text-lg leading-none">
                {stat.value}
              </p>
              <p className="text-slate-500 text-[11px] font-body mt-0.5 truncate">
                {stat.label}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
