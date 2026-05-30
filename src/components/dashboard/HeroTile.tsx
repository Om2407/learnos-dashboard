"use client";

import { motion } from "framer-motion";
import { Flame, Star, Target } from "lucide-react";
import { UserProfile } from "@/types";

interface HeroTileProps {
  user: UserProfile;
}

export function HeroTile({ user }: HeroTileProps) {
  const xpPercent = Math.round((user.xp / user.nextLevelXp) * 100);

  return (
    <motion.article
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative rounded-2xl overflow-hidden bg-bg-card border border-border-subtle p-6 h-52 noise-overlay group cursor-pointer"
    >
      {/* Gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-accent-blue/8 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-accent-violet/8 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
      </div>

      {/* Hover border glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl border border-accent-blue/20" />
        <div className="absolute inset-0 rounded-2xl" style={{
          boxShadow: "inset 0 0 40px rgba(59,130,246,0.04)"
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-mono text-accent-blue bg-accent-blue/10 border border-accent-blue/20 px-2.5 py-1 rounded-full">
              Level {user.level}
            </span>
            <span className="text-xs font-body text-slate-500">
              {user.xp.toLocaleString()} XP
            </span>
          </div>

          <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
            Keep pushing,
            <br />
            <span className="bg-gradient-to-r from-accent-blue to-accent-cyan bg-clip-text text-transparent">
              {user.name}
            </span>
          </h2>

          <p className="text-slate-400 text-sm mt-2 font-body">
            You&apos;re on a roll — {user.streak} day streak 🔥
          </p>
        </div>

        {/* XP Progress bar */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500 font-body">
              Progress to Level {user.level + 1}
            </span>
            <span className="text-xs text-slate-400 font-mono">{xpPercent}%</span>
          </div>
          <div className="w-full h-1.5 bg-bg-primary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${xpPercent}%` }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan"
            />
          </div>
        </div>
      </div>

      {/* Streak badge */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-1.5">
        <Flame className="w-4 h-4 text-amber-400" />
        <span className="text-sm font-display font-bold text-amber-300">
          {user.streak}
        </span>
        <span className="text-xs text-amber-500 font-body">days</span>
      </div>
    </motion.article>
  );
}
